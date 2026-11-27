import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Harness.io Mission Control Motion (Clean, Linear, Zero Bounce, strict reduced-motion compliance)
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  (window as any).gsap = gsap;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initResponsiveGSAP();
    });
  } else {
    initResponsiveGSAP();
  }

  document.addEventListener('astro:page-load', () => {
    initResponsiveGSAP();
    ScrollTrigger.refresh();
  });
}

let mm: gsap.MatchMedia | null = null;

function animateStrokeDraw(el: SVGGeometryElement, triggerEl?: Element | null) {
  const len = el.getTotalLength();
  gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });

  const animConfig: gsap.TweenVars = {
    strokeDashoffset: 0,
    duration: 1.15,
    ease: 'power2.out',
    clearProps: 'strokeDasharray,strokeDashoffset',
  };

  if (triggerEl) {
    animConfig.scrollTrigger = {
      trigger: triggerEl,
      start: 'top 86%',
      once: true,
    };
  } else {
    animConfig.delay = 0.25;
  }

  gsap.to(el, animConfig);
}

export function initResponsiveGSAP() {
  if (typeof window === 'undefined') return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    gsap.set(
      'h1, h2, h3, p, .hero-fade, .hero-artifact, .ledger-row, .step-card, .division-silo, .programme-card',
      {
        opacity: 1,
        visibility: 'visible',
        y: 0,
        clearProps: 'all',
      }
    );
    return;
  }

  if (mm) {
    mm.revert();
  }
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

  mm = gsap.matchMedia();

  const setupChoreography = (opts: { yHero: number; ySection: number; duration: number }) => {
    const heroParts = document.querySelectorAll('.hero-fade');
    if (heroParts.length > 0) {
      gsap.fromTo(
        heroParts,
        { y: opts.yHero, opacity: 0 },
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

    const artifacts = document.querySelectorAll('.hero-artifact');
    if (artifacts.length > 0) {
      gsap.fromTo(
        artifacts,
        { y: opts.ySection, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: opts.duration + 0.1,
          stagger: 0.08,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        }
      );
    }

    document.querySelectorAll('.hero-draw-line').forEach((node) => {
      if (node instanceof SVGGeometryElement) {
        animateStrokeDraw(node, null);
      }
    });

    const animateSection = (selector: string, targetSelector: string) => {
      const section = document.querySelector(selector);
      if (!section) return;

      const items = section.querySelectorAll(targetSelector);
      if (items.length === 0) return;

      gsap.fromTo(
        items,
        { y: opts.ySection, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: opts.duration,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            once: true,
          },
        }
      );
    };

    animateSection('#reality', 'h2, .ledger-row');
    animateSection('#method', 'h2, .step-card');
    animateSection('#deliverables', 'h2, .harness-mint-card, .harness-card');
    animateSection('#capabilities', 'h2, .division-silo');
    animateSection('#programmes', 'h2, .programme-card');
    animateSection('#sectors', 'h2, article');
    animateSection('#about', 'h2, .harness-card, .commitment-row');
    animateSection('#contact', 'h2, .harness-card');

    document.querySelectorAll('.hand-circle-path').forEach((node) => {
      if (node instanceof SVGGeometryElement) {
        animateStrokeDraw(node, node.closest('#deliverables') || node);
      }
    });
  };

  mm.add('(min-width: 768px)', () => {
    setupChoreography({ yHero: 20, ySection: 18, duration: 0.62 });
  });

  mm.add('(max-width: 767px)', () => {
    setupChoreography({ yHero: 14, ySection: 12, duration: 0.5 });
  });
}
