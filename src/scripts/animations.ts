import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import Lenis from 'lenis';
import { mountHeroShader, type HeroShaderHandle } from './hero-shader';

gsap.registerPlugin(ScrollTrigger, Flip);

let activeCleanup: (() => void) | null = null;

export function initOmnioEdgeMotion() {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cleanups: Array<() => void> = [];

  // 1. Mount WebGL2 Hero Light-Ribbon Shader
  const shaderCanvas = document.querySelector<HTMLCanvasElement>('[data-hero-shader]');
  let shaderHandle: HeroShaderHandle | null = null;
  if (shaderCanvas) {
    shaderHandle = mountHeroShader(shaderCanvas);
    cleanups.push(() => shaderHandle?.destroy());
  }

  // 2. Interactive Draggable "Laser X-Ray" Split Curtain (Works on Desktop + Mobile Touch)
  document.querySelectorAll<HTMLElement>('[data-split-curtain]').forEach((curtain) => {
    const handle = curtain.querySelector<HTMLElement>('[data-split-handle]');
    let split = 52;
    let dragging = false;

    const applySplit = (pct: number) => {
      split = Math.max(8, Math.min(92, pct));
      curtain.style.setProperty('--split', `${split.toFixed(2)}%`);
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

    curtain.addEventListener('pointerdown', onPointerDown);
    curtain.addEventListener('pointermove', onPointerMove);
    curtain.addEventListener('pointerup', onPointerUp);
    curtain.addEventListener('pointercancel', onPointerUp);

    cleanups.push(() => {
      curtain.removeEventListener('pointerdown', onPointerDown);
      curtain.removeEventListener('pointermove', onPointerMove);
      curtain.removeEventListener('pointerup', onPointerUp);
      curtain.removeEventListener('pointercancel', onPointerUp);
    });

    // Introductory sweep so visitors immediately see it is interactive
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
      handle.setAttribute('aria-valuenow', '52');
    }
  });

  // 3. Capabilities Studio: GSAP Flip Shared-Element Morphing + 3D Gyro Tilt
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
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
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

  // 4. GSAP MatchMedia: Desktop Spatial Choreography vs. Mobile Touch Stability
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

        // Scroll-velocity skewX on horizontal cinema slides
        const clampedSkew = gsap.utils.clamp(-4, 4, e.velocity * 0.14);
        gsap.to('[data-velocity-track]', {
          skewX: clampedSkew,
          duration: 0.35,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      });

      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    // A. Hero Scroll-Depth Recession (Apple/Stripe Spatial Frame)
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
          onUpdate: (self) => shaderHandle?.setScroll(self.progress),
        },
      });
    }

    // B. Hero 3D Sculpture Pointer Tilt + Orbit Node Interaction
    const sculpture = document.querySelector<HTMLElement>('[data-hero-sculpture]');
    if (sculpture && !reducedMotion) {
      const rotX = gsap.quickTo(sculpture, 'rotateX', { duration: 0.5, ease: 'power3.out' });
      const rotY = gsap.quickTo(sculpture, 'rotateY', { duration: 0.5, ease: 'power3.out' });

      const onMove = (e: PointerEvent) => {
        const rect = sculpture.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        rotY(nx * 14);
        rotX(-ny * 10);
      };
      const onLeave = () => {
        rotX(0);
        rotY(0);
      };

      sculpture.addEventListener('pointermove', onMove);
      sculpture.addEventListener('pointerleave', onLeave);

      // Gentle ambient float on the 4 orbiting division cards
      gsap.to('[data-orbit-node]', {
        y: (i) => (i % 2 === 0 ? -9 : 9),
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.35,
      });
    }

    // C. 3D Perspective Pinned Stacking Monolith Cards (#reality-stack)
    const stackStage = document.querySelector<HTMLElement>('#reality-stack');
    const stackCards = gsap.utils.toArray<HTMLElement>('[data-stack-card]');
    if (stackStage && stackCards.length > 1 && !reducedMotion) {
      gsap.set(stackCards.slice(1), { yPercent: 108 });

      const stackTl = gsap.timeline({
        scrollTrigger: {
          trigger: stackStage,
          start: 'top top',
          end: `+=${stackCards.length * 105}%`,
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
              scale: 0.89,
              y: -32,
              rotateX: -5,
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

    // D. Pinned 400vw Horizontal Method Cinema Track (#method)
    const methodSection = document.querySelector<HTMLElement>('#method');
    const methodTrack = document.querySelector<HTMLElement>('[data-method-track]');
    const methodCounter = document.querySelector<HTMLElement>('[data-method-counter]');
    const methodBar = document.querySelector<HTMLElement>('[data-method-progress]');

    if (methodSection && methodTrack && !reducedMotion) {
      const slides = gsap.utils.toArray<HTMLElement>('[data-method-slide]');
      const totalSlides = Math.max(slides.length, 1);

      gsap.to(methodTrack, {
        xPercent: -((totalSlides - 1) / totalSlides) * 100,
        ease: 'none',
        scrollTrigger: {
          trigger: methodSection,
          start: 'top top',
          end: `+=${totalSlides * 95}%`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          onUpdate: (self) => {
            const step = Math.min(totalSlides, Math.floor(self.progress * totalSlides) + 1);
            if (methodCounter) {
              methodCounter.textContent = `STEP 0${step} / 0${totalSlides}`;
            }
            if (methodBar) {
              methodBar.style.transform = `scaleX(${Math.max(0.06, self.progress)})`;
            }
          },
        },
      });

      // Inner subtle parallax on each slide card
      slides.forEach((slide) => {
        const inner = slide.querySelector<HTMLElement>('[data-method-parallax]');
        if (inner) {
          gsap.fromTo(
            inner,
            { x: 36 },
            {
              x: -36,
              ease: 'none',
              scrollTrigger: {
                trigger: methodSection,
                start: 'top top',
                end: `+=${totalSlides * 95}%`,
                scrub: 0.8,
              },
            }
          );
        }
      });
    }

    // E. Capabilities Studio 3D Gyro-Tilt & Specular Sheen
    if (studioStage && !reducedMotion) {
      const tiltX = gsap.quickTo(studioStage, 'rotateX', { duration: 0.45, ease: 'power3.out' });
      const tiltY = gsap.quickTo(studioStage, 'rotateY', { duration: 0.45, ease: 'power3.out' });

      const onStageMove = (e: PointerEvent) => {
        const rect = studioStage.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        tiltY((px - 0.5) * 18); // ±9deg
        tiltX(-(py - 0.5) * 14); // ±7deg
        studioStage.style.setProperty('--sheen-x', `${(px * 100).toFixed(1)}%`);
        studioStage.style.setProperty('--sheen-y', `${(py * 100).toFixed(1)}%`);
      };
      const onStageLeave = () => {
        tiltX(0);
        tiltY(0);
      };

      studioStage.addEventListener('pointermove', onStageMove);
      studioStage.addEventListener('pointerleave', onStageLeave);
    }

    // F. Magnetic Elastic Pill Buttons (±14px pull)
    document.querySelectorAll<HTMLElement>('.btn-roll').forEach((btn) => {
      if (reducedMotion) return;
      const pullX = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' });
      const pullY = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' });

      btn.addEventListener('pointermove', (e: PointerEvent) => {
        const rect = btn.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 28;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 22;
        pullX(gsap.utils.clamp(-14, 14, dx));
        pullY(gsap.utils.clamp(-14, 14, dy));
      });
      btn.addEventListener('pointerleave', () => {
        pullX(0);
        pullY(0);
      });
    });

    // G. Contextual Magnetic Editorial Cursor Pill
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

  // 5. Safe Scroll Reveals Across All Viewports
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
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });
  }

  // Refresh ScrollTrigger once custom fonts (Newsreader / Plus Jakarta Sans) finish loading
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  activeCleanup = () => {
    mm.revert();
    cleanups.forEach((fn) => fn());
    ScrollTrigger.getAll().forEach((st) => st.kill());
  };
}

document.addEventListener('DOMContentLoaded', initOmnioEdgeMotion);
document.addEventListener('astro:page-load', initOmnioEdgeMotion);
