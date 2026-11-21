import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// 1. Register ScrollTrigger plugin (once per application)
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  // Initialize animations once DOM is ready
  document.addEventListener('DOMContentLoaded', () => {
    initGSAPAnimations();
  });

  // Re-run if Astro page transitions or dynamic layout changes happen
  document.addEventListener('astro:page-load', () => {
    initGSAPAnimations();
    ScrollTrigger.refresh();
  });
}

export function initGSAPAnimations() {
  if (typeof window === 'undefined') return;

  // Kill existing ScrollTriggers to prevent duplicate triggers on route changes
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

  // =========================================================================
  // 1. HERO ENTRANCE TIMELINE
  // =========================================================================
  const heroBadge = document.querySelector('.hero-badge');
  const heroTitle = document.querySelector('.hero-title');
  const heroSubtitle = document.querySelector('.hero-subtitle');
  const heroCtas = document.querySelector('.hero-ctas');
  const heroMeta = document.querySelector('.hero-meta');
  const heroVisual = document.querySelector('.hero-visual');
  const floatBadges = document.querySelectorAll('.hero-float-badge');

  if (heroTitle) {
    const heroTl = gsap.timeline({
      defaults: { duration: 0.7, ease: 'power2.out' }
    });

    if (heroBadge) {
      heroTl.fromTo(heroBadge, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1 });
    }

    heroTl.fromTo(
      heroTitle,
      { y: 35, autoAlpha: 0 },
      { y: 0, autoAlpha: 1 },
      '-=0.4'
    );

    if (heroSubtitle) {
      heroTl.fromTo(
        heroSubtitle,
        { y: 25, autoAlpha: 0 },
        { y: 0, autoAlpha: 1 },
        '-=0.4'
      );
    }

    if (heroCtas) {
      heroTl.fromTo(
        heroCtas,
        { y: 20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1 },
        '-=0.4'
      );
    }

    if (heroMeta) {
      heroTl.fromTo(
        heroMeta.children,
        { y: 15, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, stagger: 0.08 },
        '-=0.3'
      );
    }

    if (heroVisual) {
      heroTl.fromTo(
        heroVisual,
        { scale: 0.94, autoAlpha: 0, y: 30 },
        { scale: 1, autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out' },
        '-=0.6'
      );
    }

    // Continuous floating oscillation for hero badges
    if (floatBadges.length > 0) {
      gsap.to(floatBadges, {
        y: -8,
        duration: 2.4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: 0.35,
      });
    }
  }

  // =========================================================================
  // 2. EDITORIAL SPLIT SECTION (Triggered on Scroll)
  // =========================================================================
  const thesisSection = document.querySelector('#thesis');
  if (thesisSection) {
    const thesisCards = thesisSection.querySelectorAll('.grid > div');
    if (thesisCards.length > 0) {
      gsap.fromTo(
        thesisCards,
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: thesisSection,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }
  }

  // =========================================================================
  // 3. SIX CORE PRACTICES (Staggered ScrollTrigger Grid)
  // =========================================================================
  const servicesSection = document.querySelector('#services');
  if (servicesSection) {
    const practiceCards = servicesSection.querySelectorAll('.practice-card');
    if (practiceCards.length > 0) {
      gsap.fromTo(
        practiceCards,
        { y: 45, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: servicesSection,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }
  }

  // =========================================================================
  // 4. CLIENT JOURNEY (6-Stage Process Sequence)
  // =========================================================================
  const processSection = document.querySelector('#process');
  if (processSection) {
    const stageCards = processSection.querySelectorAll('.grid > div');
    if (stageCards.length > 0) {
      gsap.fromTo(
        stageCards,
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: processSection,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }
  }

  // =========================================================================
  // 5. WHY OMNIOEDGE DIFFERENTIATORS
  // =========================================================================
  const whySection = document.querySelector('#why-us');
  if (whySection) {
    const diffCards = whySection.querySelectorAll('.grid > div');
    if (diffCards.length > 0) {
      gsap.fromTo(
        diffCards,
        { y: 35, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: whySection,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }
  }

  // =========================================================================
  // 6. 18 INDUSTRY BLUEPRINTS
  // =========================================================================
  const industriesSection = document.querySelector('#industries');
  if (industriesSection) {
    const industryCards = industriesSection.querySelectorAll('.grid > div');
    if (industryCards.length > 0) {
      gsap.fromTo(
        industryCards,
        { y: 30, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: industriesSection,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }
  }

  // =========================================================================
  // 7. CASE ARCHIVES SHOWCASE
  // =========================================================================
  const workSection = document.querySelector('#work');
  if (workSection) {
    const workCards = workSection.querySelectorAll('.work-card');
    if (workCards.length > 0) {
      gsap.fromTo(
        workCards,
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: workSection,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }
  }

  // Refresh ScrollTrigger to recalculate layout dimensions accurately
  ScrollTrigger.refresh();
}
