import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import Lenis from 'lenis';

// Silky Creative Studio Motion Engine (Instrument / Clay / Pentagram Inspired)
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, Flip);
  (window as any).gsap = gsap;

  const boot = () => {
    initStudioMotion();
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
    initStudioMotion();
    ScrollTrigger.refresh();
  });
}

let mm: gsap.MatchMedia | null = null;
let lenisInstance: Lenis | null = null;
let lenisTickerFn: ((time: number) => void) | null = null;
let cursorCleanup: (() => void) | null = null;
let heroCleanup: (() => void) | null = null;
let capTiltCleanup: (() => void) | null = null;

const pillarDescriptions = [
  '01 Web & Commerce: Sub-second storefronts integrated cleanly with Tabby, Tamara & Odoo.',
  '02 Search & Marketing: Rank #1 across Google UAE and AI answers like ChatGPT & Perplexity.',
  '03 Brand & Content: Authoritative bilingual design systems that elevate trust and pricing power.',
  '04 Data, Software & AI: Automated WhatsApp qualification, ERP sync, and live Power BI revenue tracking.',
];

function initHeroStudioComposition(reducedMotion: boolean): () => void {
  const studio = document.querySelector<HTMLElement>('[data-hero-studio]');
  const stage = document.querySelector<HTMLElement>('[data-studio-stage]');
  const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-pillar-node]'));
  const beams = Array.from(document.querySelectorAll<SVGLineElement>('[data-beam]'));
  const impactEl = document.querySelector<HTMLElement>('[data-composition-impact]');
  if (!studio || nodes.length === 0) return () => {};

  const selectNode = (idx: number) => {
    nodes.forEach((node, i) => {
      if (i === idx) {
        node.style.borderColor = '#D94E1F';
        node.style.transform = 'translateY(-3px)';
      } else {
        node.style.borderColor = '';
        node.style.transform = '';
      }
    });

    beams.forEach((beam, i) => {
      if (i === idx) {
        beam.setAttribute('stroke', '#D94E1F');
        beam.setAttribute('stroke-width', '2.5');
        beam.setAttribute('stroke-opacity', '0.95');
        beam.removeAttribute('stroke-dasharray');
      } else {
        beam.setAttribute('stroke', 'rgba(17,18,20,0.18)');
        beam.setAttribute('stroke-width', '1.6');
        beam.setAttribute('stroke-opacity', '0.75');
        beam.setAttribute('stroke-dasharray', '5 5');
      }
    });

    if (impactEl && pillarDescriptions[idx]) {
      impactEl.textContent = pillarDescriptions[idx];
    }
  };

  nodes.forEach((node, i) => {
    node.addEventListener('click', () => selectNode(i));
    node.addEventListener('pointerenter', () => selectNode(i));
  });

  if (reducedMotion || !stage || !window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches) {
    return () => {};
  }

  // Gentle ambient floating sine motion (+/- 8px)
  const floatTweens = nodes.map((node, i) =>
    gsap.to(node, {
      y: i % 2 === 0 ? -7 : 7,
      duration: 2.6 + i * 0.35,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    })
  );

  // Smooth GSAP spring 3D tilt following cursor inside studio stage
  const rotXTo = gsap.quickTo(stage, 'rotateX', { duration: 0.45, ease: 'power3.out' });
  const rotYTo = gsap.quickTo(stage, 'rotateY', { duration: 0.45, ease: 'power3.out' });

  const onMove = (e: PointerEvent) => {
    const rect = studio.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rotYTo(nx * 10);
    rotXTo(ny * -8);
  };

  const onLeave = () => {
    rotXTo(0);
    rotYTo(0);
  };

  studio.addEventListener('pointermove', onMove, { passive: true });
  studio.addEventListener('pointerleave', onLeave);

  return () => {
    floatTweens.forEach((tw) => tw.kill());
    studio.removeEventListener('pointermove', onMove);
    studio.removeEventListener('pointerleave', onLeave);
  };
}

