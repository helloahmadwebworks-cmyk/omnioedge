import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import Lenis from 'lenis';
import { mountTopographyShader } from './topography-shader';

// Flagship Awwwards Creative Motion Engine (Curtain + Split Hero + 3D Card Stack + Horizontal Pin + 3D Portal + Laser X-Ray + Lenis Velocity)
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, Flip);
  (window as any).gsap = gsap;

  const boot = () => {
    initFlagshipMotion();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  document.addEventListener('astro:page-load', () => {
    initFlagshipMotion();
    ScrollTrigger.refresh();
  });
}

let mm: gsap.MatchMedia | null = null;
let lenisInstance: Lenis | null = null;
let lenisTickerFn: ((time: number) => void) | null = null;
let shaderCleanup: (() => void) | null = null;
let headerScrollCleanup: (() => void) | null = null;
let cursorCleanup: (() => void) | null = null;
let portalCleanup: (() => void) | null = null;

function runOpeningCurtainAndHeroEntrance(reducedMotion: boolean) {
  const curtain = document.getElementById('archCurtain');
  const bar = document.getElementById('archCurtainBar');
  const heroLines = document.querySelectorAll('.hero-line');
  const heroFades = document.querySelectorAll('.hero-fade');

  if (reducedMotion || !curtain || curtain.getAttribute('data-curtain-skip') === '1') {
    if (curtain) curtain.style.display = 'none';
    if (!reducedMotion && heroLines.length > 0) {
      gsap.fromTo(
        heroLines,
        { yPercent: 110 },
        { yPercent: 0, duration: 0.85, stagger: 0.1, ease: 'expo.out', clearProps: 'transform' }
      );
      gsap.fromTo(
        heroFades,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
    }
    return;
  }

  try { sessionStorage.setItem('omnio_curtain_seen', '1'); } catch {}

  const tl = gsap.timeline();
  if (bar) {
    tl.to(bar, { width: '100%', duration: 0.34, ease: 'power2.inOut' });
  }
  tl.to(curtain, {
    clipPath: 'inset(0 0 100% 0)',
    duration: 0.5,
    ease: 'expo.inOut',
    onComplete: () => {
      curtain.style.display = 'none';
    },
  });

  if (heroLines.length > 0) {
    tl.fromTo(
      heroLines,
      { yPercent: 110 },
      { yPercent: 0, duration: 0.88, stagger: 0.1, ease: 'expo.out', clearProps: 'transform' },
      '-=0.25'
    );
  }
  if (heroFades.length > 0) {
    tl.fromTo(
      heroFades,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.75, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' },
      '-=0.6'
    );
  }
}

function initHeroScrollSplitting() {
  const heroEl = document.getElementById('top');
  const leftLine = document.querySelector<HTMLElement>('[data-hero-split="left"]');
  const rightLine = document.querySelector<HTMLElement>('[data-hero-split="right"]');
  if (!heroEl || (!leftLine && !rightLine)) return;

  if (leftLine) {
    gsap.to(leftLine, {
      xPercent: -18,
      ease: 'none',
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.4,
      },
    });
  }

  if (rightLine) {
    gsap.to(rightLine, {
      xPercent: 18,
      ease: 'none',
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.4,
      },
    });
  }
}

function splitElementCharsPreservingMarkup(el: HTMLElement): HTMLElement[] {
  if (el.dataset.splitDone === 'true') {
    return Array.from(el.querySelectorAll('.split-char')) as HTMLElement[];
  }
  const rawLabel = (el.textContent || '').trim();
  if (!rawLabel) return [];
  el.setAttribute('aria-label', rawLabel);

  const chars: HTMLElement[] = [];
  const processTextNode = (textNode: Text, parent: Node) => {
    const content = textNode.textContent || '';
    const tokens = content.split(/(\s+)/);
    const frag = document.createDocumentFragment();
    tokens.forEach((tok) => {
      if (!tok) return;
      if (/^\s+$/.test(tok)) {
        frag.appendChild(document.createTextNode(' '));
      } else {
        const wordSpan = document.createElement('span');
        wordSpan.className = 'split-word';
        wordSpan.setAttribute('aria-hidden', 'true');
        for (const ch of Array.from(tok)) {
          const charSpan = document.createElement('span');
          charSpan.className = 'split-char';
          charSpan.textContent = ch;
          wordSpan.appendChild(charSpan);
          chars.push(charSpan);
        }
        frag.appendChild(wordSpan);
      }
    });
    parent.replaceChild(frag, textNode);
  };

  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) processTextNode(child as Text, node);
      else if (child.nodeType === Node.ELEMENT_NODE) walk(child);
    });
  };
  walk(el);
  el.dataset.splitDone = 'true';
  return chars;
}

