(() => {
  'use strict';

  window.scrollTo(0, 0);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarsePointer = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  gsap.registerPlugin(ScrollTrigger);

  /* ---------------- custom cursor ---------------- */
  if (!isCoarsePointer && !prefersReducedMotion) {
    const cursor = document.querySelector('.cursor-dot');
    gsap.set(cursor, { xPercent: -50, yPercent: -50 });

    const moveX = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3.out' });
    const moveY = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3.out' });

    window.addEventListener('mousemove', (e) => {
      cursor.classList.add('is-visible');
      moveX(e.clientX);
      moveY(e.clientY);
    }, { passive: true });

    document.querySelectorAll('input, button, a').forEach((el) => {
      el.addEventListener('mouseenter', () => cursor.classList.add('is-active'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-active'));
    });
  }

  /* ---------------- hero pin + scale ---------------- */
  if (!prefersReducedMotion) {
    gsap.timeline({
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: '+=100%',
        scrub: 1.3,
        pin: true,
        pinSpacing: true,
      },
    })
      .to('.hero-word', { scale: 1.2, letterSpacing: '0.02em', ease: 'none', duration: 1 }, 0)
      .to('.hero-word', { opacity: 0, ease: 'none', duration: 0.6 }, 0)
      .to('.hero-glow', { scale: 1.7, opacity: 0, ease: 'none', duration: 0.75 }, 0)
      .to('.scroll-cue', { opacity: 0, y: 16, ease: 'none', duration: 0.3 }, 0);
  } else {
    gsap.set('.hero-word', { opacity: 1 });
  }

  /* ---------------- tagline reveal ---------------- */
  const lines = gsap.utils.toArray('.tagline .line');
  gsap.set(lines, { yPercent: 110 });

  gsap.to(lines, {
    yPercent: 0,
    ease: 'none',
    stagger: 0.55,
    scrollTrigger: {
      trigger: '.tagline',
      start: 'top bottom',
      end: 'center center',
      scrub: 1,
    },
  });

  /* ---------------- signup reveal ---------------- */
  gsap.to('.signup-inner .reveal-up', {
    opacity: 1,
    y: 0,
    duration: 1.3,
    ease: 'power2.out',
    stagger: 0.18,
    scrollTrigger: {
      trigger: '#signup',
      start: 'top 70%',
    },
  });

  /* ---------------- form handling ---------------- */
  const form = document.getElementById('signupForm');
  const input = document.getElementById('emailInput');
  const submitBtn = document.getElementById('submitBtn');
  const successMessage = document.getElementById('successMessage');
  const btnLabel = submitBtn.querySelector('.btn-label');

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const value = input.value.trim();
    if (!EMAIL_RE.test(value)) {
      form.classList.remove('shake');
      // eslint-disable-next-line no-unused-expressions
      form.offsetWidth; // restart animation
      form.classList.add('shake');
      input.focus();
      return;
    }

    form.classList.add('is-loading');
    btnLabel.textContent = 'adding you...';
    input.disabled = true;

    setTimeout(() => {
      gsap.to(form, {
        opacity: 0,
        y: -12,
        duration: 0.4,
        ease: 'power2.in',
        onComplete: () => {
          form.hidden = true;
          successMessage.hidden = false;
          gsap.fromTo(
            successMessage,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
          );
        },
      });
    }, 900);
  });

  window.addEventListener('load', () => {
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  });
})();