function initCapabilitiesStudio(reducedMotion: boolean): () => void {
  const tabs = Array.from(document.querySelectorAll<HTMLElement>('[data-cap-tab]'));
  const arts = Array.from(document.querySelectorAll<HTMLElement>('[data-cap-art]'));
  const studioCanvas = document.querySelector<HTMLElement>('[data-cap-studio]');
  if (tabs.length === 0 || arts.length === 0) return () => {};

  let activeIdx = 0;

  const activateTab = (targetIdx: number) => {
    if (targetIdx === activeIdx) return;
    activeIdx = targetIdx;

    const state = reducedMotion ? null : Flip.getState(tabs);

    tabs.forEach((tab, i) => {
      const body = tab.querySelector<HTMLElement>('.cap-tab-body');
      const btn = tab.querySelector<HTMLButtonElement>('button');
      const numEl = btn?.querySelector('span');
      if (i === targetIdx) {
        tab.classList.add('bg-white', 'border-[#D94E1F]', 'shadow-[0_18px_45px_rgba(17,18,20,0.06)]');
        tab.classList.remove('bg-white/60', 'border-hairline');
        body?.classList.remove('hidden');
        btn?.setAttribute('aria-expanded', 'true');
        numEl?.classList.add('text-[#D94E1F]');
        numEl?.classList.remove('text-[#4E525A]');
      } else {
        tab.classList.remove('bg-white', 'border-[#D94E1F]', 'shadow-[0_18px_45px_rgba(17,18,20,0.06)]');
        tab.classList.add('bg-white/60', 'border-hairline');
        body?.classList.add('hidden');
        btn?.setAttribute('aria-expanded', 'false');
        numEl?.classList.remove('text-[#D94E1F]');
        numEl?.classList.add('text-[#4E525A]');
      }
    });

    arts.forEach((art, i) => {
      if (i === targetIdx) {
        art.classList.remove('pointer-events-none');
        if (reducedMotion) {
          art.style.opacity = '1';
        } else {
          gsap.fromTo(
            art,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', overwrite: true }
          );
        }
      } else {
        art.classList.add('pointer-events-none');
        if (reducedMotion) {
          art.style.opacity = '0';
        } else {
          gsap.to(art, { opacity: 0, y: -10, duration: 0.25, ease: 'power2.in', overwrite: true });
        }
      }
    });

    if (state) {
      Flip.from(state, {
        duration: 0.45,
        ease: 'power3.inOut',
        nested: true,
        onComplete: () => ScrollTrigger.refresh(),
      });
    }
  };

  tabs.forEach((tab, i) => {
    if (tab.dataset.tabBound === 'true') return;
    tab.dataset.tabBound = 'true';
    tab.addEventListener('click', (e) => {
      if ((e.target as HTMLElement | null)?.closest('a')) return;
      activateTab(i);
    });
  });

  if (reducedMotion || !studioCanvas || !window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches) {
    return () => {};
  }

  const rotXTo = gsap.quickTo(studioCanvas, 'rotateX', { duration: 0.45, ease: 'power3.out' });
  const rotYTo = gsap.quickTo(studioCanvas, 'rotateY', { duration: 0.45, ease: 'power3.out' });

  const onMove = (e: PointerEvent) => {
    const rect = studioCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rotYTo(nx * 12);
    rotXTo(ny * -10);
  };

  const onLeave = () => {
    rotXTo(0);
    rotYTo(0);
  };

  studioCanvas.addEventListener('pointermove', onMove, { passive: true });
  studioCanvas.addEventListener('pointerleave', onLeave);

  return () => {
    studioCanvas.removeEventListener('pointermove', onMove);
    studioCanvas.removeEventListener('pointerleave', onLeave);
  };
}