function init3DStackingMonoliths() {
  const pinEl = document.querySelector<HTMLElement>('[data-reality-pin]');
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-stack-card]'));
  const statusEl = document.querySelector<HTMLElement>('[data-stack-status]');
  if (!pinEl || cards.length < 3) return;

  gsap.set(cards[0], { yPercent: 0, scale: 1, y: 0, rotateX: 0, filter: 'brightness(1)', zIndex: 1 });
  gsap.set(cards[1], { yPercent: 110, scale: 1, y: 0, rotateX: 0, filter: 'brightness(1)', zIndex: 2 });
  gsap.set(cards[2], { yPercent: 110, scale: 1, y: 0, rotateX: 0, filter: 'brightness(1)', zIndex: 3 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: pinEl,
      pin: true,
      scrub: 0.6,
      start: 'top 9%',
      end: '+=2100',
      anticipatePin: 1,
      onUpdate: (self) => {
        if (!statusEl) return;
        const p = self.progress;
        if (p < 0.35) statusEl.textContent = 'CARD 01 OF 03 · SILOED DECISIONS';
        else if (p < 0.72) statusEl.textContent = 'CARD 02 OF 03 · FRAGMENTED ACCOUNTABILITY';
        else statusEl.textContent = 'CARD 03 OF 03 · UNIFIED EDGE SYSTEM';
      },
    },
  });

  // Transition 1: Card 02 locks over Card 01
  tl.to(cards[1], { yPercent: 0, ease: 'none', duration: 1 }, 0)
    .to(cards[0], { scale: 0.88, y: -36, rotateX: -6, filter: 'brightness(0.45)', ease: 'none', duration: 1 }, 0);

  // Transition 2: Card 03 locks over Card 02
  tl.to(cards[2], { yPercent: 0, ease: 'none', duration: 1 }, 1)
    .to(cards[1], { scale: 0.88, y: -36, rotateX: -6, filter: 'brightness(0.45)', ease: 'none', duration: 1 }, 1)
    .to(cards[0], { scale: 0.8, y: -56, filter: 'brightness(0.25)', ease: 'none', duration: 1 }, 1);
}

function initPinnedHorizontalMethod(lenisVelocityState: { current: number }) {
  const section = document.getElementById('method');
  const track = document.querySelector<HTMLElement>('[data-method-track]');
  const counterEl = document.querySelector<HTMLElement>('[data-method-counter]');
  const progressBar = document.querySelector<HTMLElement>('[data-method-progress]');
  const parallaxBoxes = Array.from(document.querySelectorAll<HTMLElement>('[data-method-parallax]'));
  if (!section || !track) return;

  const skewTo = gsap.quickTo(track, 'skewX', { duration: 0.35, ease: 'power3.out' });
  let skewResetCall: gsap.core.Tween | null = null;

  gsap.to(track, {
    xPercent: -75,
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      pin: true,
      scrub: 0.8,
      start: 'top top',
      end: '+=3000',
      anticipatePin: 1,
      onUpdate: (self) => {
        const idx = Math.min(4, Math.max(1, Math.floor(self.progress * 3.99) + 1));
        if (counterEl) counterEl.textContent = `STEP 0${idx} / 04`;
        if (progressBar) progressBar.style.width = `${25 + self.progress * 75}%`;

        // Velocity skewX bounded between -5deg and 5deg
        const vSkew = gsap.utils.clamp(-5, 5, lenisVelocityState.current * -0.18);
        skewTo(vSkew);
        if (skewResetCall) skewResetCall.kill();
        skewResetCall = gsap.delayedCall(0.14, () => skewTo(0));
      },
    },
  });

  // Subtle inner artifact parallax synchronized with scroll
  parallaxBoxes.forEach((box, idx) => {
    gsap.fromTo(
      box,
      { x: 26 },
      {
        x: -22,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=3000',
          scrub: true,
        },
        delay: idx * 0.02,
      }
    );
  });
}

