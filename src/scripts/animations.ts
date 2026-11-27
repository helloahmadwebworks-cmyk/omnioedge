import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Responsive GSAP Choreography using gsap.matchMedia() + 100% Native Scroll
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

export function initResponsiveGSAP() {
  if (typeof window === 'undefined') return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    gsap.set(
      'h1, h2, h3, p, .hero-fade, .curtain-reveal, .parallax-img, .ledger-row, .step-card, .capability-item',
      {
        opacity: 1,
        visibility: 'visible',
        y: 0,
        clipPath: 'none',
        scale: 1,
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

  // Helper to configure responsive section choreography cleanly
  const setupChoreography = (opts: {
    yDistance: number;
    duration: number;
    parallaxShift: number;
    enableMagnetic: boolean;
  }) => {
    // 1. Hero Staggered Entrance (immediate, never gated on scroll)
    const heroFades = document.querySelectorAll('.hero-fade');
    if (heroFades.length > 0) {
      gsap.fromTo(
        heroFades,
        { y: opts.yDistance, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: opts.duration,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'all',
        }
      );
    }

    // 2. Non-Blocking Image Curtain Reveals
    const curtainReveals = document.querySelectorAll('.curtain-reveal');
    curtainReveals.forEach((el) => {
      gsap.from(el, {
        clipPath: 'inset(10% 0% 0% 0%)',
        duration: opts.duration + 0.15,
        ease: 'power3.out',
        clearProps: 'clipPath',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
      });
    });

    // 3. Lightweight Image Parallax
    const parallaxImages = document.querySelectorAll('.parallax-img');
    parallaxImages.forEach((img) => {
      const container = img.closest('.parallax-wrap') || img.parentElement;
      if (container) {
        gsap.fromTo(
          img,
          { yPercent: -opts.parallaxShift },
          {
            yPercent: opts.parallaxShift,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    });

    // 4. Section Headline & Content Staggers (once: true, guaranteed visibility)
    const animateSection = (selector: string, targetSelector: string) => {
      const section = document.querySelector(selector);
      if (!section) return;

      const items = section.querySelectorAll(targetSelector);
      if (items.length === 0) return;

      gsap.fromTo(
        items,
        { y: opts.yDistance, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: opts.duration,
          stagger: 0.07,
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

    animateSection('#reality', '.ledger-row, h2, p');
    animateSection('#method', '.step-card, h2, p');
    animateSection('#capabilities', '.capability-item, h2, p');
    animateSection('#programmes', 'h2, a');
    animateSection('#sectors', 'article, h2, p');
    animateSection('#about', 'blockquote, h2, p, .py-5');

    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      const banner = contactSection.querySelector('.rounded-3xl');
      if (banner) {
        gsap.fromTo(
          banner,
          { y: opts.yDistance, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: opts.duration,
            ease: 'power3.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: contactSection,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    }

    // 5. Desktop-Only Magnetic CTA Hover
    if (opts.enableMagnetic) {
      const magneticBtns = document.querySelectorAll('.magnetic-btn');
      magneticBtns.forEach((btn) => {
        const button = btn as HTMLElement;
        const xTo = gsap.quickTo(button, 'x', { duration: 0.25, ease: 'power2.out' });
        const yTo = gsap.quickTo(button, 'y', { duration: 0.25, ease: 'power2.out' });

        button.addEventListener('mousemove', (e: MouseEvent) => {
          const rect = button.getBoundingClientRect();
          const relX = e.clientX - (rect.left + rect.width / 2);
          const relY = e.clientY - (rect.top + rect.height / 2);
          xTo(relX * 0.18);
          yTo(relY * 0.18);
        });

        button.addEventListener('mouseleave', () => {
          xTo(0);
          yTo(0);
        });
      });
    }
  };

  // Tailored Mobile Choreography (max-width: 767px) — crisp, fast, 60fps
  mm.add('(max-width: 767px)', () => {
    setupChoreography({
      yDistance: 16,
      duration: 0.55,
      parallaxShift: 4,
      enableMagnetic: false,
    });
  });

  // Desktop & Tablet Choreography (min-width: 768px)
  mm.add('(min-width: 768px)', () => {
    setupChoreography({
      yDistance: 26,
      duration: 0.75,
      parallaxShift: 6,
      enableMagnetic: true,
    });
  });

  ScrollTrigger.refresh();
}