function initSplitCurtainSlider(reducedMotion: boolean) {
  document.querySelectorAll<HTMLElement>('[data-split-curtain]').forEach((stage) => {
    if (stage.dataset.splitBound === 'true') return;
    stage.dataset.splitBound = 'true';

    const state = { pct: 52 };
    const sync = () => stage.style.setProperty('--split', `${state.pct.toFixed(2)}%`);
    const pctTo = gsap.quickTo(state, 'pct', { duration: 0.14, ease: 'power2.out', onUpdate: sync });

    let isDragging = false;
    let demoTl: gsap.core.Timeline | null = null;

    const updateFromX = (clientX: number) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width) return;
      const pct = Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100));
      if (demoTl) demoTl.kill();
      pctTo(pct);
    };

    stage.addEventListener('pointerdown', (e) => {
      isDragging = true;
      stage.setPointerCapture(e.pointerId);
      updateFromX(e.clientX);
    });

    stage.addEventListener('pointermove', (e) => {
      if (isDragging || e.pointerType === 'mouse') {
        updateFromX(e.clientX);
      }
    });

    stage.addEventListener('pointerup', (e) => {
      isDragging = false;
      try { stage.releasePointerCapture(e.pointerId); } catch {}
    });

    if (!reducedMotion) {
      ScrollTrigger.create({
        trigger: stage,
        start: 'top 84%',
        once: true,
        onEnter: () => {
          demoTl = gsap.timeline();
          demoTl
            .to(state, { pct: 60, duration: 0.65, ease: 'power2.inOut', onUpdate: sync })
            .to(state, { pct: 42, duration: 0.75, ease: 'power2.inOut', onUpdate: sync })
            .to(state, { pct: 52, duration: 0.6, ease: 'power2.out', onUpdate: sync });
        },
      });
    }
  });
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
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    if (el.dataset.magBound === 'true') return;
    el.dataset.magBound = 'true';

    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const relX = gsap.utils.clamp(-10, 10, ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 20);
      const relY = gsap.utils.clamp(-10, 10, ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 20);
      xTo(relX);
      yTo(relY);
    });

    el.addEventListener('pointerleave', () => {
      xTo(0);
      yTo(0);
    });
  });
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

export function initStudioMotion() {
  if (typeof window === 'undefined') return;

  if (heroCleanup) heroCleanup();
  if (capTiltCleanup) capTiltCleanup();
  if (cursorCleanup) cursorCleanup();
  teardownLenis();

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  heroCleanup = initHeroStudioComposition(prefersReducedMotion);
  capTiltCleanup = initCapabilitiesStudio(prefersReducedMotion);
  initSplitCurtainSlider(prefersReducedMotion);

  if (prefersReducedMotion) {
    gsap.set('.hero-reveal, .studio-reveal', {
      opacity: 1,
      y: 0,
      clearProps: 'all',
    });
    return;
  }

  cursorCleanup = initEditorialCursor();

  if (mm) mm.revert();
  ScrollTrigger.getAll().forEach((t) => t.kill());

  mm = gsap.matchMedia();

  // Desktop (1024px+): Silky Lenis Smooth Scroll + Magnetic CTAs
  mm.add('(min-width: 1024px)', () => {
    lenisInstance = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisInstance.on('scroll', ScrollTrigger.update);
    lenisTickerFn = (time: number) => {
      lenisInstance?.raf(time * 1000);
    };
    gsap.ticker.add(lenisTickerFn);
    gsap.ticker.lagSmoothing(0);

    initMagneticControls();
    setupSilkyReveals({ yShift: 36, duration: 0.72 });

    return () => {
      teardownLenis();
    };
  });

  // Tablet & Mobile (< 1024px): Native 60fps Touch Scroll + Subtle Entrance
  mm.add('(max-width: 1023px)', () => {
    setupSilkyReveals({ yShift: 22, duration: 0.55 });
  });
}

function setupSilkyReveals(opts: { yShift: number; duration: number }) {
  // 1. Hero Smooth Masked Reveals
  const heroEls = document.querySelectorAll('.hero-reveal');
  if (heroEls.length > 0) {
    gsap.fromTo(
      heroEls,
      { y: opts.yShift, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: opts.duration,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );
  }

  // 2. Method Scroll-Linked Progress Indicator
  const methodSection = document.getElementById('method');
  const methodBar = document.querySelector<HTMLElement>('[data-method-scroll-bar]');
  if (methodSection && methodBar) {
    gsap.fromTo(
      methodBar,
      { width: '25%' },
      {
        width: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: methodSection,
          start: 'top 72%',
          end: 'bottom 78%',
          scrub: 0.4,
        },
      }
    );
  }

  // 3. Smooth Studio Card Reveals (once: true, start at top 92%)
  document.querySelectorAll<HTMLElement>('.studio-reveal').forEach((card) => {
    gsap.fromTo(
      card,
      { y: opts.yShift, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: opts.duration,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: card,
          start: 'top 92%',
          once: true,
        },
      }
    );
  });
}
