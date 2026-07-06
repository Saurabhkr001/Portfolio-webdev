(() => {
  /* ── Initialize Lenis Smooth Scroll Manager ── */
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

  /* ── Hamburger Menu Toggle ── */
  const ham = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  if(ham && navLinks) {
    ham.addEventListener('click', () => navLinks.classList.toggle('open'));
    document.querySelectorAll('#nav-links a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  /* ── Dynamic Nav Glassmorphic Border Scroll Logic ── */
  const navbar = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (!navbar) return;
    if (window.scrollY > 20) {
      navbar.style.borderBottom = '1px solid rgba(255, 107, 53, 0.15)';
      navbar.style.background = 'rgba(4, 6, 12, 0.75)';
      navbar.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.6)';
    } else {
      navbar.style.borderBottom = '1px solid var(--border)';
      navbar.style.background = 'rgba(4, 6, 12, 0.85)';
      navbar.style.boxShadow = 'none';
    }
  }, { passive: true });

  /* ── Interactive Subtle Layer Parallax Tracker ── */
  const applyHeroParallaxEffect = () => {
    const heroSection = document.getElementById('hero');
    const backgroundText = document.querySelector('.hero-bg-text');
    const portraitLayer = document.querySelector('.hero-center-portrait');

    if (!heroSection || !backgroundText || !portraitLayer) return;

    heroSection.addEventListener('mousemove', (event) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      const normalizedX = (event.clientX / width) - 0.5;
      const normalizedY = (event.clientY / height) - 0.5;

      backgroundText.style.transform = `translate(calc(-50% + ${normalizedX * -25}px), calc(-50% + ${normalizedY * -25}px))`;
      portraitLayer.style.transform = `translate(${normalizedX * 15}px, ${normalizedY * 15}px)`;
    });
  };
  document.addEventListener('DOMContentLoaded', applyHeroParallaxEffect);

  /* ── Inertia-based Fluid Portrait & Bento Tilt Physics ── */
  const initializeCardTiltEffect = () => {
    // Select both the bento boxes and the portrait wrapper for 3D tilt
    const cards = document.querySelectorAll('.project-card, .bento-card, .portrait-interaction-wrapper');
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; 
        const y = e.clientY - rect.top;
        
        const midX = rect.width / 2;
        const midY = rect.height / 2;
        
        const tiltX = ((y - midY) / midY) * 8; 
        const tiltY = ((midX - x) / midX) * 8; 
        
        card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
      });
      
      card.style.transition = 'transform 0.1s ease-out, border-color 0.4s ease';
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        card.style.transition = 'transform 0.5s cubic-bezier(0.2, 1, 0.2, 1), border-color 0.4s ease';
      });
    });
  };
  document.addEventListener('DOMContentLoaded', initializeCardTiltEffect);

  /* ── Scroll Reveal Intersection Observer ── */
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { 
      if (e.isIntersecting) { 
        e.target.classList.add('visible'); 
        obs.unobserve(e.target); 
      } 
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

  /* ── Project Sorting Filters ── */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      
      document.querySelectorAll('.project-card').forEach(card => {
        const show = filter === 'all' || card.dataset.cat === filter;
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        card.style.opacity = show ? '1' : '0.15';
        card.style.transform = show ? '' : 'scale(0.96) translateY(0px)';
        card.style.pointerEvents = show ? '' : 'none';
      });
    });
  });

  /* ── Contact Submission Lifecycle Mock ── */
  const form = document.getElementById('contact-form');
  const msg = document.getElementById('form-msg');
  if(form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing…';
      btn.disabled = true;

      setTimeout(() => {
        if(msg) {
          msg.textContent = '✓ Dynamic request delivered securely.';
          msg.className = 'success';
        }
        form.reset();
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Dispatch Message';
        btn.disabled = false;
        setTimeout(() => { if(msg) msg.textContent = ''; }, 5000);
      }, 1000);
    });
  }
})();