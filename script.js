/* ═══════════════════════════════════════════════════════
   NISHANT RAJORA | AI ENGINEERING PORTFOLIO — script.js
   Design Theme: Bajgart Office — Editorial Gallery Wall
   ═══════════════════════════════════════════════════════ */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── NAVBAR SCROLL STATE & READING PROGRESS LINE ── */
(function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  function updateNavbar() {
    nav.classList.toggle('scrolled', window.scrollY > 20);
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
    nav.style.setProperty('--scroll-progress', `${progress}%`);
  }

  updateNavbar();
  window.addEventListener('scroll', updateNavbar, { passive: true });
})();

/* ── MOBILE HAMBURGER MENU ── */
function closeMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const btn = document.getElementById('hamburger');
  if (menu) menu.classList.remove('open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}
window.closeMobileMenu = closeMobileMenu;

(function initHamburger() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
})();

/* ── SCROLL REVEAL ── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  document.querySelectorAll('.projects-grid .project-card').forEach((card, index) => {
    card.style.setProperty('--reveal-delay', `${Math.min(index * 60, 360)}ms`);
  });

  if (prefersReducedMotion) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
  requestAnimationFrame(() => {
    els.forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add('visible');
        observer.unobserve(el);
      }
    });
  });
})();

/* ── STATS COUNT-UP ANIMATION ── */
(function initCountUp() {
  const nums = document.querySelectorAll('.stat-num span[data-target]');
  if (!nums.length) return;

  nums.forEach(el => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    if (prefersReducedMotion || isNaN(target)) {
      el.textContent = target;
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        let start = 0;
        const dur = 900;
        const step = 16;
        const inc = target / (dur / step);

        const timer = setInterval(() => {
          start += inc;
          if (start >= target) {
            el.textContent = target;
            clearInterval(timer);
          } else {
            el.textContent = Math.floor(start);
          }
        }, step);

        observer.unobserve(el);
      });
    }, { threshold: 0.5 });

    observer.observe(el);
  });
})();

/* ── ACTIVE NAV LINK TRACKING ── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');
  if (!sections.length || !links.length) return;

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href === '#' + current) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }, { passive: true });
})();

/* ── PROJECT CATEGORY FILTERS ── */
(function initProjectFilters() {
  const filterContainer = document.querySelector('.project-filters');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.projects-grid .project-card');
  if (!filterContainer || !filterBtns.length || !projectCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';

      // Update active state on filter buttons & aria attributes
      filterBtns.forEach(b => {
        const isActive = (b === btn);
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      // Filter project cards and apply subtle fade animation
      let visibleIndex = 0;
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const matches = (filter === 'all' || category === filter);

        if (matches) {
          card.classList.remove('is-hidden');
          card.classList.add('visible');

          // Reset and trigger smooth animation
          card.classList.remove('filter-animate');
          void card.offsetWidth; // Force DOM reflow
          card.style.animationDelay = `${Math.min(visibleIndex * 40, 240)}ms`;
          card.classList.add('filter-animate');

          visibleIndex++;
        } else {
          card.classList.add('is-hidden');
          card.classList.remove('filter-animate');
        }
      });
    });
  });
})();

/* ── FAQ ACCORDION INTERACTIVITY ── */
(function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // Close all other items for clean single-expanded editorial behavior
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          const otherBtn = otherItem.querySelector('.faq-question');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current
      item.classList.toggle('active', !isOpen);
      questionBtn.setAttribute('aria-expanded', String(!isOpen));
    });
  });
})();