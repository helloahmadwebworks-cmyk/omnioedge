import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// High-Craft Subtle Kinetic Choreography (Steep Discipline: Zero Bounce, Zero 3D Tilt)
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
    animConfig.delay = 0.28;
  }

  gsap.to(el, animConfig);
}

export function initResponsiveGSAP() {
  if (typeof window === 'undefined') return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    gsap.set(
      'h1, h2, h3, p, .hero-fade, .hero-artifact, .ledger-row, .step-card, .capability-item',
      {
        opacity: 1,
        visibility: 'visible',
        y: 0,
        clipPath: 'none',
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
    // 1. On Load: Editorial Headline Mask-Reveal & Floating Artifact Entrance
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
          stagger: 0.09,
          delay: 0.14,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        }
      );
    }

    // Fine-drawn Hero performance & topographic line stroke
    document.querySelectorAll('.hero-draw-line').forEach((node) => {
      if (node instanceof SVGGeometryElement) {
        animateStrokeDraw(node, null);
      }
    });

    // 2. Scroll-Triggered Reveals (gentle vertical shift, once: true)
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

    animateSection('#reality', 'h2, p, .ledger-row');
    animateSection('#method', 'h2, p, .step-card');
    animateSection('#deliverables', 'h2, .steep-peach-card, .steep-artifact');
    animateSection('#capabilities', 'h2, .division-silo');
    animateSection('#programmes', 'h2, .programme-card');
    animateSection('#sectors', 'h2, article');
    animateSection('#about', 'h2, blockquote, .commitment-row');
    animateSection('#contact', 'h2, .steep-card');

    // Hand-Drawn Sienna Stroke on Trace Report AED 480,000 Outcome
    document.querySelectorAll('.hand-circle-path').forEach((node) => {
      if (node instanceof SVGGeometryElement) {
        animateStrokeDraw(node, node.closest('#deliverables') || node);
      }
    });
  };

  mm.add('(min-width: 768px)', () => {
    setupChoreography({ yHero: 24, ySection: 20, duration: 0.65 });
  });

  mm.add('(max-width: 767px)', () => {
    setupChoreography({ yHero: 16, ySection: 12, duration: 0.52 });
  });
}
