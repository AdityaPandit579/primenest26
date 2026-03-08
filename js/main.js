/* =============================================
   PrimeNest Real Estate – Main JavaScript
   ============================================= */

// ─── Navbar Scroll Effect ─────────────────────
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }
});

// ─── Hamburger Menu ───────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
  document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
});

// Close mobile nav on link click
document.querySelectorAll('.mobile-nav a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger?.classList.remove('open');
    mobileNav?.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ─── Active Nav Link ──────────────────────────
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ─── Hero Ken Burns Effect ────────────────────
const hero = document.querySelector('.hero');
if (hero) {
  setTimeout(() => hero.classList.add('loaded'), 100);
}

// ─── Scroll Fade-In Animation ─────────────────
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
fadeEls.forEach(el => observer.observe(el));

// ─── Animated Counters ────────────────────────
function animateCount(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current) + suffix;
  }, 16);
}
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

// ─── Property Gallery (Detail Page) ──────────
const thumbs = document.querySelectorAll('.gallery-thumb');
const mainImg = document.querySelector('.gallery-main img');
thumbs.forEach(thumb => {
  thumb.addEventListener('click', () => {
    thumbs.forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
    if (mainImg) mainImg.src = thumb.querySelector('img').src;
  });
});
if (thumbs.length) thumbs[0].classList.add('active');

// ─── Smooth Scroll ────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── Form Validation ─────────────────────────
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', (e) => {
    // Allow Netlify to handle submission
    // Basic visual feedback only
    const btn = form.querySelector('button[type="submit"]');
    if (btn) {
      btn.textContent = 'Sending…';
      btn.disabled = true;
    }
  });
});

// ─── Property Filter (Properties Page) ───────
const filterForm = document.getElementById('filterForm');
if (filterForm) {
  filterForm.addEventListener('change', filterProperties);
  filterForm.addEventListener('submit', (e) => { e.preventDefault(); filterProperties(); });
}

function filterProperties() {
  const type  = document.getElementById('filterType')?.value.toLowerCase() || '';
  const loc   = document.getElementById('filterLocation')?.value.toLowerCase() || '';
  const price = document.getElementById('filterPrice')?.value || '';

  document.querySelectorAll('.property-card').forEach(card => {
    const cardType  = card.dataset.type?.toLowerCase() || '';
    const cardLoc   = card.dataset.location?.toLowerCase() || '';
    const cardPrice = parseInt(card.dataset.price || '0', 10);

    let show = true;
    if (type && !cardType.includes(type)) show = false;
    if (loc  && !cardLoc.includes(loc))  show = false;
    if (price) {
      const [min, max] = price.split('-').map(Number);
      if (max && cardPrice > max) show = false;
      if (cardPrice < min)        show = false;
    }
    card.closest('.property-card-wrap')?.style.setProperty('display', show ? '' : 'none');
  });
}

// ─── Back to Top Button ───────────────────────
const bttBtn = document.getElementById('backToTop');
if (bttBtn) {
  window.addEventListener('scroll', () => {
    bttBtn.style.opacity = window.scrollY > 400 ? '1' : '0';
    bttBtn.style.pointerEvents = window.scrollY > 400 ? 'all' : 'none';
  });
  bttBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
