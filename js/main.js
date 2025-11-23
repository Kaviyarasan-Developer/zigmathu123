// main.js — creative interactions: nav toggle, reveal on load/scroll, click animations
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('navMenu');
  const revealNodes = document.querySelectorAll('[data-anim]');
  const scrollBtn = document.querySelector('.scroll-down');

  // Hamburger (mobile)
  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('active');
      hamburger.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      // style for mobile display
      if (isOpen) {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
      } else {
        nav.style.display = '';
      }
    });
  }

  // Simple reveal on load + intersection observer for scroll reveals
  function reveal(el) { el.classList.add('reveal'); }
  revealNodes.forEach((n, i) => setTimeout(() => reveal(n), 220 + i*120));

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('reveal');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.18 });
    revealNodes.forEach(n => obs.observe(n));
  }

  // click animation for hero buttons => playful ripple + morph effect
  document.querySelectorAll('[data-anim]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const el = e.currentTarget;
      el.animate([
        { transform: 'translateY(0)', boxShadow: '0 12px 30px rgba(214,48,49,0.12)' },
        { transform: 'translateY(-6px)', boxShadow: '0 24px 50px rgba(214,48,49,0.16)' },
        { transform: 'translateY(0)', boxShadow: '0 12px 30px rgba(214,48,49,0.12)' }
      ], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
    });
  });

  // smooth scroll for scroll-down
  if (scrollBtn) {
    scrollBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector('#services');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // Highlight active nav item (basic)
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    const file = window.location.pathname.split('/').pop();
    if (file === href || (href !== 'index.html' && file.includes(href.replace('.html','')))) {
      link.classList.add('active');
    }
  });

  // small parallax for hero image on mousemove (desktop)
  const heroArt = document.querySelector('.hero-art');
  if (heroArt && window.innerWidth > 880) {
    heroArt.addEventListener('mousemove', (ev) => {
      const r = heroArt.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5;
      const y = (ev.clientY - r.top) / r.height - 0.5;
      const photo = heroArt.querySelector('.hero-photo');
      const card = heroArt.querySelector('.floating-card');
      const blob = heroArt.querySelector('.blob');
      if (photo) photo.style.transform = `translate(${x * 8}px, ${y * 8}px) scale(1.02)`;
      if (card) card.style.transform = `translate(${x * -12}px, ${y * -8}px) rotate(-3deg)`;
      if (blob) blob.style.transform = `translate(${x * -18}px, ${y * -14}px) rotate(8deg)`;
    });
    heroArt.addEventListener('mouseleave', () => {
      const photo = heroArt.querySelector('.hero-photo');
      const card = heroArt.querySelector('.floating-card');
      const blob = heroArt.querySelector('.blob');
      if (photo) photo.style.transform = '';
      if (card) card.style.transform = '';
      if (blob) blob.style.transform = '';
    });
  }

  // contact form demo (if present on contact page)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // friendly mini-modal
      alert('Thanks — your message has been received. We will contact you shortly.');
      contactForm.reset();
    });
  }
});
