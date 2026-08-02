(() => {
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  if (!isTouchDevice && typeof Lenis !== 'undefined') {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  const ham = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  if (ham && navLinks) {
    ham.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      document.body.classList.toggle('no-scroll');
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        document.body.classList.remove('no-scroll');
      });
    });
  }

  const navbar = document.querySelector('header');
  if (navbar) {
    let scrollTicking = false;
    const updateNavState = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
      scrollTicking = false;
    };
    window.addEventListener('scroll', () => {
      if (!scrollTicking) {
        requestAnimationFrame(updateNavState);
        scrollTicking = true;
      }
    }, { passive: true });
  }

  const initHeroBgTextFit = () => {
    const spans = document.querySelectorAll('.bg-text-fit');
    if (!spans.length) return;

    const fit = () => {
      const safeWidth = Math.min(window.innerWidth, document.documentElement.clientWidth) * 0.92;
      spans.forEach(span => {
        span.style.transform = 'scale(1)'; 
        const naturalWidth = span.scrollWidth;
        const scale = naturalWidth > safeWidth ? safeWidth / naturalWidth : 1;
        span.style.transform = `scale(${scale})`;
      });
    };

    let resizeTicking = false;
    window.addEventListener('resize', () => {
      if (!resizeTicking) {
        requestAnimationFrame(() => { fit(); resizeTicking = false; });
        resizeTicking = true;
      }
    }, { passive: true });

    fit();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fit);
    }
  };

  const initHeroParallax = () => {
    const heroSection = document.getElementById('hero');
    const backgroundTexts = document.querySelectorAll('.hero-bg-text');
    const portraitLayer = document.querySelector('.hero-center-portrait');
    if (!heroSection || backgroundTexts.length === 0 || !portraitLayer) return;

    let pending = false;
    let lastX = 0.5;
    let lastY = 0.5;

    const apply = () => {
      const nx = lastX - 0.5;
      const ny = lastY - 0.5;
      backgroundTexts.forEach(bgText => {
        bgText.style.transform = `translate(calc(-50% + ${nx * -25}px), calc(-50% + ${ny * -25}px))`;
      });
      portraitLayer.style.transform = `translate(${nx * 15}px, ${ny * 15}px)`;
      pending = false;
    };

    heroSection.addEventListener('mousemove', (event) => {
      lastX = event.clientX / window.innerWidth;
      lastY = event.clientY / window.innerHeight;
      if (!pending) {
        pending = true;
        requestAnimationFrame(apply);
      }
    }, { passive: true });
  };

  const initCardTilt = () => {
    const cards = document.querySelectorAll('.project-card, .bento-card, .portrait-interaction-wrapper');

    cards.forEach(card => {
      let rect = null;
      let pending = false;
      let lastEvent = null;

      card.style.transition = 'transform 0.1s ease-out, border-color 0.4s ease';

      const apply = () => {
        if (!rect || !lastEvent) { pending = false; return; }
        const x = lastEvent.clientX - rect.left;
        const y = lastEvent.clientY - rect.top;
        const midX = rect.width / 2;
        const midY = rect.height / 2;
        const tiltX = ((y - midY) / midY) * 8;
        const tiltY = ((midX - x) / midX) * 8;
        card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
        pending = false;
      };

      card.addEventListener('mouseenter', () => {
        rect = card.getBoundingClientRect();
        card.style.willChange = 'transform';
      });

      card.addEventListener('mousemove', (e) => {
        lastEvent = e;
        if (!pending) {
          pending = true;
          requestAnimationFrame(apply);
        }
      }, { passive: true });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        card.style.transition = 'transform 0.5s cubic-bezier(0.2, 1, 0.2, 1), border-color 0.4s ease';
        card.style.willChange = 'auto';
        rect = null;
      });
    });
  };

  const initScrollReveal = () => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  };

  const initFilters = () => {
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;

        document.querySelectorAll('.project-card').forEach(card => {
          const show = filter === 'all' || card.dataset.cat === filter;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  };

  const initContactForm = () => {
    const form = document.getElementById('contact-form');
    const msg = document.getElementById('form-msg');
    if (!form) return;

    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing…';
      btn.disabled = true;

      setTimeout(() => {
        if (msg) {
          msg.textContent = '✓ Dynamic request delivered securely.';
          msg.className = 'success';
        }
        form.reset();
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Dispatch Message';
        btn.disabled = false;
        setTimeout(() => { if (msg) msg.textContent = ''; }, 5000);
      }, 1000);
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    initHeroBgTextFit();
    initHeroParallax();
    initCardTilt();
    initScrollReveal();
    initFilters();
    initContactForm();
  });
})();
