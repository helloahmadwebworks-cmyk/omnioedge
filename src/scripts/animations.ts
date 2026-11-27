import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import Lenis from 'lenis';
import { mountTopographyShader } from './topography-shader';

// Awwwards / Locomotive Editorial Motion & WebGL2 Shader System
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, Flip);
  (window as any).gsap = gsap;

  const boot = () => initEditorialMotion();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  document.addEventListener('astro:page-load', () => {
    initEditorialMotion();
    ScrollTrigger.refresh();
  });
}

let mm: gsap.MatchMedia | null = null;
let lenisInstance: Lenis | null = null;
let lenisTickerFn: ((time: number) => void) | null = null;
let shaderCleanup: (() => void) | null = null;
let headerScrollCleanup: (() => void) | null = null;
let cursorCleanup: (() => void) | null = null;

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
      if (child.nodeType === Node.TEXT_NODE) {
        processTextNode(child as Text, node);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    });
  };

  walk(el);
  el.dataset.splitDone = 'true';
  return chars;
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

  if (!window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches) {
    return () => {};
  }

  const xTo = gsap.quickTo(cursor, 'x', { duration: 0.28, ease: 'power3.out' });
  const yTo = gsap.quickTo(cursor, 'y', { duration: 0.28, ease: 'power3.out' });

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

  const onLeaveWindow = () => {
    cursor.style.opacity = '0';
  };
  const onEnterWindow = () => {
    cursor.style.opacity = '1';
  };

  window.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('mouseover', onOver, { passive: true });
  document.addEventListener('mouseleave', onLeaveWindow);
  document.addEventListener('mouseenter', onEnterWindow);

  return () => {
    window.removeEventListener('pointermove', onMove);
    document.removeEventListener('mouseover', onOver);
    document.removeEventListener('mouseleave', onLeaveWindow);
    document.removeEventListener('mouseenter', onEnterWindow);
  };
}

function initCapabilitiesFlip() {
  const rows = Array.from(document.querySelectorAll<HTMLElement>('.cap-division-row'));
  const panels = Array.from(document.querySelectorAll<HTMLElement>('.cap-stage-panel'));
  const indicator = document.querySelector<HTMLElement>('[data-flip-id="active-division-frame"]');
  const stageFrame = document.querySelector<HTMLElement>('[data-flip-stage-frame]');
  if (rows.length === 0 || panels.length === 0) return;

  let activeIdx = 0;

  const activate = (targetIdx: number) => {
    if (targetIdx === activeIdx) return;
    activeIdx = targetIdx;

    const flipTargets: Element[] = [];
    if (indicator) flipTargets.push(indicator);
    if (stageFrame) flipTargets.push(stageFrame);
    const state = flipTargets.length > 0 ? Flip.getState(flipTargets) : null;

    rows.forEach((row, i) => {
      const body = row.querySelector<HTMLElement>('.cap-division-body');
      const slot = row.querySelector<HTMLElement>('[data-flip-frame-slot]');
      if (i === targetIdx) {
        row.classList.add('opacity-100');
        row.classList.remove('opacity-80');
        if (body) body.classList.remove('hidden');
        if (indicator && slot && indicator.parentElement !== slot) {
          slot.appendChild(indicator);
        }
      } else {
        row.classList.remove('opacity-100');
        row.classList.add('opacity-80');
        if (body) body.classList.add('hidden');
      }
    });

    panels.forEach((panel, i) => {
      if (i === targetIdx) {
        panel.classList.remove('pointer-events-none');
        panel.classList.add('pointer-events-auto');
        gsap.fromTo(
          panel,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', overwrite: true }
        );
      } else {
        panel.classList.add('pointer-events-none');
        panel.classList.remove('pointer-events-auto');
        gsap.to(panel, { opacity: 0, y: -8, duration: 0.25, ease: 'power2.in', overwrite: true });
      }
    });

    if (state) {
      Flip.from(state, {
        duration: 0.65,
        ease: 'expo.inOut',
        absolute: true,
        nested: true,
        onComplete: () => ScrollTrigger.refresh(),
      });
    }
  };

  rows.forEach((row, i) => {
    if (row.dataset.flipBound === 'true') return;
    row.dataset.flipBound = 'true';

    row.addEventListener('click', (e) => {
      if ((e.target as HTMLElement | null)?.closest('a')) return;
      activate(i);
    });
  });
}

