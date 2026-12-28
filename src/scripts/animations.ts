import type { GCCGlobeHandle } from './gcc-globe';

let activeCleanup: (() => void) | null = null;

function destroyOmnioEdgeMotion() {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }
}

export function initOmnioEdgeMotion() {
  (window as Window & { __omnioMotionReady?: boolean }).__omnioMotionReady = true;
  destroyOmnioEdgeMotion();

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cleanups: Array<() => void> = [];

  // =========================================================================
  // 1. Interactive Curtain Comparison Hero (bound inline for 0ms drag when present)
  // =========================================================================
  const heroSplit = document.querySelector<HTMLElement>('[data-hero-split]');
  if (heroSplit && heroSplit.dataset.heroBound !== 'true') {
    heroSplit.dataset.heroBound = 'true';
    const heroHandle = heroSplit.querySelector<HTMLButtonElement>('[data-hero-handle]');
    const curtainToggles = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-curtain-toggle]'));
    const isNarrowMobile = window.innerWidth < 768;
    const defaultHeroSplit = isNarrowMobile ? 8 : 55;
    let currentHeroSplit = defaultHeroSplit;
    let isDraggingHero = false;
    let heroRectLeft = 0;
    let heroRectWidth = 1;
    let heroRafId = 0;
    let pendingHeroClientX = 0;
    let sweepRafId = 0;

    const syncTogglePills = (pct: number) => {
      const alignedActive = pct <= 50;
      curtainToggles.forEach((btn) => {
        const mode = btn.dataset.curtainToggle;
        const isActive = (mode === 'aligned' && alignedActive) || (mode === 'disconnected' && !alignedActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        btn.classList.toggle('bg-[#0B1215]', isActive);
        btn.classList.toggle('text-[#E2B764]', isActive);
        btn.classList.toggle('bg-transparent', !isActive);
        btn.classList.toggle('text-[#0B1215]', !isActive);
      });
    };

    const applyHeroSplit = (pct: number) => {
      currentHeroSplit = Math.max(4, Math.min(96, pct));
      heroSplit.style.setProperty('--split', `${currentHeroSplit.toFixed(2)}%`);
      if (heroHandle) {
        heroHandle.setAttribute('aria-valuenow', String(Math.round(currentHeroSplit)));
      }
      syncTogglePills(currentHeroSplit);
    };

    const cancelEntranceSweep = () => {
      if (sweepRafId) {
        cancelAnimationFrame(sweepRafId);
        sweepRafId = 0;
      }
    };

    const animateHeroTo = (targetPct: number, duration = 0.42) => {
      cancelEntranceSweep();
      if (reducedMotion) {
        applyHeroSplit(targetPct);
        return;
      }
      const startPct = currentHeroSplit;
      const delta = targetPct - startPct;
      const startTime = performance.now();
      const durationMs = Math.max(120, duration * 1000);
      const tick = (now: number) => {
        if (!heroSplit.isConnected) return;
        const t = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        applyHeroSplit(startPct + delta * eased);
        if (t < 1) {
          sweepRafId = requestAnimationFrame(tick);
        } else {
          sweepRafId = 0;
        }
      };
      sweepRafId = requestAnimationFrame(tick);
    };

    // Synchronize responsive default split across overlay clip-path, divider, and handle
    applyHeroSplit(defaultHeroSplit);

    const toggleHandlers: Array<{ btn: HTMLButtonElement; fn: () => void }> = [];
    curtainToggles.forEach((btn) => {
      const fn = () => {
        const target = btn.dataset.curtainToggle === 'disconnected' ? 92 : 8;
        animateHeroTo(target, 0.5);
      };
      btn.addEventListener('click', fn);
      toggleHandlers.push({ btn, fn });
    });

    const flushHeroDrag = () => {
      heroRafId = 0;
      const pct = ((pendingHeroClientX - heroRectLeft) / Math.max(heroRectWidth, 1)) * 100;
      applyHeroSplit(pct);
    };

    const onHeroPointerDown = (e: PointerEvent) => {
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest('a, button:not([data-hero-handle])')) return;
      if (e.pointerType !== 'touch') e.preventDefault();

      cancelEntranceSweep();
      const rect = heroSplit.getBoundingClientRect();
      heroRectLeft = rect.left;
      heroRectWidth = rect.width || 1;
      isDraggingHero = true;
      pendingHeroClientX = e.clientX;

      try {
        (targetEl?.closest('[data-hero-handle]') || heroSplit).setPointerCapture(e.pointerId);
      } catch {}

      if (!heroRafId) {
        heroRafId = requestAnimationFrame(flushHeroDrag);
      }
    };

    const onHeroPointerMove = (e: PointerEvent) => {
      if (!isDraggingHero) return;
      pendingHeroClientX = e.clientX;
      if (!heroRafId) {
        heroRafId = requestAnimationFrame(flushHeroDrag);
      }
    };

    const onHeroPointerUp = (e: PointerEvent) => {
      if (!isDraggingHero) return;
      isDraggingHero = false;
      try {
        if (heroSplit.hasPointerCapture(e.pointerId)) heroSplit.releasePointerCapture(e.pointerId);
        if (heroHandle?.hasPointerCapture(e.pointerId)) heroHandle.releasePointerCapture(e.pointerId);
      } catch {}
    };

    const onHeroHandleKey = (e: KeyboardEvent) => {
      cancelEntranceSweep();
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        applyHeroSplit(currentHeroSplit - 5);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        applyHeroSplit(currentHeroSplit + 5);
      } else if (e.key === 'Home') {
        e.preventDefault();
        applyHeroSplit(4);
      } else if (e.key === 'End') {
        e.preventDefault();
        applyHeroSplit(96);
      }
    };

    heroSplit.addEventListener('pointerdown', onHeroPointerDown);
    heroSplit.addEventListener('pointermove', onHeroPointerMove, { passive: true });
    heroSplit.addEventListener('pointerup', onHeroPointerUp, { passive: true });
    heroSplit.addEventListener('pointercancel', onHeroPointerUp, { passive: true });
    heroHandle?.addEventListener('keydown', onHeroHandleKey);

    cleanups.push(() => {
      cancelEntranceSweep();
      if (heroRafId) cancelAnimationFrame(heroRafId);
      toggleHandlers.forEach(({ btn, fn }) => btn.removeEventListener('click', fn));
      heroSplit.removeEventListener('pointerdown', onHeroPointerDown);
      heroSplit.removeEventListener('pointermove', onHeroPointerMove);
      heroSplit.removeEventListener('pointerup', onHeroPointerUp);
      heroSplit.removeEventListener('pointercancel', onHeroPointerUp);
      heroHandle?.removeEventListener('keydown', onHeroHandleKey);
    });
  }

  // =========================================================================
  // 2. Mount 3D GCC Globe Lazily Near Viewport
  // =========================================================================
  let globeHandle: GCCGlobeHandle | null = null;
  const globeCanvas = document.querySelector<HTMLCanvasElement>('[data-gcc-globe]');
  if (globeCanvas) {
    let globeDestroyed = false;
    let globeIdleTimer: ReturnType<typeof setTimeout> | null = null;
    const loadGlobe = () => {
      if (globeIdleTimer) {
        clearTimeout(globeIdleTimer);
        globeIdleTimer = null;
      }
      if (globeDestroyed || globeHandle) return;
      void import('./gcc-globe').then(({ mountGCCGlobe }) => {
        if (!globeDestroyed && globeCanvas.isConnected) {
          globeHandle = mountGCCGlobe(globeCanvas);
        }
      });
    };

    const nearBottomViewport = globeCanvas.getBoundingClientRect().top <= window.innerHeight + 650;
    if (nearBottomViewport || !('IntersectionObserver' in window)) {
      loadGlobe();
      cleanups.push(() => {
        globeDestroyed = true;
        globeHandle?.destroy();
      });
    } else {
      const globeObs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            globeObs.disconnect();
            loadGlobe();
          }
        },
        { rootMargin: '650px 0px' }
      );
      globeObs.observe(globeCanvas);
      globeIdleTimer = setTimeout(loadGlobe, 1800);
      cleanups.push(() => {
        globeDestroyed = true;
        if (globeIdleTimer) clearTimeout(globeIdleTimer);
        globeObs.disconnect();
        globeHandle?.destroy();
      });
    }
  }

  // =========================================================================
  // 3. Zero-Reflow Architectural Reveals & Clip-Path Curtains
  // =========================================================================
  const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (revealEls.length > 0) {
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.02 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
      cleanups.push(() => revealObserver.disconnect());
    }
  }

  const curtainRevealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-curtain-reveal]'));
  if (curtainRevealEls.length > 0) {
    if (reducedMotion || !('IntersectionObserver' in window)) {
      curtainRevealEls.forEach((el) => el.classList.add('is-curtain-open'));
    } else {
      const curtainObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-curtain-open');
              curtainObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -6% 0px', threshold: 0.04 }
      );
      curtainRevealEls.forEach((el) => curtainObserver.observe(el));
      cleanups.push(() => curtainObserver.disconnect());
    }
  }

  // =========================================================================
  // 4. Interactive Hotspot Lens Zoom / Pan Controller
  // =========================================================================
  document.querySelectorAll<HTMLElement>('[data-hotspot-stage]').forEach((stage) => {
    const canvas = stage.querySelector<HTMLElement>('[data-hotspot-canvas]');
    const pins = Array.from(stage.querySelectorAll<HTMLButtonElement>('[data-hotspot-pin]'));
    const steps = Array.from(stage.querySelectorAll<HTMLButtonElement>('[data-hotspot-step]'));
    const resetBtn = stage.querySelector<HTMLButtonElement>('[data-hotspot-reset]');
    const numEl = stage.querySelector<HTMLElement>('[data-hotspot-active-num]');
    const labelEl = stage.querySelector<HTMLElement>('[data-hotspot-active-label]');
    const titleEl = stage.querySelector<HTMLElement>('[data-hotspot-active-title]');
    const detailEl = stage.querySelector<HTMLElement>('[data-hotspot-active-detail]');
    const metricEl = stage.querySelector<HTMLElement>('[data-hotspot-active-metric]');
    const isTeal = stage.className.includes('#0B2225');

    const applyPinClasses = (activeIdx: number) => {
      pins.forEach((p, idx) => {
        const active = idx === activeIdx;
        p.setAttribute('aria-pressed', active ? 'true' : 'false');
        p.classList.toggle('hotspot-pin-active', active);
        p.classList.toggle('bg-[#D5F36B]', active && isTeal);
        p.classList.toggle('text-[#102E32]', active && isTeal);
        p.classList.toggle('border-[#D5F36B]', active && isTeal);
        p.classList.toggle('bg-[#102E32]/92', !active && isTeal);
        p.classList.toggle('text-[#F4F1E8]', !active && isTeal);
        p.classList.toggle('bg-[#D94E1F]', active && !isTeal);
        p.classList.toggle('text-white', active && !isTeal);
        p.classList.toggle('border-[#D94E1F]', active && !isTeal);
        p.classList.toggle('bg-[#111315]/92', !active && !isTeal);
        p.classList.toggle('text-[#FAF8F5]', !active && !isTeal);
      });

      steps.forEach((s, idx) => {
        const active = idx === activeIdx;
        s.classList.toggle('bg-[#D5F36B]', active && isTeal);
        s.classList.toggle('text-[#102E32]', active && isTeal);
        s.classList.toggle('border-[#D5F36B]', active && isTeal);
        s.classList.toggle('bg-[#111315]', active && !isTeal);
        s.classList.toggle('text-[#FAF8F5]', active && !isTeal);
        s.classList.toggle('border-[#111315]', active && !isTeal);
      });
    };

    const zoomToPin = async (xPct: number, yPct: number, reset = false) => {
      if (!canvas) return;
      const dx = reset ? 0 : Math.max(-4, Math.min(4, (50 - xPct) * 0.12));
      const dy = reset ? 0 : Math.max(-4, Math.min(4, (50 - yPct) * 0.12));
      const targetScale = reset || reducedMotion ? 1 : 1.08;

      if (resetBtn) resetBtn.classList.toggle('hidden', reset);

      if (reducedMotion) {
        canvas.style.transform = 'translate3d(0,0,0) scale(1)';
        return;
      }

      try {
        const { default: gsapLib } = await import('gsap');
        gsapLib.to(canvas, {
          scale: targetScale,
          xPercent: dx,
          yPercent: dy,
          duration: 0.55,
          ease: 'power3.out',
        });
      } catch {
        canvas.style.transition = 'transform 520ms cubic-bezier(0.19, 1, 0.22, 1)';
        canvas.style.transform = `translate3d(${dx}%, ${dy}%, 0) scale(${targetScale})`;
      }
    };

    const selectSpot = (index: number, triggerZoom = true) => {
      const target = pins[index];
      if (!target) return;
      applyPinClasses(index);

      if (numEl) numEl.textContent = target.getAttribute('data-spot-num') || '';
      if (labelEl) labelEl.textContent = target.getAttribute('data-spot-label') || '';
      if (titleEl) titleEl.textContent = target.getAttribute('data-spot-title') || '';
      if (detailEl) detailEl.textContent = target.getAttribute('data-spot-detail') || '';
      const metric = target.getAttribute('data-spot-metric') || '';
      if (metricEl) {
        metricEl.textContent = metric;
        metricEl.classList.toggle('hidden', !metric);
      }

      if (triggerZoom) {
        const x = Number(target.getAttribute('data-spot-x') || 50);
        const y = Number(target.getAttribute('data-spot-y') || 50);
        void zoomToPin(x, y, false);
      }
    };

    pins.forEach((pin, idx) => {
      const onClick = () => selectSpot(idx, true);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          const next = (idx + 1) % pins.length;
          selectSpot(next, true);
          pins[next]?.focus();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = (idx - 1 + pins.length) % pins.length;
          selectSpot(prev, true);
          pins[prev]?.focus();
        }
      };
      pin.addEventListener('click', onClick);
      pin.addEventListener('keydown', onKey);
      cleanups.push(() => {
        pin.removeEventListener('click', onClick);
        pin.removeEventListener('keydown', onKey);
      });
    });

    steps.forEach((stepBtn, idx) => {
      const onClick = () => selectSpot(idx, true);
      stepBtn.addEventListener('click', onClick);
      cleanups.push(() => stepBtn.removeEventListener('click', onClick));
    });

    if (resetBtn) {
      const onReset = () => void zoomToPin(50, 50, true);
      resetBtn.addEventListener('click', onReset);
      cleanups.push(() => resetBtn.removeEventListener('click', onReset));
    }
  });

  // =========================================================================
  // 5. Instant Split Curtain ("EditorialBeforeAfter" Trace Report)
  // =========================================================================
  document.querySelectorAll<HTMLElement>('[data-split-curtain]').forEach((curtain) => {
    const handle = curtain.querySelector<HTMLElement>('[data-split-handle]');
    if (handle) handle.removeAttribute('aria-valuenow');

    const section = curtain.closest('#deliverables') || document;
    const mobileToggles = Array.from(section.querySelectorAll<HTMLButtonElement>('[data-trace-toggle]'));
    const isMobileViewport = () => window.innerWidth < 768;
    const desktopInitial = Number(curtain.dataset.initialSplit || curtain.getAttribute('aria-valuenow') || 52);

    let split = isMobileViewport() ? 0 : desktopInitial;
    let dragging = false;
    let pendingTouchIntent = false;
    let startX = 0;
    let startY = 0;
    let cachedLeft = 0;
    let cachedWidth = 1;
    let sweepRaf = 0;

    const syncMobileTabs = (pct: number) => {
      const sheetActive = pct < 50;
      mobileToggles.forEach((btn) => {
        const mode = btn.dataset.traceToggle;
        const active = (mode === 'sheet' && sheetActive) || (mode === 'blueprint' && !sheetActive);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.classList.toggle('bg-[#0B1215]', active);
        btn.classList.toggle('text-[#F5EFE4]', active);
        btn.classList.toggle('bg-transparent', !active);
        btn.classList.toggle('text-[#0B1215]', !active);
      });
    };

    const applySplit = (pct: number) => {
      const clamped = Math.max(0, Math.min(100, pct));
      split = clamped <= 2 ? 0 : clamped >= 98 ? 100 : clamped;
      curtain.style.setProperty('--split', `${split.toFixed(2)}%`);
      curtain.setAttribute('aria-valuenow', String(Math.round(split)));
      if (split === 0 || split === 100) {
        curtain.setAttribute('data-edge-parked', 'true');
      } else {
        curtain.removeAttribute('data-edge-parked');
      }
      syncMobileTabs(split);
    };

    const animateSplitTo = (targetPct: number) => {
      if (sweepRaf) cancelAnimationFrame(sweepRaf);
      if (reducedMotion) {
        applySplit(targetPct);
        return;
      }
      const start = split;
      const delta = targetPct - start;
      const t0 = performance.now();
      const tick = (now: number) => {
        if (!curtain.isConnected) return;
        const p = Math.min(1, (now - t0) / 340);
        applySplit(start + delta * (1 - Math.pow(1 - p, 3)));
        sweepRaf = p < 1 ? requestAnimationFrame(tick) : 0;
      };
      sweepRaf = requestAnimationFrame(tick);
    };

    applySplit(split);

    mobileToggles.forEach((btn) => {
      const onTabClick = () => {
        animateSplitTo(btn.dataset.traceToggle === 'blueprint' ? 100 : 0);
      };
      btn.addEventListener('click', onTabClick);
      cleanups.push(() => btn.removeEventListener('click', onTabClick));
    });

    const updateFromClientX = (clientX: number) => {
      applySplit(((clientX - cachedLeft) / Math.max(cachedWidth, 1)) * 100);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (sweepRaf) {
        cancelAnimationFrame(sweepRaf);
        sweepRaf = 0;
      }
      const rect = curtain.getBoundingClientRect();
      cachedLeft = rect.left;
      cachedWidth = rect.width || 1;
      const startedOnHandle = Boolean(e.target instanceof Element && e.target.closest('[data-split-handle]'));

      if (e.pointerType === 'touch' && !startedOnHandle) {
        pendingTouchIntent = true;
        dragging = false;
        startX = e.clientX;
        startY = e.clientY;
        return;
      }

      if (e.pointerType !== 'touch') e.preventDefault();
      pendingTouchIntent = false;
      dragging = true;
      try {
        curtain.setPointerCapture(e.pointerId);
      } catch {}
      updateFromClientX(e.clientX);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (pendingTouchIntent) {
        const dx = Math.abs(e.clientX - startX);
        const dy = Math.abs(e.clientY - startY);
        if (dy > 8 && dy >= dx) {
          pendingTouchIntent = false;
          return;
        }
        if (dx > 10 && dx > dy * 1.25) {
          pendingTouchIntent = false;
          dragging = true;
        } else {
          return;
        }
      }
      if (!dragging) return;
      updateFromClientX(e.clientX);
    };

    const onPointerUp = (e: PointerEvent) => {
      pendingTouchIntent = false;
      if (!dragging) return;
      dragging = false;
      try {
        if (curtain.hasPointerCapture(e.pointerId)) curtain.releasePointerCapture(e.pointerId);
      } catch {}
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (sweepRaf) {
        cancelAnimationFrame(sweepRaf);
        sweepRaf = 0;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        applySplit(split - 5);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        applySplit(split + 5);
      } else if (e.key === 'Home') {
        e.preventDefault();
        applySplit(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        applySplit(100);
      }
    };

    curtain.addEventListener('pointerdown', onPointerDown);
    curtain.addEventListener('pointermove', onPointerMove, { passive: true });
    curtain.addEventListener('pointerup', onPointerUp, { passive: true });
    curtain.addEventListener('pointercancel', onPointerUp, { passive: true });
    curtain.addEventListener('keydown', onKeyDown);

    cleanups.push(() => {
      if (sweepRaf) cancelAnimationFrame(sweepRaf);
      curtain.removeEventListener('pointerdown', onPointerDown);
      curtain.removeEventListener('pointermove', onPointerMove);
      curtain.removeEventListener('pointerup', onPointerUp);
      curtain.removeEventListener('pointercancel', onPointerUp);
      curtain.removeEventListener('keydown', onKeyDown);
    });
  });

  // =========================================================================
  // 6. Work & Co Capabilities Index (GSAP Height/Opacity Accordion)
  // =========================================================================
  const capLedger = document.querySelector<HTMLElement>('[data-cap-ledger]');
  if (capLedger) {
    const capRows = Array.from(capLedger.querySelectorAll<HTMLElement>('[data-cap-row]'));
    let activeCapIdx = 0;

    const setCapRow = (targetIdx: number, toggleIfOpen = true) => {
      const targetRow = capRows[targetIdx];
      if (!targetRow) return;
      const isAlreadyOpen = targetRow.classList.contains('is-open');
      if (isAlreadyOpen && !toggleIfOpen) return;

      const nextOpen = isAlreadyOpen && toggleIfOpen ? -1 : targetIdx;
      activeCapIdx = nextOpen;

      capRows.forEach((row, idx) => {
        const open = idx === nextOpen;
        const trig = row.querySelector<HTMLButtonElement>('[data-cap-trigger]');
        const panel = row.querySelector<HTMLElement>('[data-cap-expand]');
        if (!trig || !panel) return;

        row.classList.toggle('is-open', open);
        row.classList.toggle('bg-[#EFE6D8]', open);
        trig.setAttribute('aria-expanded', open ? 'true' : 'false');

        if (open) {
          const tpl = panel.querySelector<HTMLTemplateElement>('template[data-cap-tpl]');
          if (tpl) {
            panel.appendChild(tpl.content.cloneNode(true));
            tpl.remove();
          }
        }

        if (reducedMotion) {
          panel.style.transition = 'none';
          panel.style.height = open ? 'auto' : '0px';
          panel.style.opacity = open ? '1' : '0';
          panel.style.overflow = open ? 'visible' : 'hidden';
          return;
        }

        panel.style.transition = 'height 380ms cubic-bezier(0.19, 1, 0.22, 1), opacity 280ms ease';
        if (open) {
          const faqTpl = panel.querySelector<HTMLTemplateElement>('template[data-faq-tpl]');
          if (faqTpl) {
            panel.appendChild(faqTpl.content.cloneNode(true));
            faqTpl.remove();
          }
          panel.style.overflow = 'hidden';
          panel.style.height = `${panel.scrollHeight}px`;
          panel.style.opacity = '1';
          const onEnd = () => {
            if (row.classList.contains('is-open')) {
              panel.style.height = 'auto';
              panel.style.overflow = 'visible';
            }
          };
          panel.addEventListener('transitionend', onEnd, { once: true });
        } else {
          if (panel.style.height === 'auto') {
            panel.style.height = `${panel.offsetHeight}px`;
            void panel.offsetHeight;
          }
          panel.style.overflow = 'hidden';
          panel.style.height = '0px';
          panel.style.opacity = '0';
        }
      });
    };

    const canHoverExpand = window.matchMedia('(hover: hover) and (min-width: 1024px)').matches;
    capRows.forEach((row, idx) => {
      const trig = row.querySelector<HTMLButtonElement>('[data-cap-trigger]');
      if (!trig) return;
      const onClick = () => void setCapRow(idx, true);
      trig.addEventListener('click', onClick);
      cleanups.push(() => trig.removeEventListener('click', onClick));

      if (canHoverExpand) {
        let hoverTimer: ReturnType<typeof setTimeout> | null = null;
        const onEnter = () => {
          hoverTimer = setTimeout(() => {
            void setCapRow(idx, false);
          }, 140);
        };
        const onLeave = () => {
          if (hoverTimer) {
            clearTimeout(hoverTimer);
            hoverTimer = null;
          }
        };
        row.addEventListener('pointerenter', onEnter, { passive: true });
        row.addEventListener('pointerleave', onLeave, { passive: true });
        cleanups.push(() => {
          if (hoverTimer) clearTimeout(hoverTimer);
          row.removeEventListener('pointerenter', onEnter);
          row.removeEventListener('pointerleave', onLeave);
        });
      }
    });
  }

  // =========================================================================
  // 7. Interactive UAE Margin & Growth Edge Estimator (#estimator)
  // =========================================================================
  const estimator = document.querySelector<HTMLElement>('[data-edge-estimator]');
  if (estimator) {
    const revInput = estimator.querySelector<HTMLInputElement>('[data-est-revenue]');
    const spendInput = estimator.querySelector<HTMLInputElement>('[data-est-spend]');
    const revLabel = estimator.querySelector<HTMLElement>('[data-est-revenue-label]');
    const spendLabel = estimator.querySelector<HTMLElement>('[data-est-spend-label]');
    const setupBtns = Array.from(estimator.querySelectorAll<HTMLButtonElement>('[data-est-setup]'));

    const section = estimator.closest('section') || document;
    const marginEl = section.querySelector<HTMLElement>('[data-est-margin]');
    const leakageEl = section.querySelector<HTMLElement>('[data-est-leakage]');
    const paybackEl = section.querySelector<HTMLElement>('[data-est-payback]');
    const setupBadge = section.querySelector<HTMLElement>('[data-est-setup-badge]');
    const sendBtn = section.querySelector<HTMLButtonElement>('[data-est-send]');

    type SetupMode = 'multi-agency' | 'in-house' | 'starting-fresh';
    const setupProfiles: Record<SetupMode, { label: string; leakage: number; revLift: number; spendWaste: number; paybackDays: number }> = {
      'multi-agency': { label: 'Multiple Agencies', leakage: 24, revLift: 0.145, spendWaste: 0.24, paybackDays: 58 },
      'in-house': { label: 'In-House + Freelancers', leakage: 18, revLift: 0.11, spendWaste: 0.18, paybackDays: 72 },
      'starting-fresh': { label: 'Starting Fresh', leakage: 12, revLift: 0.085, spendWaste: 0.12, paybackDays: 45 },
    };

    let currentSetup: SetupMode = 'multi-agency';
    const counterState = { margin: 714000, leakage: 24, payback: 58 };
    let estRaf = 0;

    const formatAed = (val: number, plusAtMax = false) => {
      const formatted = `AED ${Math.round(val).toLocaleString('en-US')}`;
      return plusAtMax ? `${formatted}+` : formatted;
    };

    const syncSliderTrack = (input: HTMLInputElement | null) => {
      if (!input) return;
      const min = Number(input.min || 0);
      const max = Number(input.max || 100);
      const val = Number(input.value || 0);
      const pct = ((val - min) / Math.max(max - min, 1)) * 100;
      input.style.setProperty('--range-pct', `${pct.toFixed(1)}%`);
    };

    const computeTargets = () => {
      const rev = Number(revInput?.value || 350000);
      const spend = Number(spendInput?.value || 45000);
      const profile = setupProfiles[currentSetup];
      const annualRecoverable = Math.round(((rev * profile.revLift + spend * profile.spendWaste) * 12) / 1000) * 1000;
      const spendRatioBoost = Math.min(8, Math.round((spend / Math.max(rev, 1)) * 28));
      const leakagePct = Math.min(36, Math.max(9, profile.leakage + (spendRatioBoost - 3)));
      const paybackDays = Math.max(30, Math.min(95, Math.round(profile.paybackDays - (spend / 250000) * 10)));

      if (revLabel) revLabel.textContent = formatAed(rev, rev >= 2000000);
      if (spendLabel) spendLabel.textContent = formatAed(spend);
      if (setupBadge) setupBadge.textContent = profile.label;

      syncSliderTrack(revInput);
      syncSliderTrack(spendInput);

      return { rev, spend, profile, annualRecoverable, leakagePct, paybackDays };
    };

    const renderOutputs = () => {
      if (marginEl) marginEl.textContent = formatAed(counterState.margin);
      if (leakageEl) leakageEl.textContent = `${Math.round(counterState.leakage)}%`;
      if (paybackEl) paybackEl.textContent = `${Math.round(counterState.payback)} Days`;
    };

    const recalculate = (animate = true) => {
      const { annualRecoverable, leakagePct, paybackDays } = computeTargets();
      cancelAnimationFrame(estRaf);
      if (!animate || reducedMotion) {
        counterState.margin = annualRecoverable;
        counterState.leakage = leakagePct;
        counterState.payback = paybackDays;
        renderOutputs();
        return;
      }

      const startMargin = counterState.margin;
      const startLeakage = counterState.leakage;
      const startPayback = counterState.payback;
      const startTime = performance.now();
      const duration = 380;

      const step = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 4);
        counterState.margin = startMargin + (annualRecoverable - startMargin) * eased;
        counterState.leakage = startLeakage + (leakagePct - startLeakage) * eased;
        counterState.payback = startPayback + (paybackDays - startPayback) * eased;
        renderOutputs();
        if (t < 1) estRaf = requestAnimationFrame(step);
      };
      estRaf = requestAnimationFrame(step);
    };

    const updateSetupButtons = (activeMode: SetupMode) => {
      setupBtns.forEach((btn) => {
        const isSelected = btn.getAttribute('data-est-setup') === activeMode;
        btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        btn.classList.toggle('bg-[#111315]', isSelected);
        btn.classList.toggle('text-[#FAF8F5]', isSelected);
        btn.classList.toggle('border-[#111315]', isSelected);
        btn.classList.toggle('bg-[#FAF8F5]', !isSelected);
        btn.classList.toggle('text-[#111315]', !isSelected);
        btn.classList.toggle('border-hairline', !isSelected);
      });
    };

    const onInput = () => recalculate(true);
    revInput?.addEventListener('input', onInput);
    spendInput?.addEventListener('input', onInput);
    cleanups.push(() => {
      revInput?.removeEventListener('input', onInput);
      spendInput?.removeEventListener('input', onInput);
      cancelAnimationFrame(estRaf);
    });

    setupBtns.forEach((btn) => {
      const onSetupClick = () => {
        const mode = btn.getAttribute('data-est-setup') as SetupMode | null;
        if (!mode || !setupProfiles[mode]) return;
        currentSetup = mode;
        updateSetupButtons(mode);
        recalculate(true);
      };
      btn.addEventListener('click', onSetupClick);
      cleanups.push(() => btn.removeEventListener('click', onSetupClick));
    });

    // Skip eager load-time layout/style recalculation; sync once near viewport or on interaction
    let estSynced = false;
    const syncEstimatorOnce = () => {
      if (estSynced) return;
      estSynced = true;
      recalculate(false);
    };
    if ('IntersectionObserver' in window) {
      const estObs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            estObs.disconnect();
            syncEstimatorOnce();
          }
        },
        { rootMargin: '350px' }
      );
      estObs.observe(estimator);
      cleanups.push(() => estObs.disconnect());
    }

    const onSendClick = () => {
      const { rev, spend, profile, annualRecoverable, leakagePct, paybackDays } = computeTargets();
      const formEl = document.getElementById('edgeAuditForm') as HTMLFormElement | null;
      const successPanel = document.getElementById('formSuccessPanel');
      const challengeBox = document.getElementById('contactChallenge') as HTMLTextAreaElement | null;
      const contactSection = document.getElementById('contact');

      if (formEl && formEl.classList.contains('hidden')) {
        formEl.classList.remove('hidden');
        successPanel?.classList.add('hidden');
      }

      if (challengeBox) {
        challengeBox.value =
          `UAE Edge Estimator Snapshot:\n` +
          `• Monthly Revenue: ${formatAed(rev, rev >= 2000000)}\n` +
          `• Monthly Marketing & Tech Spend: ${formatAed(spend)}\n` +
          `• Current Setup: ${profile.label}\n` +
          `• Forecasted Recoverable Margin: ${formatAed(annualRecoverable)}/yr (~${leakagePct}% leakage, ~${paybackDays}-day payback)\n\n` +
          `Primary priorities / notes: `;
        challengeBox.dispatchEvent(new Event('input', { bubbles: true }));
      }

      if (contactSection) {
        const lenisRef = (window as Window & { __omnioLenis?: { scrollTo?: (el: HTMLElement, opts?: object) => void } }).__omnioLenis;
        if (lenisRef && typeof lenisRef.scrollTo === 'function') {
          lenisRef.scrollTo(contactSection, { offset: -84 });
        } else {
          contactSection.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
        setTimeout(() => {
          const nameInput = document.getElementById('contactName') as HTMLInputElement | null;
          nameInput?.focus({ preventScroll: true });
        }, 420);
      }
    };

    sendBtn?.addEventListener('click', onSendClick);
    cleanups.push(() => sendBtn?.removeEventListener('click', onSendClick));
  }

  // =========================================================================
  // 8. Editorial + / − FAQ Accordion (#faq)
  // =========================================================================
  document.querySelectorAll<HTMLElement>('[data-faq-group]').forEach((group) => {
    const items = Array.from(group.querySelectorAll<HTMLElement>('[data-faq-item]'));
    items.forEach((item) => {
      const trigger = item.querySelector<HTMLButtonElement>('[data-faq-trigger]');
      const panel = item.querySelector<HTMLElement>('[data-faq-panel]');
      const vbar = item.querySelector<HTMLElement>('[data-faq-vbar]');
      if (!trigger || !panel) return;

      panel.style.transition = reducedMotion ? 'none' : 'height 0.36s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.3s ease';
      if (vbar) vbar.style.transition = reducedMotion ? 'none' : 'opacity 0.24s cubic-bezier(0.19, 1, 0.22, 1)';

      const setItemState = (open: boolean) => {
        item.setAttribute('data-open', open ? 'true' : 'false');
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (vbar) vbar.style.opacity = open ? '0' : '1';

        if (open) {
          const faqTpl = panel.querySelector<HTMLTemplateElement>('template[data-faq-tpl]');
          if (faqTpl) {
            panel.appendChild(faqTpl.content.cloneNode(true));
            faqTpl.remove();
          }
          panel.style.overflow = 'hidden';
          const targetH = panel.scrollHeight;
          panel.style.height = `${targetH}px`;
          panel.style.opacity = '1';
        } else {
          if (panel.style.height === 'auto') {
            panel.style.height = `${panel.scrollHeight}px`;
            void panel.offsetHeight;
          }
          panel.style.overflow = 'hidden';
          panel.style.height = '0px';
          panel.style.opacity = '0';
        }
      };

      const onToggle = () => {
        const isCurrentlyOpen = item.getAttribute('data-open') === 'true';
        if (!isCurrentlyOpen) {
          items.forEach((other) => {
            if (other !== item && other.getAttribute('data-open') === 'true') {
              const otherTrigger = other.querySelector<HTMLButtonElement>('[data-faq-trigger]');
              const otherPanel = other.querySelector<HTMLElement>('[data-faq-panel]');
              const otherVbar = other.querySelector<HTMLElement>('[data-faq-vbar]');
              other.setAttribute('data-open', 'false');
              otherTrigger?.setAttribute('aria-expanded', 'false');
              if (otherVbar) otherVbar.style.opacity = '1';
              if (otherPanel) {
                if (otherPanel.style.height === 'auto') otherPanel.style.height = `${otherPanel.scrollHeight}px`;
                otherPanel.style.overflow = 'hidden';
                otherPanel.style.height = '0px';
                otherPanel.style.opacity = '0';
              }
            }
          });
        }
        setItemState(!isCurrentlyOpen);
      };

      trigger.addEventListener('click', onToggle);
      cleanups.push(() => trigger.removeEventListener('click', onToggle));
    });
  });

  // =========================================================================
  // 9. GPU-Composited GSAP Choreography & Desktop Lenis Smooth Scroll
  //    - Line-by-line typographic reveals ([data-reveal-lines])
  //    - Self-drawing architectural hairlines ([data-draw-line])
  //    - Parallax depth numerals ([data-parallax-depth])
  //    - Cursor-following preview window (#capabilitiesCursorPreview)
  //    - Pinned Horizontal Cinema Track ([data-method-cinema])
  //    - Tactile Magnetic CTAs ([data-magnetic], .btn-roll-primary, .btn-roll-ember)
  // =========================================================================
  let heavyLoaded = false;
  let heavyDestroy: (() => void) | null = null;
  let cancelled = false;
  let mountTimer: ReturnType<typeof setTimeout> | null = null;

  const hydrateMotionSystems = async () => {
    if (heavyLoaded || cancelled) return;
    heavyLoaded = true;
    if (mountTimer) {
      clearTimeout(mountTimer);
      mountTimer = null;
    }

    const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]);
    if (cancelled) return;

    gsap.registerPlugin(ScrollTrigger);
    const localCleanups: Array<() => void> = [];

    // 9a. Subtle vertical arrival without hiding headings or splitting colors
    const isDesktopMotionViewport = window.innerWidth >= 1024;
    if (!reducedMotion && isDesktopMotionViewport) {
      document.querySelectorAll<HTMLElement>('[data-reveal-lines]').forEach((heading) => {
        if (heading.closest('#top') || heading.dataset.linesSplit === 'true') return;
        heading.dataset.linesSplit = 'true';

        if (heading.getBoundingClientRect().top > window.innerHeight * 0.95) {
          gsap.fromTo(
            heading,
            { y: 10 },
            {
              y: 0,
              duration: 0.55,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: heading,
                start: 'top 95%',
                once: true,
              },
            }
          );
        }
      });

      // 9b. Architectural divider hairlines (keep visible, subtle draw settle)
      document.querySelectorAll<HTMLElement>('[data-draw-line]').forEach((lineEl) => {
        if (lineEl.getBoundingClientRect().top > window.innerHeight * 0.95) {
          gsap.fromTo(
            lineEl,
            { scaleX: 0.45 },
            {
              scaleX: 1,
              duration: 0.7,
              ease: 'expo.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: lineEl,
                start: 'top 95%',
                once: true,
              },
            }
          );
        }
      });
    }

    // Responsive Desktop-Only Motion (Lenis Smooth Scroll, Horizontal Cinema, Parallax, Cursor Preview, Magnetic CTAs)
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const supportsHover = window.matchMedia('(hover: hover)').matches;
      let lenisInstance: {
        raf: (t: number) => void;
        destroy: () => void;
        stop: () => void;
        start: () => void;
        scrollTo: (target: HTMLElement | string | number, opts?: { offset?: number; duration?: number }) => void;
        on: (e: string, cb: (data: { velocity: number }) => void) => void;
      } | null = null;
      let tickerFn: ((time: number) => void) | null = null;

      if (!reducedMotion) {
        void import('lenis').then(({ default: Lenis }) => {
          if (cancelled) return;
          lenisInstance = new Lenis({
            duration: 1.05,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
          }) as typeof lenisInstance;

          (window as Window & { __omnioLenis?: typeof lenisInstance }).__omnioLenis = lenisInstance;

          const openDrawerEl = document.getElementById('archMenuDrawer');
          if (openDrawerEl && !openDrawerEl.classList.contains('hidden')) {
            lenisInstance?.stop();
          }

          lenisInstance?.on('scroll', (e: { velocity: number }) => {
            ScrollTrigger.update();
            globeHandle?.addScrollVelocity(e.velocity || 0);
          });

          tickerFn = (time: number) => lenisInstance?.raf(time * 1000);
          gsap.ticker.add(tickerFn);
          gsap.ticker.lagSmoothing(0);
        });
      }

      // Smooth Anchor Links with Exact Header Offset (-84px)
      const onAnchorClick = (e: MouseEvent) => {
        const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href*="#"]');
        if (!anchor) return;
        const href = anchor.getAttribute('href') || '';
        const hashIdx = href.indexOf('#');
        if (hashIdx === -1) return;
        const pathBefore = href.slice(0, hashIdx);
        if (pathBefore && pathBefore !== '/' && pathBefore !== window.location.pathname) return;
        if (pathBefore === '/' && window.location.pathname !== '/') return;
        const id = href.slice(hashIdx + 1);
        if (!id) return;
        const targetEl = document.getElementById(id);
        if (!targetEl) return;

        e.preventDefault();
        if (lenisInstance && typeof lenisInstance.scrollTo === 'function' && !reducedMotion) {
          lenisInstance.scrollTo(targetEl, { offset: -84, duration: 0.9 });
        } else {
          const top = targetEl.getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? 'auto' : 'smooth' });
        }
      };
      document.addEventListener('click', onAnchorClick);
      localCleanups.push(() => document.removeEventListener('click', onAnchorClick));

      // 9c. Scroll-Scrubbed Parallax Depth on Large Serif Numerals
      if (!reducedMotion) {
        document.querySelectorAll<HTMLElement>('[data-parallax-depth]').forEach((el) => {
          const depth = Number(el.getAttribute('data-parallax-depth') || 6);
          gsap.fromTo(
            el,
            { yPercent: -depth },
            {
              yPercent: depth,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        });
      }

      // 9d. Pinned Horizontal Architectural Cinema Track (MethodSection.astro)
      const cinema = document.querySelector<HTMLElement>('[data-method-cinema]');
      const viewport = cinema?.querySelector<HTMLElement>('[data-method-viewport]');
      const track = cinema?.querySelector<HTMLElement>('[data-method-track]');
      const progressBar = cinema?.querySelector<HTMLElement>('[data-method-progress]');
      const counterEl = cinema?.querySelector<HTMLElement>('[data-method-counter]');

      if (cinema && viewport && track && !reducedMotion) {
        const getDist = () => Math.max(240, track.scrollWidth - viewport.clientWidth);

        gsap.to(track, {
          x: () => -getDist(),
          ease: 'none',
          scrollTrigger: {
            trigger: cinema,
            start: 'top 78px',
            end: () => `+=${getDist()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const prog = self.progress;
              if (progressBar) {
                const scale = 0.25 + prog * 0.75;
                progressBar.style.transform = `scaleX(${scale.toFixed(4)})`;
              }
              if (counterEl) {
                const stepNum = Math.min(4, Math.floor(prog * 3.99) + 1);
                counterEl.textContent = `0${stepNum} / 04`;
              }
            },
          },
        });
      }

      // 9e. Physics-Lagged Cursor-Following Floating Preview Window (DivisionsLedger)
      const cursorPreview = document.getElementById('capabilitiesCursorPreview');
      const cursorPreviewScreen = cursorPreview?.querySelector<HTMLElement>('[data-cursor-preview-screen]');
      const cursorTpl = document.getElementById('capabilitiesCursorTpl') as HTMLTemplateElement | null;
      const capLedgerDesktop = document.querySelector<HTMLElement>('[data-cap-ledger]');
      if (cursorPreview && cursorPreviewScreen && capLedgerDesktop && supportsHover && !reducedMotion) {
        if (cursorTpl && cursorPreviewScreen.childElementCount === 0) {
          cursorPreviewScreen.appendChild(cursorTpl.content.cloneNode(true));
        }
        const slides = Array.from(cursorPreview.querySelectorAll<HTMLElement>('[data-cursor-slide]'));
        const rows = Array.from(capLedgerDesktop.querySelectorAll<HTMLElement>('[data-cap-row]'));
        const px = gsap.quickTo(cursorPreview, 'x', { duration: 0.35, ease: 'power3.out' });
        const py = gsap.quickTo(cursorPreview, 'y', { duration: 0.35, ease: 'power3.out' });
        const pRot = gsap.quickTo(cursorPreview, 'rotation', { duration: 0.4, ease: 'power3.out' });

        let prevClientX = 0;
        let currentSlideIdx = -1;

        const showSlide = (idx: number) => {
          if (idx === currentSlideIdx) return;
          currentSlideIdx = idx;
          slides.forEach((s, i) => {
            s.classList.toggle('opacity-100', i === idx);
            s.classList.toggle('opacity-0', i !== idx);
          });
          if (cursorPreviewScreen) {
            gsap.fromTo(
              cursorPreviewScreen,
              { clipPath: 'inset(0 0 100% 0)' },
              { clipPath: 'inset(0 0 0% 0)', duration: 0.3, ease: 'expo.out' }
            );
          }
        };

        const onLedgerMove = (e: PointerEvent) => {
          const vx = e.clientX - prevClientX;
          prevClientX = e.clientX;
          px(Math.min(window.innerWidth - 344, e.clientX + 26));
          py(Math.min(window.innerHeight - 240, Math.max(88, e.clientY - 110)));
          pRot(Math.max(-2.5, Math.min(2.5, vx * 0.28)));
        };

        const onLedgerEnter = () => {
          gsap.to(cursorPreview, { opacity: 1, duration: 0.25, ease: 'power2.out' });
        };

        const onLedgerLeave = () => {
          gsap.to(cursorPreview, { opacity: 0, duration: 0.2, ease: 'power2.in' });
          pRot(0);
        };

        capLedgerDesktop.addEventListener('pointermove', onLedgerMove, { passive: true });
        capLedgerDesktop.addEventListener('pointerenter', onLedgerEnter, { passive: true });
        capLedgerDesktop.addEventListener('pointerleave', onLedgerLeave, { passive: true });
        localCleanups.push(() => {
          capLedgerDesktop.removeEventListener('pointermove', onLedgerMove);
          capLedgerDesktop.removeEventListener('pointerenter', onLedgerEnter);
          capLedgerDesktop.removeEventListener('pointerleave', onLedgerLeave);
        });

        rows.forEach((row) => {
          const onRowEnter = () => {
            const idx = Number(row.getAttribute('data-preview-index') || 0);
            showSlide(idx);
          };
          row.addEventListener('pointerenter', onRowEnter, { passive: true });
          localCleanups.push(() => row.removeEventListener('pointerenter', onRowEnter));
        });
      }

      // 9f. Tactile Magnetic CTAs ([data-magnetic], .btn-roll-primary, .btn-roll-ember)
      if (!reducedMotion && supportsHover) {
        const magEls = Array.from(
          document.querySelectorAll<HTMLElement>('[data-magnetic], .btn-roll-primary, .btn-roll-ember')
        );
        magEls.forEach((btn) => {
          const mx = gsap.quickTo(btn, 'x', { duration: 0.3, ease: 'power3.out' });
          const my = gsap.quickTo(btn, 'y', { duration: 0.3, ease: 'power3.out' });
          const onMove = (e: PointerEvent) => {
            const r = btn.getBoundingClientRect();
            const dx = ((e.clientX - r.left) / Math.max(r.width, 1) - 0.5) * 12;
            const dy = ((e.clientY - r.top) / Math.max(r.height, 1) - 0.5) * 12;
            mx(Math.max(-6, Math.min(6, dx)));
            my(Math.max(-6, Math.min(6, dy)));
          };
          const onLeave = () => {
            mx(0);
            my(0);
          };
          btn.addEventListener('pointermove', onMove, { passive: true });
          btn.addEventListener('pointerleave', onLeave, { passive: true });
          localCleanups.push(() => {
            btn.removeEventListener('pointermove', onMove);
            btn.removeEventListener('pointerleave', onLeave);
          });
        });
      }

      // Weighted cursor tilt on EditorialPreviewFrame cards
      if (!reducedMotion && supportsHover) {
        document.querySelectorAll<HTMLElement>('[data-preview-tilt="true"]').forEach((frame) => {
          const rx = gsap.quickTo(frame, 'rotateX', { duration: 0.5, ease: 'power3.out' });
          const ry = gsap.quickTo(frame, 'rotateY', { duration: 0.5, ease: 'power3.out' });
          const onMove = (e: PointerEvent) => {
            const rect = frame.getBoundingClientRect();
            const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
            const py = (e.clientY - rect.top) / Math.max(rect.height, 1);
            ry((px - 0.5) * 4);
            rx(-(py - 0.5) * 3.5);
          };
          const onLeave = () => {
            rx(0);
            ry(0);
          };
          frame.addEventListener('pointermove', onMove, { passive: true });
          frame.addEventListener('pointerleave', onLeave, { passive: true });
          localCleanups.push(() => {
            frame.removeEventListener('pointermove', onMove);
            frame.removeEventListener('pointerleave', onLeave);
          });
        });
      }

      // Subtle weighted cursor tracking (#editorialCursor)
      const cursor = document.querySelector<HTMLElement>('#editorialCursor');
      const cursorLabel = cursor?.querySelector<HTMLElement>('[data-cursor-label]');
      if (cursor && window.matchMedia('(pointer: fine)').matches && !reducedMotion) {
        const cx = gsap.quickTo(cursor, 'x', { duration: 0.28, ease: 'expo.out' });
        const cy = gsap.quickTo(cursor, 'y', { duration: 0.28, ease: 'expo.out' });
        const onPointer = (e: PointerEvent) => {
          cx(e.clientX);
          cy(e.clientY);
          const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]');
          const label = target?.getAttribute('data-cursor') || '';
          if (label) {
            cursor.classList.add('is-expanded');
            if (cursorLabel) cursorLabel.textContent = label;
          } else {
            cursor.classList.remove('is-expanded');
            if (cursorLabel) cursorLabel.textContent = '';
          }
        };
        window.addEventListener('pointermove', onPointer, { passive: true });
        localCleanups.push(() => window.removeEventListener('pointermove', onPointer));
      }

      return () => {
        if (tickerFn) gsap.ticker.remove(tickerFn);
        if ((window as Window & { __omnioLenis?: unknown }).__omnioLenis === lenisInstance) {
          (window as Window & { __omnioLenis?: unknown }).__omnioLenis = null;
        }
        lenisInstance?.destroy();
      };
    });

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }

    heavyDestroy = () => {
      mm.revert();
      localCleanups.forEach((fn) => fn());
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  };

  const isDesktopLayout = window.innerWidth >= 1024;
  const hasDesktopFeatures =
    isDesktopLayout &&
    Boolean(
      document.querySelector('[data-method-cinema], [data-draw-line], [data-parallax-depth], #capabilitiesCursorPreview, [data-reveal-lines]')
    );

  if (hasDesktopFeatures) {
    const triggerMotionHydrate = () => {
      if (cancelled || heavyLoaded) return;
      void hydrateMotionSystems();
    };

    const scheduleIdle = () => {
      const idleWindow = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (typeof idleWindow.requestIdleCallback === 'function') {
        const idleId = idleWindow.requestIdleCallback(triggerMotionHydrate, { timeout: 2200 });
        cleanups.push(() => idleWindow.cancelIdleCallback?.(idleId));
      } else {
        mountTimer = setTimeout(triggerMotionHydrate, 900);
      }
    };

    const onFirstInteract = () => triggerMotionHydrate();
    window.addEventListener('scroll', onFirstInteract, { once: true, passive: true });
    window.addEventListener('pointerdown', onFirstInteract, { once: true, passive: true });
    cleanups.push(() => {
      window.removeEventListener('scroll', onFirstInteract);
      window.removeEventListener('pointerdown', onFirstInteract);
    });

    if (document.readyState === 'complete') {
      scheduleIdle();
    } else {
      window.addEventListener('load', scheduleIdle, { once: true });
      cleanups.push(() => window.removeEventListener('load', scheduleIdle));
    }
  }

  activeCleanup = () => {
    cancelled = true;
    if (mountTimer) clearTimeout(mountTimer);
    cleanups.forEach((fn) => fn());
    heavyDestroy?.();
  };
}

document.addEventListener('astro:before-swap', destroyOmnioEdgeMotion);
document.addEventListener('astro:page-load', initOmnioEdgeMotion);

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initOmnioEdgeMotion, { once: true });
} else {
  initOmnioEdgeMotion();
}