function initCapabilitiesPortalAndFlip(): () => void {
  const accordion = document.querySelector<HTMLElement>('[data-division-accordion]');
  const rows = Array.from(document.querySelectorAll<HTMLElement>('.cap-division-row'));
  const portal = document.getElementById('capFloatingPortal');
  const portalPanels = Array.from(document.querySelectorAll<HTMLElement>('[data-portal-panel]'));
  if (!accordion || rows.length === 0) return () => {};

  // 1. Click-to-expand accordion via GSAP Flip
  rows.forEach((row) => {
    if (row.dataset.flipBound === 'true') return;
    row.dataset.flipBound = 'true';

    row.addEventListener('click', (e) => {
      if ((e.target as HTMLElement | null)?.closest('a')) return;
      const state = Flip.getState(rows);
      const body = row.querySelector<HTMLElement>('.cap-division-body');
      const sign = row.querySelector<HTMLElement>('.cap-toggle-sign');
      if (!body) return;

      const isHidden = body.classList.contains('hidden');
      rows.forEach((r) => {
        const b = r.querySelector<HTMLElement>('.cap-division-body');
        const s = r.querySelector<HTMLElement>('.cap-toggle-sign');
        if (r === row && isHidden) {
          b?.classList.remove('hidden');
          if (s) s.textContent = '−';
        } else {
          b?.classList.add('hidden');
          if (s) s.textContent = '+';
        }
      });

      Flip.from(state, {
        duration: 0.52,
        ease: 'power3.inOut',
        nested: true,
        onComplete: () => ScrollTrigger.refresh(),
      });
    });
  });

  // 2. Desktop 3D Gyro-Tilted Floating Dark Glass Portal Card (380x460)
  if (!portal || !window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches) {
    return () => {};
  }

  gsap.set(portal, { xPercent: -50, yPercent: -50 });
  const xTo = gsap.quickTo(portal, 'x', { duration: 0.28, ease: 'power3.out' });
  const yTo = gsap.quickTo(portal, 'y', { duration: 0.28, ease: 'power3.out' });
  const rotYTo = gsap.quickTo(portal, 'rotateY', { duration: 0.35, ease: 'power3.out' });
  const rotXTo = gsap.quickTo(portal, 'rotateX', { duration: 0.35, ease: 'power3.out' });
  let settleTimer: number | null = null;
  let lastX = 0;
  let lastY = 0;

  const switchPanel = (index: number) => {
    portalPanels.forEach((panel, i) => {
      if (i === index) {
        panel.classList.add('opacity-100');
        panel.classList.remove('opacity-0');
      } else {
        panel.classList.remove('opacity-100');
        panel.classList.add('opacity-0');
      }
    });
  };

  const onEnterRow = (e: Event) => {
    const idx = Number((e.currentTarget as HTMLElement).dataset.capIndex || 0);
    switchPanel(idx);
    gsap.to(portal, { opacity: 1, scale: 1, duration: 0.3, ease: 'power3.out' });
  };

  const onMoveAccordion = (e: PointerEvent) => {
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;

    // Offset smoothly right-of-cursor keeping row titles legible
    const clampedX = Math.min(window.innerWidth - 220, Math.max(220, e.clientX + 210));
    const clampedY = Math.min(window.innerHeight - 250, Math.max(250, e.clientY));
    xTo(clampedX);
    yTo(clampedY);

    rotYTo(gsap.utils.clamp(-12, 12, dx * 0.45));
    rotXTo(gsap.utils.clamp(-8, 8, dy * -0.45));

    if (settleTimer) window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => {
      rotYTo(0);
      rotXTo(0);
    }, 120);
  };

  const onLeaveAccordion = () => {
    gsap.to(portal, { opacity: 0, scale: 0.94, duration: 0.25, ease: 'power2.in' });
    rotYTo(0);
    rotXTo(0);
  };

  rows.forEach((row) => row.addEventListener('pointerenter', onEnterRow));
  accordion.addEventListener('pointermove', onMoveAccordion, { passive: true });
  accordion.addEventListener('pointerleave', onLeaveAccordion);

  return () => {
    if (settleTimer) window.clearTimeout(settleTimer);
    rows.forEach((row) => row.removeEventListener('pointerenter', onEnterRow));
    accordion.removeEventListener('pointermove', onMoveAccordion);
    accordion.removeEventListener('pointerleave', onLeaveAccordion);
  };
}