function initMethodFlip() {
  const list = document.querySelector<HTMLElement>('[data-method-list]');
  if (!list) return;

  const items = Array.from(list.querySelectorAll<HTMLElement>('[data-method-item]'));
  items.forEach((item) => {
    const trigger = item.querySelector<HTMLButtonElement>('[data-method-trigger]');
    const body = item.querySelector<HTMLElement>('[data-method-body]');
    const numEl = item.querySelector<HTMLElement>('.method-num');
    const statusLabel = item.querySelector<HTMLElement>('.method-status-label');
    if (!trigger || !body || trigger.dataset.methodBound === 'true') return;
    trigger.dataset.methodBound = 'true';

    trigger.addEventListener('click', () => {
      const state = Flip.getState(items);
      const isOpen = item.dataset.open === 'true';
      const nextOpen = !isOpen;

      item.dataset.open = nextOpen ? 'true' : 'false';
      trigger.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');

      if (nextOpen) {
        body.classList.remove('hidden');
        if (numEl) {
          numEl.classList.add('text-[#D94E1F]');
          numEl.classList.remove('text-ink');
        }
        if (statusLabel) {
          statusLabel.textContent = 'Artifact −';
          statusLabel.classList.add('text-[#D94E1F]');
          statusLabel.classList.remove('text-ink-muted');
        }
      } else {
        body.classList.add('hidden');
        if (numEl) {
          numEl.classList.remove('text-[#D94E1F]');
          numEl.classList.add('text-ink');
        }
        if (statusLabel) {
          statusLabel.textContent = 'Artifact +';
          statusLabel.classList.remove('text-[#D94E1F]');
          statusLabel.classList.add('text-ink-muted');
        }
      }

      Flip.from(state, {
        duration: 0.52,
        ease: 'power3.inOut',
        nested: true,
        onComplete: () => ScrollTrigger.refresh(),
      });
    });
  });
}

function initOpticalXRayLoupes() {
  document.querySelectorAll<HTMLElement>('[data-xray-stage]').forEach((stage) => {
    if (stage.dataset.xrayBound === 'true') return;
    stage.dataset.xrayBound = 'true';

    const stateProxy = { x: 50, y: 50, r: 0 };
    const syncCssVars = () => {
      stage.style.setProperty('--loupe-x', `${stateProxy.x.toFixed(2)}%`);
      stage.style.setProperty('--loupe-y', `${stateProxy.y.toFixed(2)}%`);
      stage.style.setProperty('--loupe-r', `${stateProxy.r.toFixed(1)}px`);
    };

    const xTo = gsap.quickTo(stateProxy, 'x', { duration: 0.16, ease: 'power3.out', onUpdate: syncCssVars });
    const yTo = gsap.quickTo(stateProxy, 'y', { duration: 0.16, ease: 'power3.out', onUpdate: syncCssVars });
    const rTo = gsap.quickTo(stateProxy, 'r', { duration: 0.24, ease: 'power3.out', onUpdate: syncCssVars });

    stage.addEventListener('pointerenter', () => {
      if (stage.dataset.xrayLocked === 'true') return;
      stage.classList.add('is-hovering');
      rTo(90);
    });

    stage.addEventListener('pointermove', (e) => {
      if (stage.dataset.xrayLocked === 'true') return;
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const py = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      xTo(px);
      yTo(py);
      rTo(90);
    });

    stage.addEventListener('pointerleave', () => {
      stage.classList.remove('is-hovering');
      rTo(0);
    });

    const toggleBtn = stage.querySelector<HTMLButtonElement>('[data-xray-toggle]');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const locked = stage.dataset.xrayLocked === 'true';
        stage.dataset.xrayLocked = locked ? 'false' : 'true';
        toggleBtn.textContent = locked ? 'Inspect X-Ray' : 'Close X-Ray';
      });
    }
  });
}

