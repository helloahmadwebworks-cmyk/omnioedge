import { mountGCCGlobe, type GCCGlobeHandle } from './gcc-globe';

let activeCleanup: (() => void) | null = null;

export function initOmnioEdgeMotion() {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cleanups: Array<() => void> = [];

  // 1. Mount Restored Obsidian 4-Division Hero Console (Disconnected Agencies vs OmnioEdge Unified)
  const heroConsole = document.querySelector<HTMLElement>('[data-hero-console]');
  if (heroConsole) {
    const tabs = Array.from(heroConsole.querySelectorAll<HTMLButtonElement>('[data-console-tab]'));
    const tiles = Array.from(heroConsole.querySelectorAll<HTMLElement>('[data-console-tile]'));
    const banner = heroConsole.querySelector<HTMLElement>('[data-console-banner]');
    const bannerText = heroConsole.querySelector<HTMLElement>('[data-console-banner-text]');

    let currentMode: 'unified' | 'disconnected' = 'unified';
    let userInteracted = false;
    let autoTimer: ReturnType<typeof setInterval> | null = null;

    const applyConsoleMode = async (mode: 'unified' | 'disconnected', withFlip = true) => {
      if (currentMode === mode) return;
      currentMode = mode;
      heroConsole.setAttribute('data-console-state', mode);

      const isUnified = mode === 'unified';

      let flipState: unknown = null;
      let FlipPlugin: typeof import('gsap/Flip').Flip | null = null;
      if (withFlip && !reducedMotion) {
        try {
          const [{ default: gsapLib }, { Flip }] = await Promise.all([
            import('gsap'),
            import('gsap/Flip'),
          ]);
          gsapLib.registerPlugin(Flip);
          FlipPlugin = Flip;
          flipState = Flip.getState(tiles);
        } catch {}
      }

      tabs.forEach((tab) => {
        const isUnifiedTab = tab.getAttribute('data-console-tab') === 'unified';
        const active = (isUnified && isUnifiedTab) || (!isUnified && !isUnifiedTab);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');

        if (isUnifiedTab) {
          tab.className = active
            ? 'min-h-[42px] px-4 py-2 rounded-full font-sans text-[14px] font-semibold text-white bg-gradient-to-r from-[#0B6D4E] to-[#128562] border border-[#34D399]/50 shadow-[0_0_20px_rgba(16,185,129,0.28)] inline-flex items-center justify-center gap-2.5 transition-all duration-200 cursor-pointer'
            : 'min-h-[42px] px-4 py-2 rounded-full font-sans text-[14px] font-medium text-white/60 hover:text-white inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer';
          tab.querySelector<HTMLElement>('[data-dot-unified]')?.classList.toggle('hidden', !active);
        } else {
          tab.className = active
            ? 'min-h-[42px] px-4 py-2 rounded-full font-sans text-[14px] font-semibold text-white bg-gradient-to-r from-[#9A3412] to-[#D94E1F] border border-[#FF7A4D]/50 inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer'
            : 'min-h-[42px] px-4 py-2 rounded-full font-sans text-[14px] font-medium text-white/60 hover:text-white inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer';
          tab.querySelector<HTMLElement>('[data-dot-disconnected]')?.classList.toggle('hidden', !active);
        }
      });

      tiles.forEach((tile) => {
        const metricEl = tile.querySelector<HTMLElement>('[data-tile-metric]');
        const labelEl = tile.querySelector<HTMLElement>('[data-tile-label]');
        if (metricEl) {
          metricEl.textContent = metricEl.getAttribute(`data-${mode}`) || '';
          metricEl.classList.toggle('text-[#FAF8F5]', isUnified);
          metricEl.classList.toggle('text-[#FF7A4D]', !isUnified);
        }
        if (labelEl) {
          labelEl.textContent = labelEl.getAttribute(`data-${mode}`) || '';
        }

        tile.classList.toggle('border-white/12', isUnified);
        tile.classList.toggle('border-[#D94E1F]/35', !isUnified);

        tile.querySelectorAll<SVGElement>('[data-svg-unified]').forEach((el) => {
          el.classList.toggle('hidden', !isUnified);
        });
        tile.querySelectorAll<SVGElement>('[data-svg-disconnected]').forEach((el) => {
          el.classList.toggle('hidden', isUnified);
        });
      });

      if (banner && bannerText) {
        bannerText.textContent = bannerText.getAttribute(`data-${mode}`) || '';
        banner.className = isUnified
          ? 'rounded-[10px] bg-gradient-to-r from-[#0B6D4E] to-[#0D7D59] border border-[#34D399]/35 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[12.5px] sm:text-[13px] transition-colors duration-300'
          : 'rounded-[10px] bg-gradient-to-r from-[#7C2D12] to-[#B53B12] border border-[#FF7A4D]/35 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[12.5px] sm:text-[13px] transition-colors duration-300';
      }

      if (FlipPlugin && flipState) {
        FlipPlugin.from(flipState as Flip.FlipState, {
          duration: 0.36,
          ease: 'expo.out',
          stagger: 0.03,
          simple: true,
        });
      }
    };

    const stopAutoPreview = () => {
      userInteracted = true;
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    };

    tabs.forEach((tab) => {
      const onClick = () => {
        stopAutoPreview();
        const nextMode = tab.getAttribute('data-console-tab') === 'disconnected' ? 'disconnected' : 'unified';
        void applyConsoleMode(nextMode, true);
      };
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          stopAutoPreview();
          void applyConsoleMode(currentMode === 'unified' ? 'disconnected' : 'unified', true);
        }
      };
      tab.addEventListener('click', onClick);
      tab.addEventListener('keydown', onKeyDown);
      cleanups.push(() => {
        tab.removeEventListener('click', onClick);
        tab.removeEventListener('keydown', onKeyDown);
      });
    });

    if (!reducedMotion && 'IntersectionObserver' in window) {
      const consoleObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !userInteracted && !autoTimer) {
              autoTimer = setInterval(() => {
                if (userInteracted) {
                  stopAutoPreview();
                  return;
                }
                void applyConsoleMode(currentMode === 'unified' ? 'disconnected' : 'unified', true);
              }, 5200);
            } else if (!entry.isIntersecting && autoTimer) {
              clearInterval(autoTimer);
              autoTimer = null;
            }
          });
        },
        { threshold: 0.35 }
      );
      consoleObserver.observe(heroConsole);
      cleanups.push(() => {
        consoleObserver.disconnect();
        if (autoTimer) clearInterval(autoTimer);
      });
    }
  }

  const globeCanvas = document.querySelector<HTMLCanvasElement>('[data-gcc-globe]');
  let globeHandle: GCCGlobeHandle | null = null;
  if (globeCanvas) {
    globeHandle = mountGCCGlobe(globeCanvas);
    cleanups.push(() => globeHandle?.destroy());
  }

  // 2. Zero-Reflow Architectural Reveal Observer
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

  // 3. Instant 0ms Split Curtain ("Trace Report Sheet vs Technical Blueprint")
  document.querySelectorAll<HTMLElement>('[data-split-curtain]').forEach((curtain) => {
    const handle = curtain.querySelector<HTMLElement>('[data-split-handle]');
    if (handle) handle.removeAttribute('aria-valuenow');

    let split = 52;
    let dragging = false;
    let cachedLeft = 0;
    let cachedWidth = 1;

    const applySplit = (pct: number) => {
      split = Math.max(8, Math.min(92, pct));
      curtain.style.setProperty('--split', `${split.toFixed(2)}%`);
      curtain.setAttribute('aria-valuenow', String(Math.round(split)));
    };

    const updateFromClientX = (clientX: number) => {
      applySplit(((clientX - cachedLeft) / Math.max(cachedWidth, 1)) * 100);
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = curtain.getBoundingClientRect();
      cachedLeft = rect.left;
      cachedWidth = rect.width || 1;
      dragging = true;
      try {
        curtain.setPointerCapture(e.pointerId);
      } catch {}
      updateFromClientX(e.clientX);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      try {
        if (curtain.hasPointerCapture(e.pointerId)) curtain.releasePointerCapture(e.pointerId);
      } catch {}
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        applySplit(split - 5);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        applySplit(split + 5);
      } else if (e.key === 'Home') {
        e.preventDefault();
        applySplit(8);
      } else if (e.key === 'End') {
        e.preventDefault();
        applySplit(92);
      }
    };

    curtain.addEventListener('pointerdown', onPointerDown, { passive: true });
    curtain.addEventListener('pointermove', onPointerMove, { passive: true });
    curtain.addEventListener('pointerup', onPointerUp, { passive: true });
    curtain.addEventListener('pointercancel', onPointerUp, { passive: true });
    curtain.addEventListener('keydown', onKeyDown);

    cleanups.push(() => {
      curtain.removeEventListener('pointerdown', onPointerDown);
      curtain.removeEventListener('pointermove', onPointerMove);
      curtain.removeEventListener('pointerup', onPointerUp);
      curtain.removeEventListener('pointercancel', onPointerUp);
      curtain.removeEventListener('keydown', onKeyDown);
    });
  });

  // 4. Capabilities Index Ledger (Sliding Marker + Adjacent Showcase)
  const divisionTabs = Array.from(document.querySelectorAll<HTMLElement>('[data-division-tab]'));
  const divisionPanels = Array.from(document.querySelectorAll<HTMLElement>('[data-division-panel]'));
  const flipFrame = document.querySelector<HTMLElement>('[data-flip-id="active-division-frame"]');
  let flipModPromise: Promise<typeof import('gsap/Flip')> | null = null;
  let gsapCorePromise: Promise<typeof import('gsap')> | null = null;

  const activateDivision = async (index: number) => {
    const targetTab = divisionTabs[index];
    if (!targetTab) return;

    let flipState: unknown = null;
    if (!reducedMotion && flipFrame) {
      try {
        gsapCorePromise ||= import('gsap');
        flipModPromise ||= import('gsap/Flip');
        const [{ default: gsapLib }, { Flip }] = await Promise.all([gsapCorePromise, flipModPromise]);
        gsapLib.registerPlugin(Flip);
        flipState = Flip.getState(flipFrame);
      } catch {}
    }

    divisionTabs.forEach((tab, i) => {
      const active = i === index;
      const triggerBtn = tab.querySelector<HTMLElement>('[data-division-trigger]');
      if (triggerBtn) triggerBtn.setAttribute('aria-expanded', active ? 'true' : 'false');
      tab.classList.toggle('is-active', active);
      const slot = tab.querySelector<HTMLElement>('[data-flip-slot]');
      if (active && flipFrame && slot) {
        slot.appendChild(flipFrame);
      }
    });

    if (flipState && flipFrame && !reducedMotion && flipModPromise) {
      const { Flip } = await flipModPromise;
      Flip.from(flipState as Flip.FlipState, {
        duration: 0.48,
        ease: 'expo.out',
        absolute: true,
      });
    }

    divisionPanels.forEach((panel, i) => {
      if (i === index) panel.removeAttribute('hidden');
      else panel.setAttribute('hidden', '');
    });
  };

  divisionTabs.forEach((tab, idx) => {
    const handler = (e: Event) => {
      if ((e.target as HTMLElement | null)?.closest('a')) return;
      void activateDivision(idx);
    };
    tab.addEventListener('click', handler);
    cleanups.push(() => tab.removeEventListener('click', handler));
  });

  // 5. Interactive UAE Margin & Growth Edge Estimator (#estimator)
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
        contactSection.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        setTimeout(() => {
          const nameInput = document.getElementById('contactName') as HTMLInputElement | null;
          nameInput?.focus({ preventScroll: true });
        }, 420);
      }
    };

    sendBtn?.addEventListener('click', onSendClick);
    cleanups.push(() => sendBtn?.removeEventListener('click', onSendClick));
    recalculate(false);
  }

  // 6. Editorial + / − FAQ Accordion (#faq)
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

  // 7. Lazy-Load Desktop Smooth Scroll & Weighted Architectural Tilt
  let heavyLoaded = false;
  let heavyDestroy: (() => void) | null = null;
  let cancelled = false;
  let idleTimer: ReturnType<typeof setTimeout> | null = null;

  const hydrateHeavyMotion = async () => {
    if (heavyLoaded || cancelled) return;
    heavyLoaded = true;
    if (idleTimer) {
      clearTimeout(idleTimer);
      idleTimer = null;
    }
    window.removeEventListener('pointermove', onUserWake);
    window.removeEventListener('scroll', onUserWake);
    window.removeEventListener('touchstart', onUserWake);

    const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]);
    if (cancelled) return;

    gsap.registerPlugin(ScrollTrigger);
    const localCleanups: Array<() => void> = [];
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const supportsHover = window.matchMedia('(hover: hover)').matches;
      let lenisInstance: { raf: (t: number) => void; destroy: () => void; stop: () => void; start: () => void; on: (e: string, cb: (data: { velocity: number }) => void) => void } | null = null;
      let tickerFn: ((time: number) => void) | null = null;

      if (!reducedMotion) {
        void import('lenis').then(({ default: Lenis }) => {
          if (cancelled) return;
          lenisInstance = new Lenis({
            duration: 1.05,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
          });
          (window as Window & { __omnioLenis?: typeof lenisInstance }).__omnioLenis = lenisInstance;
          const openDrawerEl = document.getElementById('archMenuDrawer');
          if (openDrawerEl && !openDrawerEl.classList.contains('hidden')) {
            lenisInstance.stop();
          }
          lenisInstance.on('scroll', (e: { velocity: number }) => {
            ScrollTrigger.update();
            globeHandle?.addScrollVelocity(e.velocity || 0);
          });
          tickerFn = (time: number) => lenisInstance?.raf(time * 1000);
          gsap.ticker.add(tickerFn);
          gsap.ticker.lagSmoothing(0);
        });
      }

      // Weighted architectural 3D perspective tilt on showcase panel (no glow)
      const studioStage = document.querySelector<HTMLElement>('[data-studio-stage]');
      if (studioStage && !reducedMotion && supportsHover) {
        const tiltX = gsap.quickTo(studioStage, 'rotateX', { duration: 0.55, ease: 'expo.out' });
        const tiltY = gsap.quickTo(studioStage, 'rotateY', { duration: 0.55, ease: 'expo.out' });
        const onMove = (e: PointerEvent) => {
          const rect = studioStage.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          tiltY((px - 0.5) * 9);
          tiltX(-(py - 0.5) * 7);
        };
        const onLeave = () => { tiltX(0); tiltY(0); };
        studioStage.addEventListener('pointermove', onMove, { passive: true });
        studioStage.addEventListener('pointerleave', onLeave, { passive: true });
        localCleanups.push(() => {
          studioStage.removeEventListener('pointermove', onMove);
          studioStage.removeEventListener('pointerleave', onLeave);
        });
      }

      // Weighted subtle cursor tracking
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

  const onUserWake = () => {
    void hydrateHeavyMotion();
  };
  window.addEventListener('pointermove', onUserWake, { passive: true, once: true });
  window.addEventListener('scroll', onUserWake, { passive: true, once: true });
  window.addEventListener('touchstart', onUserWake, { passive: true, once: true });

  const scheduleHeavyIdle = () => {
    if (cancelled || heavyLoaded) return;
    if ('requestIdleCallback' in window) {
      (window as Window & { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback(
        () => void hydrateHeavyMotion(),
        { timeout: 2800 }
      );
    } else {
      idleTimer = setTimeout(() => void hydrateHeavyMotion(), 2200);
    }
  };

  if (document.readyState === 'complete') {
    idleTimer = setTimeout(scheduleHeavyIdle, 1800);
  } else {
    window.addEventListener('load', () => {
      idleTimer = setTimeout(scheduleHeavyIdle, 1800);
    }, { once: true });
  }

  activeCleanup = () => {
    cancelled = true;
    if (idleTimer) clearTimeout(idleTimer);
    window.removeEventListener('pointermove', onUserWake);
    window.removeEventListener('scroll', onUserWake);
    window.removeEventListener('touchstart', onUserWake);
    cleanups.forEach((fn) => fn());
    heavyDestroy?.();
  };
}

document.addEventListener('DOMContentLoaded', initOmnioEdgeMotion);
document.addEventListener('astro:page-load', initOmnioEdgeMotion);