function initDraggableLaserSplitCurtain() {
  document.querySelectorAll<HTMLElement>('[data-split-curtain]').forEach((stage) => {
    if (stage.dataset.splitBound === 'true') return;
    stage.dataset.splitBound = 'true';

    const state = { pct: 52 };
    const syncSplit = () => {
      stage.style.setProperty('--split', `${state.pct.toFixed(2)}%`);
    };

    const pctTo = gsap.quickTo(state, 'pct', {
      duration: 0.14,
      ease: 'power2.out',
      onUpdate: syncSplit,
    });

    let isDragging = false;
    let introTween: gsap.core.Timeline | null = null;

    const updateFromClientX = (clientX: number) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width) return;
      const pct = Math.max(6, Math.min(94, ((clientX - rect.left) / rect.width) * 100));
      if (introTween) introTween.kill();
      pctTo(pct);
    };

    stage.addEventListener('pointerdown', (e) => {
      isDragging = true;
      stage.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    stage.addEventListener('pointermove', (e) => {
      if (isDragging || e.pointerType === 'mouse') {
        updateFromClientX(e.clientX);
      }
    });

    stage.addEventListener('pointerup', (e) => {
      isDragging = false;
      try { stage.releasePointerCapture(e.pointerId); } catch {}
    });

    // Gentle introductory oscillation once on viewport entry so interactivity is obvious
    ScrollTrigger.create({
      trigger: stage,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        introTween = gsap.timeline();
        introTween
          .to(state, { pct: 60, duration: 0.65, ease: 'power2.inOut', onUpdate: syncSplit })
          .to(state, { pct: 42, duration: 0.75, ease: 'power2.inOut', onUpdate: syncSplit })
          .to(state, { pct: 52, duration: 0.6, ease: 'power2.out', onUpdate: syncSplit });
      },
    });
  });
}

function initHeaderThemeAdaptive(): () => void {
  const header = document.getElementById('siteHeader');
  if (!header) return () => {};

  const updateTheme = () => {
    const probeY = Math.min(window.innerHeight * 0.25, 42);
    const sections = document.querySelectorAll<HTMLElement>('[data-header-section]');
    let activeTheme = 'light';
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        activeTheme = sec.dataset.headerSection || 'light';
      }
    });
    header.setAttribute('data-header-theme', activeTheme);
  };

  window.addEventListener('scroll', updateTheme, { passive: true });
  window.addEventListener('resize', updateTheme, { passive: true });
  updateTheme();

  return () => {
    window.removeEventListener('scroll', updateTheme);
    window.removeEventListener('resize', updateTheme);
  };
}

function initEditorialCursor(): () => void {
  const cursor = document.getElementById('editorialCursor');
  const labelEl = document.getElementById('editorialCursorLabel');
  if (!cursor || !labelEl) return () => {};
  if (!window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches) return () => {};

  gsap.set(cursor, { xPercent: -50, yPercent: -50 });
  const xTo = gsap.quickTo(cursor, 'x', { duration: 0.25, ease: 'power3.out' });
  const yTo = gsap.quickTo(cursor, 'y', { duration: 0.25, ease: 'power3.out' });

  const onMove = (e: PointerEvent) => {
    xTo(e.clientX);
    yTo(e.clientY);
  };

  const onOver = (e: MouseEvent) => {
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]');
    if (!target) {
      cursor.classList.remove('is-active');
      labelEl.textContent = '';
      return;
    }
    const label = target.dataset.cursor || '';
    if (label) {
      labelEl.textContent = label;
      cursor.classList.add('is-active');
    } else {
      cursor.classList.remove('is-active');
    }
  };

  const onLeave = () => { cursor.style.opacity = '0'; };
  const onEnter = () => { cursor.style.opacity = '1'; };

  window.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('mouseover', onOver, { passive: true });
  document.addEventListener('mouseleave', onLeave);
  document.addEventListener('mouseenter', onEnter);

  return () => {
    window.removeEventListener('pointermove', onMove);
    document.removeEventListener('mouseover', onOver);
    document.removeEventListener('mouseleave', onLeave);
    document.removeEventListener('mouseenter', onEnter);
  };
}

function initMagneticControls() {
  document.querySelectorAll<HTMLElement>('[data-magnetic], .btn-roll-primary').forEach((el) => {
    if (el.dataset.magBound === 'true') return;
    el.dataset.magBound = 'true';

    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const relX = gsap.utils.clamp(-14, 14, ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 28);
      const relY = gsap.utils.clamp(-14, 14, ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 28);
      xTo(relX);
      yTo(relY);
    });

    el.addEventListener('pointerleave', () => {
      xTo(0);
      yTo(0);
    });
  });
}

function initClipPathFooter() {
  const footerEl = document.querySelector<HTMLElement>('[data-clip-aperture="footer"]');
  if (!footerEl) return;
  gsap.fromTo(
    footerEl,
    { clipPath: 'inset(6% 4% 0% 4% round 32px)' },
    {
      clipPath: 'inset(0% 0% 0% 0% round 0px)',
      ease: 'none',
      scrollTrigger: {
        trigger: footerEl,
        start: 'top 94%',
        end: 'top 52%',
        scrub: 0.7,
      },
    }
  );
}

