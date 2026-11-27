import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Awwwards / Locomotive Editorial Motion & Generative Sculpture System
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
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
let topoCleanup: (() => void) | null = null;
let headerScrollCleanup: (() => void) | null = null;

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

function initTopographyCanvas(reducedMotion: boolean): () => void {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-topography-canvas]');
  if (!canvas) return () => {};

  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  let rafId = 0;
  let targetX = 0.52;
  let targetY = 0.48;
  let curX = 0.52;
  let curY = 0.48;
  let scrollBias = 0;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();

  const onPointerMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
  };

  const onScroll = () => {
    scrollBias = Math.min(1.5, window.scrollY / 900);
  };

  canvas.parentElement?.addEventListener('pointermove', onPointerMove);
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });

  const renderFrame = (timeMs: number) => {
    const t = timeMs * 0.00055;
    curX += (targetX - curX) * 0.06;
    curY += (targetY - curY) * 0.06;

    const w = canvas.clientWidth || 480;
    const h = canvas.clientHeight || 520;

    ctx.clearRect(0, 0, w, h);

    // Subtle precision coordinate crosshairs
    ctx.strokeStyle = 'rgba(246, 244, 239, 0.055)';
    ctx.lineWidth = 1;
    const cols = 6;
    const rows = 6;
    for (let i = 1; i < cols; i++) {
      const gx = (w / cols) * i;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, h);
      ctx.stroke();
    }
    for (let j = 1; j < rows; j++) {
      const gy = (h / rows) * j;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
      ctx.stroke();
    }

    // Multi-layered procedural commercial topography contours
    const lines = 16;
    const focalPx = curX * w;
    const focalPy = curY * h;

    for (let l = 0; l < lines; l++) {
      const progress = l / (lines - 1);
      const baseY = h * (0.24 + progress * 0.56);
      ctx.beginPath();

      const steps = 42;
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const x = u * w;
        const dist = Math.hypot(x - focalPx, baseY - focalPy);
        const ridge = Math.exp(-Math.pow(dist / (w * 0.36), 2)) * (48 - progress * 14);
        const wave =
          Math.sin(u * 5.2 + t * 1.4 + l * 0.35 + scrollBias * 1.8) * 14 +
          Math.cos(u * 3.1 - t * 0.9 + l * 0.25) * 9;
        const y = baseY - ridge + wave;

        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      const isEmberContour = l === 6 || l === 10;
      ctx.strokeStyle = isEmberContour
        ? 'rgba(217, 78, 31, 0.58)'
        : `rgba(246, 244, 239, ${0.12 + (1 - Math.abs(progress - 0.5)) * 0.16})`;
      ctx.lineWidth = isEmberContour ? 1.5 : 1;
      ctx.stroke();
    }

    // Connected Signal Constellation Nodes
    const nodes = [
      { x: w * 0.24 + (curX - 0.5) * 14, y: h * 0.42 + (curY - 0.5) * 10, label: 'STRATEGY' },
      { x: w * 0.52 + (curX - 0.5) * 24, y: h * 0.48 + (curY - 0.5) * 18, label: 'OMNIOEDGE CORE', focal: true },
      { x: w * 0.76 + (curX - 0.5) * 16, y: h * 0.36 + (curY - 0.5) * 12, label: 'WEB & CRO' },
      { x: w * 0.68 + (curX - 0.5) * 14, y: h * 0.64 + (curY - 0.5) * 14, label: 'TRACE AI' },
    ];

    // Links between nodes
    const core = nodes[1];
    nodes.forEach((n, idx) => {
      if (idx === 1) return;
      ctx.beginPath();
      ctx.moveTo(core.x, core.y);
      ctx.lineTo(n.x, n.y);
      ctx.strokeStyle = 'rgba(217, 78, 31, 0.42)';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.setLineDash([]);
    });

    nodes.forEach((n) => {
      if (n.focal) {
        const pulseRadius = 18 + Math.sin(t * 3.2) * 4;
        ctx.beginPath();
        ctx.arc(n.x, n.y, pulseRadius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(217, 78, 31, 0.38)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.focal ? 5 : 3.5, 0, Math.PI * 2);
      ctx.fillStyle = n.focal ? '#D94E1F' : '#F6F4EF';
      ctx.fill();
    });

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  };

  if (reducedMotion) {
    renderFrame(1200);
  } else {
    rafId = window.requestAnimationFrame(renderFrame);
  }

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    canvas.parentElement?.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', resize);
    window.removeEventListener('scroll', onScroll);
  };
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

function initMagneticButtons() {
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    if (el.dataset.magBound === 'true') return;
    el.dataset.magBound = 'true';

    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left - rect.width / 2) * 0.18;
      const relY = (e.clientY - rect.top - rect.height / 2) * 0.22;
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

  if (topoCleanup) topoCleanup();
  if (headerScrollCleanup) headerScrollCleanup();
  teardownLenis();

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  topoCleanup = initTopographyCanvas(prefersReducedMotion);
  headerScrollCleanup = initHeaderThemeAdaptive();

  if (prefersReducedMotion) {
    gsap.set('.hero-fade, .method-item, .cap-division-row, .split-char', {
      opacity: 1,
      visibility: 'visible',
      y: 0,
      clearProps: 'all',
    });
    return;
  }

  if (mm) mm.revert();
  ScrollTrigger.getAll().forEach((t) => t.kill());

  mm = gsap.matchMedia();

  // Desktop (1024px+): Lenis Smooth Scroll + Magnetic Buttons + Deep Choreography
  mm.add('(min-width: 1024px)', () => {
    lenisInstance = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisInstance.on('scroll', ScrollTrigger.update);
    lenisTickerFn = (time: number) => {
      lenisInstance?.raf(time * 1000);
    };
    gsap.ticker.add(lenisTickerFn);
    gsap.ticker.lagSmoothing(0);

    initMagneticButtons();
    setupSharedScrollChoreography({ yShift: 20, duration: 0.72 });

    return () => {
      teardownLenis();
    };
  });

  // Tablet & Mobile (< 1024px): Native 60fps Touch Scroll (Zero Lenis Override)
  mm.add('(max-width: 1023px)', () => {
    setupSharedScrollChoreography({ yShift: 12, duration: 0.5 });
  });
}

function setupSharedScrollChoreography(opts: { yShift: number; duration: number }) {
  // 1. Hero Entrance (immediate on load, non-blocking)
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

  // 2. Character-by-Character Scrubbed Statements (Preserving italic <em> children)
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

  // 3. Obsidian Reality SVG Interactive Scroll Observer
  initRealityInteractiveStage();

  // 4. Safe Editorial Motion Lift (Never strands any section or photo card at opacity: 0)
  document.querySelectorAll('.method-item, .cap-division-row').forEach((el) => {
    gsap.from(el, {
      y: opts.yShift * 0.7,
      duration: opts.duration,
      ease: 'power4.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        once: true,
      },
    });
  });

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
          trigger: node.closest('details') || node,
          start: 'top 90%',
          once: true,
        },
      });
    }
  });
}