function initRealityInteractiveStage() {
  const chapters = Array.from(document.querySelectorAll<HTMLElement>('.reality-chapter'));
  const stageBox = document.querySelector<HTMLElement>('[data-reality-stage]');
  if (chapters.length === 0 || !stageBox) return;

  const titleEl = stageBox.querySelector<HTMLElement>('[data-stage-title]');
  const badgeEl = stageBox.querySelector<HTMLElement>('[data-stage-badge]');
  const captionEl = stageBox.querySelector<HTMLElement>('[data-stage-caption]');
  const orbitEl = document.getElementById('svgUnifiedOrbit');
  const lines = [
    document.getElementById('vecLine1'),
    document.getElementById('vecLine2'),
    document.getElementById('vecLine3'),
    document.getElementById('vecLine4'),
  ];
  const nodeWeb = document.getElementById('svgNodeWeb');
  const nodeSearch = document.getElementById('svgNodeSearch');
  const nodeBrand = document.getElementById('svgNodeBrand');
  const nodeData = document.getElementById('svgNodeData');

  const states = [
    {
      title: 'STATE 01 · SILOED VENDOR NODES',
      badge: 'UNLINKED',
      caption: 'Disconnected agencies optimize channels in isolation.',
      orbitOpacity: '0.22',
      lineColor: 'rgba(255,255,255,0.2)',
      lineDash: '5 5',
      transforms: ['translate(-14, -10)', 'translate(14, -12)', 'translate(-10, 12)', 'translate(12, 10)'],
    },
    {
      title: 'STATE 02 · ACCOUNTABILITY LEAKAGE',
      badge: 'MISALIGNED',
      caption: 'Leads drop between junior handoffs, unowned domains, and spreadsheets.',
      orbitOpacity: '0.52',
      lineColor: 'rgba(255,255,255,0.42)',
      lineDash: '3 3',
      transforms: ['translate(-6, -4)', 'translate(6, -5)', 'translate(-4, 5)', 'translate(5, 4)'],
    },
    {
      title: 'STATE 03 · UNIFIED OMNIOEDGE SYSTEM',
      badge: 'CONNECTED',
      caption: 'Four divisions lock around one Edge Map with source-to-revenue telemetry.',
      orbitOpacity: '1',
      lineColor: '#D94E1F',
      lineDash: 'none',
      transforms: ['translate(0, 0)', 'translate(0, 0)', 'translate(0, 0)', 'translate(0, 0)'],
    },
  ];

  const applyState = (stepIdx: number) => {
    const s = states[stepIdx] || states[0];
    chapters.forEach((ch, idx) => {
      const lbl = ch.querySelector('.chapter-label');
      if (idx === stepIdx) {
        ch.classList.add('border-[#D94E1F]/60', 'bg-[#15181A]');
        ch.classList.remove('border-white/12', 'bg-[#15181A]/60');
        if (lbl) {
          lbl.classList.add('text-[#D94E1F]');
          lbl.classList.remove('text-white/60');
        }
      } else {
        ch.classList.remove('border-[#D94E1F]/60', 'bg-[#15181A]');
        ch.classList.add('border-white/12', 'bg-[#15181A]/60');
        if (lbl) {
          lbl.classList.remove('text-[#D94E1F]');
          lbl.classList.add('text-white/60');
        }
      }
    });

    if (titleEl) titleEl.textContent = s.title;
    if (badgeEl) {
      const textSpan = badgeEl.querySelector('span:last-child');
      if (textSpan) textSpan.textContent = s.badge;
    }
    if (captionEl) captionEl.textContent = s.caption;
    if (orbitEl) orbitEl.setAttribute('opacity', s.orbitOpacity);
    lines.forEach((ln) => {
      if (!ln) return;
      ln.setAttribute('stroke', s.lineColor);
      if (s.lineDash === 'none') ln.removeAttribute('stroke-dasharray');
      else ln.setAttribute('stroke-dasharray', s.lineDash);
    });
    if (nodeWeb) nodeWeb.setAttribute('transform', s.transforms[0]);
    if (nodeSearch) nodeSearch.setAttribute('transform', s.transforms[1]);
    if (nodeBrand) nodeBrand.setAttribute('transform', s.transforms[2]);
    if (nodeData) nodeData.setAttribute('transform', s.transforms[3]);
  };

  chapters.forEach((ch, idx) => {
    ch.addEventListener('click', () => applyState(idx));
    ScrollTrigger.create({
      trigger: ch,
      start: 'top 58%',
      end: 'bottom 42%',
      onEnter: () => applyState(idx),
      onEnterBack: () => applyState(idx),
    });
  });

  applyState(0);
}

