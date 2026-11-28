import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import Lenis from 'lenis';
import { mountHeroShader, type HeroShaderHandle } from './hero-shader';
import { mountHero3DSculpture, type Hero3DHandle } from './hero-3d';
import { mountGCCGlobe, type GCCGlobeHandle } from './gcc-globe';

gsap.registerPlugin(ScrollTrigger, Flip);

let activeCleanup: (() => void) | null = null;

export function initOmnioEdgeMotion() {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cleanups: Array<() => void> = [];

  // 1. Mount WebGL2 Hero Light-Ribbon Shader + Three.js 3D Growth Sculpture
  const shaderCanvas = document.querySelector<HTMLCanvasElement>('[data-hero-shader]');
  let shaderHandle: HeroShaderHandle | null = null;
  if (shaderCanvas) {
    shaderHandle = mountHeroShader(shaderCanvas);
    cleanups.push(() => shaderHandle?.destroy());
  }

  const hero3dStage = document.querySelector<HTMLElement>('[data-hero-3d-stage]');
  const hero3dCanvas = document.querySelector<HTMLCanvasElement>('[data-hero-3d]');
  let hero3dHandle: Hero3DHandle | null = null;
  if (hero3dCanvas && hero3dStage) {
    hero3dHandle = mountHero3DSculpture(hero3dCanvas, hero3dStage);
    cleanups.push(() => hero3dHandle?.destroy());
  }

  // 2. Mount Interactive 3D UAE & GCC Coordinate Globe
  const globeCanvas = document.querySelector<HTMLCanvasElement>('[data-gcc-globe]');
  let globeHandle: GCCGlobeHandle | null = null;
  if (globeCanvas) {
    globeHandle = mountGCCGlobe(globeCanvas);
    cleanups.push(() => globeHandle?.destroy());
  }

  // 3. Interactive Draggable "Laser X-Ray" Split Curtain
  document.querySelectorAll<HTMLElement>('[data-split-curtain]').forEach((curtain) => {
    const handle = curtain.querySelector<HTMLElement>('[data-split-handle]');
    let split = 52;
    let dragging = false;

    const applySplit = (pct: number) => {
      split = Math.max(8, Math.min(92, pct));
      curtain.style.setProperty('--split', `${split.toFixed(2)}%`);
      curtain.setAttribute('aria-valuenow', String(Math.round(split)));
    };
    applySplit(split);

    const updateFromClientX = (clientX: number) => {
      const rect = curtain.getBoundingClientRect();
      if (!rect.width) return;
      applySplit(((clientX - rect.left) / rect.width) * 100);
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      curtain.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (curtain.hasPointerCapture(e.pointerId)) {
        curtain.releasePointerCapture(e.pointerId);
      }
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

    if (!reducedMotion) {
      const proxy = { val: 52 };
      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: curtain,
          start: 'top 78%',
          once: true,
        },
      });
      introTl
        .to(proxy, {
          val: 36,
          duration: 0.65,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (!dragging) applySplit(proxy.val);
          },
        })
        .to(proxy, {
          val: 64,
          duration: 0.75,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (!dragging) applySplit(proxy.val);
          },
        })
        .to(proxy, {
          val: 50,
          duration: 0.55,
          ease: 'power3.out',
          onUpdate: () => {
            if (!dragging) applySplit(proxy.val);
          },
        });
      cleanups.push(() => introTl.kill());
    }

    if (handle) {
      handle.removeAttribute('aria-valuenow');
    }
  });

  // 4. Capabilities Studio: GSAP Flip Shared-Element Morphing
  const divisionTabs = Array.from(document.querySelectorAll<HTMLElement>('[data-division-tab]'));
  const divisionPanels = Array.from(document.querySelectorAll<HTMLElement>('[data-division-panel]'));
  const flipFrame = document.querySelector<HTMLElement>('[data-flip-id="active-division-frame"]');
  const studioStage = document.querySelector<HTMLElement>('[data-studio-stage]');

  const activateDivision = (index: number) => {
    const targetTab = divisionTabs[index];
    if (!targetTab) return;

    const flipState = flipFrame ? Flip.getState(flipFrame) : null;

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

    if (flipState && flipFrame && !reducedMotion) {
      Flip.from(flipState, {
        duration: 0.6,
        ease: 'expo.inOut',
        absolute: true,
      });
    }

    divisionPanels.forEach((panel, i) => {
      const active = i === index;
      if (active) {
        panel.removeAttribute('hidden');
        if (!reducedMotion) {
          gsap.fromTo(
            panel,
            { opacity: 0, scale: 0.96, y: 12 },
            { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'power3.out', clearProps: 'transform' }
          );
        }
      } else {
        panel.setAttribute('hidden', '');
      }
    });
  };

  divisionTabs.forEach((tab, idx) => {
    const handler = (e: Event) => {
      if ((e.target as HTMLElement | null)?.closest('a')) return;
      activateDivision(idx);
    };
    tab.addEventListener('click', handler);
    cleanups.push(() => tab.removeEventListener('click', handler));
  });

  // 5. GSAP MatchMedia: Desktop 3D Spatial Choreography vs. Mobile Touch Stability
  const mm = gsap.matchMedia();

  mm.add('(min-width: 1024px)', () => {
    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenis.on('scroll', (e: { velocity: number }) => {
        ScrollTrigger.update();
        globeHandle?.addScrollVelocity(e.velocity || 0);
      });

      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    // A. Hero Scroll-Depth Recession + 3D Sculpture Zoom Sync
    const heroShell = document.querySelector<HTMLElement>('[data-hero-shell]');
    if (heroShell && !reducedMotion) {
      gsap.to(heroShell, {
        scale: 0.94,
        borderRadius: '32px',
        filter: 'brightness(0.92)',
        ease: 'none',
        scrollTrigger: {
          trigger: heroShell,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
          onUpdate: (self) => {
            shaderHandle?.setScroll(self.progress);
            hero3dHandle?.setScroll(self.progress);
          },
        },
      });
    }

    // B. True Z-Axis 3D Perspective Card Stack (#reality-stack)
    const stackStage = document.querySelector<HTMLElement>('#reality-stack');
    const stackCards = gsap.utils.toArray<HTMLElement>('[data-stack-card]');
    if (stackStage && stackCards.length > 1 && !reducedMotion) {
      gsap.set(stackCards[0], { z: 0, scale: 1, rotateX: 0, yPercent: 0, filter: 'brightness(1)' });
      gsap.set(stackCards.slice(1), { yPercent: 108, z: 0 });

      const stackTl = gsap.timeline({
        scrollTrigger: {
          trigger: stackStage,
          start: 'top 10%',
          end: `+=${stackCards.length * 100}%`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
        },
      });

      stackCards.forEach((card, i) => {
        if (i === 0) return;
        const prev = stackCards[i - 1];
        stackTl
          .to(
            prev,
            {
              z: -130,
              rotateX: -7,
              scale: 0.9,
              filter: 'brightness(0.45)',
              duration: 1,
              ease: 'power2.inOut',
            },
            i - 1
          )
          .to(
            card,
            {
              yPercent: 0,
              duration: 1,
              ease: 'power2.inOut',
            },
            i - 1
          );
      });
    }

    const supportsHover = window.matchMedia('(hover: hover)').matches;

    // C. Apple VisionOS Capabilities Studio 3D Gyro-Tilt (±9deg / ±11deg) & Specular Sheen
    if (studioStage && !reducedMotion && supportsHover) {
      const tiltX = gsap.quickTo(studioStage, 'rotateX', { duration: 0.45, ease: 'power3.out' });
      const tiltY = gsap.quickTo(studioStage, 'rotateY', { duration: 0.45, ease: 'power3.out' });

      const onStageMove = (e: PointerEvent) => {
        const rect = studioStage.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        tiltY((px - 0.5) * 22); // ±11deg
        tiltX(-(py - 0.5) * 18); // ±9deg
        studioStage.style.setProperty('--sheen-x', `${(px * 100).toFixed(1)}%`);
        studioStage.style.setProperty('--sheen-y', `${(py * 100).toFixed(1)}%`);
      };
      const onStageLeave = () => {
        tiltX(0);
        tiltY(0);
      };

      studioStage.addEventListener('pointermove', onStageMove, { passive: true });
      studioStage.addEventListener('pointerleave', onStageLeave, { passive: true });
    }

    // D. 3D Specular Glass Tilt Cards across Flagship Programmes (±6deg)
    document.querySelectorAll<HTMLElement>('[data-tilt-card]').forEach((card) => {
      if (reducedMotion || !supportsHover) return;
      const rx = gsap.quickTo(card, 'rotateX', { duration: 0.4, ease: 'power3.out' });
      const ry = gsap.quickTo(card, 'rotateY', { duration: 0.4, ease: 'power3.out' });

      card.addEventListener('pointermove', (e: PointerEvent) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
        const py = (e.clientY - rect.top) / Math.max(rect.height, 1);
        ry((px - 0.5) * 12); // ±6deg
        rx(-(py - 0.5) * 12); // ±6deg
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      }, { passive: true });

      card.addEventListener('pointerleave', () => {
        rx(0);
        ry(0);
      }, { passive: true });
    });

    // E. Magnetic Elastic Pill Buttons (±14px pull)
    document.querySelectorAll<HTMLElement>('.btn-roll').forEach((btn) => {
      if (reducedMotion || !supportsHover) return;
      const pullX = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' });
      const pullY = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' });

      btn.addEventListener('pointermove', (e: PointerEvent) => {
        const rect = btn.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 28;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 22;
        pullX(gsap.utils.clamp(-14, 14, dx));
        pullY(gsap.utils.clamp(-14, 14, dy));
      }, { passive: true });
      btn.addEventListener('pointerleave', () => {
        pullX(0);
        pullY(0);
      }, { passive: true });
    });

    // F. Contextual Magnetic Editorial Cursor Pill
    const cursor = document.querySelector<HTMLElement>('#editorialCursor');
    const cursorLabel = cursor?.querySelector<HTMLElement>('[data-cursor-label]');
    if (cursor && window.matchMedia('(pointer: fine)').matches && !reducedMotion) {
      const cx = gsap.quickTo(cursor, 'x', { duration: 0.26, ease: 'power3.out' });
      const cy = gsap.quickTo(cursor, 'y', { duration: 0.26, ease: 'power3.out' });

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
    }

    return () => {
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
    };
  });

  // 6. Safe Scroll Reveals Across All Viewports
  if (!reducedMotion) {
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });
  }

  // 7. Interactive UAE Margin & Growth Edge Estimator (#estimator)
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
      'multi-agency': {
        label: 'Multiple Agencies',
        leakage: 24,
        revLift: 0.145,
        spendWaste: 0.24,
        paybackDays: 58,
      },
      'in-house': {
        label: 'In-House + Freelancers',
        leakage: 18,
        revLift: 0.11,
        spendWaste: 0.18,
        paybackDays: 72,
      },
      'starting-fresh': {
        label: 'Starting Fresh',
        leakage: 12,
        revLift: 0.085,
        spendWaste: 0.12,
        paybackDays: 45,
      },
    };

    let currentSetup: SetupMode = 'multi-agency';
    const counterState = { margin: 714000, leakage: 24, payback: 58 };
    let counterTween: gsap.core.Tween | null = null;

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
      const annualRecoverable = Math.round((rev * profile.revLift + spend * profile.spendWaste) * 12 / 1000) * 1000;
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
      if (!animate || reducedMotion) {
        counterState.margin = annualRecoverable;
        counterState.leakage = leakagePct;
        counterState.payback = paybackDays;
        renderOutputs();
        return;
      }
      counterTween?.kill();
      counterTween = gsap.to(counterState, {
        margin: annualRecoverable,
        leakage: leakagePct,
        payback: paybackDays,
        duration: 0.45,
        ease: 'power3.out',
        onUpdate: renderOutputs,
      });
    };

    const updateSetupButtons = (activeMode: SetupMode) => {
      setupBtns.forEach((btn) => {
        const isSelected = btn.getAttribute('data-est-setup') === activeMode;
        btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        btn.classList.toggle('bg-[#111315]', isSelected);
        btn.classList.toggle('text-[#FAF8F5]', isSelected);
        btn.classList.toggle('border-[#111315]', isSelected);
        btn.classList.toggle('bg-white', !isSelected);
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
      counterTween?.kill();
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

  // 8. Interactive Buyer-Intent FAQ Accordion (#faq)
  document.querySelectorAll<HTMLElement>('[data-faq-group]').forEach((group) => {
    const items = Array.from(group.querySelectorAll<HTMLElement>('[data-faq-item]'));
    items.forEach((item) => {
      const trigger = item.querySelector<HTMLButtonElement>('[data-faq-trigger]');
      const panel = item.querySelector<HTMLElement>('[data-faq-panel]');
      const icon = item.querySelector<HTMLElement>('[data-faq-icon]');
      if (!trigger || !panel) return;

      const setItemState = (open: boolean, animate = true) => {
        item.setAttribute('data-open', open ? 'true' : 'false');
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');

        if (!animate || reducedMotion) {
          gsap.set(panel, {
            height: open ? 'auto' : 0,
            opacity: open ? 1 : 0,
            overflow: 'hidden',
          });
          if (icon) gsap.set(icon, { rotation: open ? 45 : 0 });
          return;
        }

        gsap.killTweensOf(panel);
        if (icon) {
          gsap.to(icon, {
            rotation: open ? 45 : 0,
            duration: 0.28,
            ease: 'power2.out',
          });
        }

        if (open) {
          panel.style.overflow = 'hidden';
          gsap.fromTo(
            panel,
            { height: panel.offsetHeight, opacity: 0.4 },
            {
              height: 'auto',
              opacity: 1,
              duration: 0.36,
              ease: 'power3.out',
              onComplete: () => {
                panel.style.height = 'auto';
                ScrollTrigger.refresh();
              },
            }
          );
        } else {
          panel.style.overflow = 'hidden';
          gsap.to(panel, {
            height: 0,
            opacity: 0,
            duration: 0.28,
            ease: 'power2.inOut',
            onComplete: () => ScrollTrigger.refresh(),
          });
        }
      };

      const onToggle = () => {
        const isCurrentlyOpen = item.getAttribute('data-open') === 'true';
        if (!isCurrentlyOpen) {
          items.forEach((other) => {
            if (other !== item && other.getAttribute('data-open') === 'true') {
              const otherTrigger = other.querySelector<HTMLButtonElement>('[data-faq-trigger]');
              const otherPanel = other.querySelector<HTMLElement>('[data-faq-panel]');
              const otherIcon = other.querySelector<HTMLElement>('[data-faq-icon]');
              other.setAttribute('data-open', 'false');
              otherTrigger?.setAttribute('aria-expanded', 'false');
              if (otherIcon) gsap.to(otherIcon, { rotation: 0, duration: 0.24, ease: 'power2.out' });
              if (otherPanel) {
                otherPanel.style.overflow = 'hidden';
                gsap.to(otherPanel, { height: 0, opacity: 0, duration: 0.24, ease: 'power2.inOut' });
              }
            }
          });
        }
        setItemState(!isCurrentlyOpen, true);
      };

      trigger.addEventListener('click', onToggle);
      cleanups.push(() => trigger.removeEventListener('click', onToggle));
    });
  });

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  activeCleanup = () => {
    mm.revert();
    cleanups.forEach((fn) => fn());
    ScrollTrigger.getAll().forEach((st) => st.kill());
  };
}

const scheduleMotionInit = () => {
  requestAnimationFrame(() => initOmnioEdgeMotion());
};

document.addEventListener('DOMContentLoaded', scheduleMotionInit);
document.addEventListener('astro:page-load', scheduleMotionInit);
