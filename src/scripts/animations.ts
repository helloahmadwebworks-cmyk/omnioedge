import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Clleancode-Inspired Swiss-Architectural Motion System (gsap.matchMedia + SplitText Character Scrub)
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  (window as any).gsap = gsap;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initArchitecturalMotion();
    });
  } else {
    initArchitecturalMotion();
  }

  document.addEventListener('astro:page-load', () => {
    initArchitecturalMotion();
    ScrollTrigger.refresh();
  });
}

let mm: gsap.MatchMedia | null = null;

function splitElementChars(el: HTMLElement): HTMLElement[] {
  if (el.dataset.splitDone === 'true') {
    return Array.from(el.querySelectorAll('.split-char')) as HTMLElement[];
  }

  const rawText = (el.textContent || '').trim();
  if (!rawText) return [];

  el.setAttribute('aria-label', rawText);
  el.textContent = '';

  const chars: HTMLElement[] = [];
  const words = rawText.split(/\s+/);

  words.forEach((word, wIdx) => {
    const wordSpan = document.createElement('span');
    wordSpan.className = 'split-word';
    wordSpan.setAttribute('aria-hidden', 'true');

    for (const ch of Array.from(word)) {
      const charSpan = document.createElement('span');
      charSpan.className = 'split-char';
      charSpan.textContent = ch;
      wordSpan.appendChild(charSpan);
      chars.push(charSpan);
    }

    el.appendChild(wordSpan);
    if (wIdx < words.length - 1) {
      el.appendChild(document.createTextNode(' '));
    }
  });

  el.dataset.splitDone = 'true';
  return chars;
}

function animateStrokeDraw(el: SVGGeometryElement, triggerEl?: Element | null) {
  const len = el.getTotalLength();
  gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });

  const cfg: gsap.TweenVars = {
    strokeDashoffset: 0,
    duration: 1.1,
    ease: 'power2.out',
    clearProps: 'strokeDasharray,strokeDashoffset',
  };

  if (triggerEl) {
    cfg.scrollTrigger = {
      trigger: triggerEl,
      start: 'top 86%',
      once: true,
    };
  }

  gsap.to(el, cfg);
}

export function initArchitecturalMotion() {
  if (typeof window === 'undefined') return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    gsap.set('.hero-fade, .bento-card, .ledger-row, .division-silo, .split-char', {
      opacity: 1,
      visibility: 'visible',
      y: 0,
      clearProps: 'all',
    });
    return;
  }

  if (mm) {
    mm.revert();
  }
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

  mm = gsap.matchMedia();

  const setupChoreography = (opts: { yShift: number; duration: number }) => {
    // 1. Hero Entrance (immediate on load)
    const heroItems = document.querySelectorAll('.hero-fade');
    if (heroItems.length > 0) {
      gsap.fromTo(
        heroItems,
        { y: opts.yShift, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: opts.duration,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'all',
        }
      );
    }

    // 2. Character-by-Character ScrollTrigger Opacity Scrub on .split-scrub
    document.querySelectorAll<HTMLElement>('.split-scrub').forEach((heading) => {
      const chars = splitElementChars(heading);
      if (chars.length === 0) return;

      gsap.fromTo(
        chars,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.02,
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

    // 3. Bento Card & Ledger Staggers (once: true, non-blocking)
    const revealGroup = (selector: string, targets: string) => {
      const sec = document.querySelector(selector);
      if (!sec) return;
      const els = sec.querySelectorAll(targets);
      if (els.length === 0) return;

      gsap.fromTo(
        els,
        { y: opts.yShift, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: opts.duration,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: sec,
            start: 'top 88%',
            once: true,
          },
        }
      );
    };

    revealGroup('#reality', '.bento-card');
    revealGroup('#method', '.ledger-row');
    revealGroup('#programmes', '.bento-card');
    revealGroup('#capabilities', '.division-silo');
    revealGroup('#sectors', '.bento-card');
    revealGroup('#deliverables', '.bento-card');
    revealGroup('#about', '.arch-bento, .ledger-row');
    revealGroup('#contact', '.arch-bento');

    // 4. Trace Report Highlight Stroke Draw
    document.querySelectorAll('.hand-circle-path').forEach((node) => {
      if (node instanceof SVGGeometryElement) {
        animateStrokeDraw(node, node.closest('#deliverables') || node);
      }
    });
  };

  mm.add('(min-width: 768px)', () => {
    setupChoreography({ yShift: 20, duration: 0.62 });
  });

  mm.add('(max-width: 767px)', () => {
    setupChoreography({ yShift: 12, duration: 0.48 });
  });
}