function initClipPathApertures() {
  const obsidianEl = document.querySelector<HTMLElement>('[data-clip-aperture="obsidian"]');
  if (obsidianEl) {
    gsap.fromTo(
      obsidianEl,
      { clipPath: 'inset(4% 4% 4% 4% round 32px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 0px)',
        ease: 'none',
        scrollTrigger: {
          trigger: obsidianEl,
          start: 'top 85%',
          end: 'top 15%',
          scrub: 0.8,
        },
      }
    );
  }

  const footerEl = document.querySelector<HTMLElement>('[data-clip-aperture="footer"]');
  if (footerEl) {
    gsap.fromTo(
      footerEl,
      { clipPath: 'inset(4% 4% 0% 4% round 28px)' },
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
}

function initMagneticButtons() {
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    if (el.dataset.magBound === 'true') return;
    el.dataset.magBound = 'true';

    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left - rect.width / 2) * 0.16;
      const relY = (e.clientY - rect.top - rect.height / 2) * 0.2;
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

export function initEditorialMotion() {
  if (typeof window === 'undefined') return;

  if (shaderCleanup) shaderCleanup();
  if (headerScrollCleanup) headerScrollCleanup();
  if (cursorCleanup) cursorCleanup();
  teardownLenis();

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const topoCanvas = document.querySelector<HTMLCanvasElement>('[data-topography-canvas]');
  if (topoCanvas) {
    shaderCleanup = mountTopographyShader(topoCanvas, { reducedMotion: prefersReducedMotion });
  }
  headerScrollCleanup = initHeaderThemeAdaptive();
  initCapabilitiesFlip();
  initMethodFlip();
  initOpticalXRayLoupes();

  if (prefersReducedMotion) {
    gsap.set('.hero-fade, .method-item, .cap-division-row, .split-char, [data-clip-aperture]', {
      opacity: 1,
      visibility: 'visible',
      y: 0,
      clipPath: 'none',
      clearProps: 'all',
    });
    return;
  }

  cursorCleanup = initEditorialCursor();

  if (mm) mm.revert();
  ScrollTrigger.getAll().forEach((t) => t.kill());

  mm = gsap.matchMedia();

  // Desktop (1024px+): Lenis Smooth Scroll + Velocity Typography Skew + Magnetic CTAs
  mm.add('(min-width: 1024px)', () => {
    lenisInstance = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    const skewTargets = Array.from(document.querySelectorAll<HTMLElement>('[data-velocity-skew]')).map((el) => ({
      skewTo: gsap.quickTo(el, 'skewY', { duration: 0.45, ease: 'power3.out' }),
      xTo: gsap.quickTo(el, 'x', { duration: 0.55, ease: 'power3.out' }),
    }));
    let settleCall: gsap.core.Tween | null = null;

    lenisInstance.on('scroll', (e: { velocity?: number }) => {
      ScrollTrigger.update();
      const vel = e.velocity || 0;
      const clampedSkew = gsap.utils.clamp(-2.2, 2.2, vel * 0.085);
      const clampedDrift = gsap.utils.clamp(-8, 8, vel * 0.25);

      skewTargets.forEach((t) => {
        t.skewTo(clampedSkew);
        t.xTo(clampedDrift);
      });

      if (settleCall) settleCall.kill();
      settleCall = gsap.delayedCall(0.14, () => {
        skewTargets.forEach((t) => {
          t.skewTo(0);
          t.xTo(0);
        });
      });
    });

    lenisTickerFn = (time: number) => {
      lenisInstance?.raf(time * 1000);
    };
    gsap.ticker.add(lenisTickerFn);
    gsap.ticker.lagSmoothing(0);

    initMagneticButtons();
    setupSharedScrollChoreography({ yShift: 20, duration: 0.72 });

    return () => {
      if (settleCall) settleCall.kill();
      teardownLenis();
    };
  });

  // Tablet & Mobile (< 1024px): Native 60fps Touch Scroll
  mm.add('(max-width: 1023px)', () => {
    setupSharedScrollChoreography({ yShift: 12, duration: 0.5 });
  });
}

function setupSharedScrollChoreography(opts: { yShift: number; duration: number }) {
  // 1. Hero Entrance
  const heroItems = document.querySelectorAll('.hero-fade');
  if (heroItems.length > 0) {
    gsap.fromTo(
      heroItems,
      { y: opts.yShift, opacity: 0.05 },
      {
        y: 0,
        opacity: 1,
        duration: opts.duration,
        stagger: 0.06,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
      }
    );
  }

  // 2. Character-by-Character Scrubbed Statements
  document.querySelectorAll<HTMLElement>('.split-scrub').forEach((heading) => {
    const chars = splitElementCharsPreservingMarkup(heading);
    if (chars.length === 0) return;

    gsap.fromTo(
      chars,
      { opacity: 0.24 },
      {
        opacity: 1,
        stagger: 0.018,
        ease: 'none',
        scrollTrigger: {
          trigger: heading,
          start: 'top 88%',
          end: 'top 38%',
          scrub: 0.35,
        },
      }
    );
  });

  // 3. Scroll-Scrubbed Clip-Path Apertures (#reality & footer)
  initClipPathApertures();

  // 4. Obsidian Reality SVG Interactive Scroll Observer
  initRealityInteractiveStage();

  // 5. Hand-Drawn Ember SVG Circle on Trace Report
  document.querySelectorAll('.hand-circle-path').forEach((node) => {
    if (node instanceof SVGGeometryElement) {
      const len = node.getTotalLength();
      gsap.set(node, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(node, {
        strokeDashoffset: 0,
        duration: 1.1,
        ease: 'power2.out',
        clearProps: 'strokeDasharray,strokeDashoffset',
        scrollTrigger: {
          trigger: node.closest('[data-method-item]') || node,
          start: 'top 90%',
          once: true,
        },
      });
    }
  });
}
