// ============================================================
// Trip Tales — script.js (shared across all pages)
// ============================================================

(function () {
  // --- Dark / Light mode -------------------------------------------------
  const root = document.documentElement;
  const stored = window.__tripTalesTheme || 'light';
  root.setAttribute('data-theme', stored);

  function applyToggleIcon(btn) {
    if (!btn) return;
    btn.textContent = root.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
  }

  document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.querySelector('.theme-toggle');
    applyToggleIcon(toggleBtn);
    toggleBtn && toggleBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      window.__tripTalesTheme = next;
      applyToggleIcon(toggleBtn);
    });

    // --- Mobile nav --------------------------------------------------
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    hamburger && hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks && navLinks.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      })
    );

    // --- Highlight active nav link ------------------------------------
    const here = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(a => {
      if (a.getAttribute('href') === here) a.classList.add('active');
    });

    // --- Navbar scroll state -------------------------------------------
    const navbar = document.querySelector('.navbar');
    function onScroll() {
      if (!navbar) return;
      navbar.classList.toggle('scrolled', window.scrollY > 30);

      const btt = document.querySelector('.back-to-top');
      if (btt) btt.classList.toggle('show', window.scrollY > 500);
    }
    window.addEventListener('scroll', onScroll);
    onScroll();

    // --- Back to top -----------------------------------------------------
    const btt = document.querySelector('.back-to-top');
    btt && btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // --- Scroll reveal animations ----------------------------------------
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealEls.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      revealEls.forEach(el => io.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add('in'));
    }

    // --- Footer year -------------------------------------------------------
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });

  // --- Toast helper (used by multiple pages) --------------------------------
  window.showToast = function (message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  };
})();