function teardownLenis() {
  if (lenisTickerFn) {
    gsap.ticker.remove(lenisTickerFn);
    lenisTickerFn = null;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}

export function initFlagshipMotion() {
  if (typeof window === 'undefined') return;

  if (shaderCleanup) shaderCleanup();
  if (headerScrollCleanup) headerScrollCleanup();
  if (cursorCleanup) cursorCleanup();
  if (portalCleanup) portalCleanup();
  teardownLenis();

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const topoCanvas = document.querySelector<HTMLCanvasElement>('[data-topography-canvas]');
  if (topoCanvas) {
    shaderCleanup = mountTopographyShader(topoCanvas, { reducedMotion: prefersReducedMotion });
  }
  headerScrollCleanup = initHeaderThemeAdaptive();

  // Reduced motion safety: disable pins/curtains & display stacked monoliths in natural flow
  if (prefersReducedMotion) {
    runOpeningCurtainAndHeroEntrance(true);
    const viewport = document.querySelector<HTMLElement>('[data-stack-viewport]');
    if (viewport) viewport.style.height = 'auto';
    document.querySelectorAll<HTMLElement>('[data-stack-card]').forEach((card) => {
      card.style.position = 'relative';
      card.style.marginBottom = '24px';
    });
    gsap.set('.hero-line, .hero-fade, .split-char, [data-clip-aperture]', {
      opacity: 1,
      y: 0,
      yPercent: 0,
      clipPath: 'none',
      clearProps: 'all',
    });
    return;
  }

  runOpeningCurtainAndHeroEntrance(false);
  cursorCleanup = initEditorialCursor();
  portalCleanup = initCapabilitiesPortalAndFlip();
  initDraggableLaserSplitCurtain();

  if (mm) mm.revert();
  ScrollTrigger.getAll().forEach((t) => t.kill());

  mm = gsap.matchMedia();
  const lenisVelocityState = { current: 0 };

  // Desktop (1024px+): Lenis Smooth Scroll + 400vw Horizontal Method Pin + Velocity Skew + Magnetic Elastic CTAs
  mm.add('(min-width: 1024px)', () => {
    lenisInstance = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    const skewTargets = Array.from(document.querySelectorAll<HTMLElement>('[data-velocity-skew]')).map((el) => ({
      skewTo: gsap.quickTo(el, 'skewY', { duration: 0.42, ease: 'power3.out' }),
    }));
    let resetVelCall: gsap.core.Tween | null = null;

    lenisInstance.on('scroll', (e: { velocity?: number }) => {
      const vel = e.velocity || 0;
      lenisVelocityState.current = vel;
      ScrollTrigger.update();

      const clampedSkew = gsap.utils.clamp(-3.2, 3.2, vel * 0.11);
      skewTargets.forEach((t) => t.skewTo(clampedSkew));

      if (resetVelCall) resetVelCall.kill();
      resetVelCall = gsap.delayedCall(0.14, () => {
        lenisVelocityState.current = 0;
        skewTargets.forEach((t) => t.skewTo(0));
      });
    });

    lenisTickerFn = (time: number) => {
      lenisInstance?.raf(time * 1000);
    };
    gsap.ticker.add(lenisTickerFn);
    gsap.ticker.lagSmoothing(0);

    initMagneticControls();
    initHeroScrollSplitting();
    init3DStackingMonoliths();
    initPinnedHorizontalMethod(lenisVelocityState);
    initClipPathFooter();
    setupManifestoScrubs();

    return () => {
      if (resetVelCall) resetVelCall.kill();
      teardownLenis();
    };
  });

  // Tablet & Mobile (< 1024px): Native 60fps Scroll + 3D Stack Pin + Scroll-Snap Method Cards
  mm.add('(max-width: 1023px)', () => {
    initHeroScrollSplitting();
    init3DStackingMonoliths();
    setupManifestoScrubs();
  });
}

function setupManifestoScrubs() {
  document.querySelectorAll<HTMLElement>('.split-scrub').forEach((heading) => {
    const chars = splitElementCharsPreservingMarkup(heading);
    if (chars.length === 0) return;

    gsap.fromTo(
      chars,
      { opacity: 0.22 },
      {
        opacity: 1,
        stagger: 0.018,
        ease: 'none',
        scrollTrigger: {
          trigger: heading,
          start: 'top 88%',
          end: 'top 36%',
          scrub: 0.35,
        },
      }
    );
  });
}
