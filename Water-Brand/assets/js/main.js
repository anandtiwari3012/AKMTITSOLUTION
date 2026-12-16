/**
 * AQUAÉ - Main JS
 * Handles: header, mobile nav, search overlay, back-to-top, newsletter forms,
 * toast, cart/wishlist counts, shared utilities.
 */
(function () {
  'use strict';

  // ---------- Utilities ----------
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));
  const storage = {
    get(key, fallback) {
      try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; }
      catch { return fallback; }
    },
    set(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
  };

  window.Aquae = window.Aquae || {};
  window.Aquae.$ = $;
  window.Aquae.$$ = $$;
  window.Aquae.storage = storage;

  // ---------- Toast ----------
  function showToast(message, icon = 'fa-circle-check') {
    let container = $('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
    container.appendChild(t);
    setTimeout(() => t.remove(), 3000);
  }
  window.Aquae.showToast = showToast;

  // ---------- Cart / Wishlist counts ----------
  function getCart() { return storage.get('aquae_cart', []); }
  function getWishlist() { return storage.get('aquae_wishlist', []); }
  function cartCount() { return getCart().reduce((sum, i) => sum + (Number(i.qty) || 1), 0); }

  function updateBadges() {
    const c = cartCount();
    const w = getWishlist().length;
    $$('.js-cart-count').forEach(el => { el.textContent = c; el.setAttribute('data-count', c); });
    $$('.js-wishlist-count').forEach(el => { el.textContent = w; el.setAttribute('data-count', w); });
  }
  window.Aquae.getCart = getCart;
  window.Aquae.getWishlist = getWishlist;
  window.Aquae.cartCount = cartCount;
  window.Aquae.updateBadges = updateBadges;

  // ---------- Sticky header ----------
  const header = $('.site-header');
  function handleScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 10);
    const btt = $('.back-to-top');
    if (btt) btt.classList.toggle('visible', window.scrollY > 600);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ---------- Mobile nav ----------
  const toggle = $('.mobile-toggle');
  const mobileNav = $('.mobile-nav');
  const mobileOverlay = $('.mobile-nav-overlay');
  const mobileClose = $('.mobile-nav-close');

  function openMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.add('open');
    mobileOverlay && mobileOverlay.classList.add('open');
    toggle && toggle.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.remove('open');
    mobileOverlay && mobileOverlay.classList.remove('open');
    toggle && toggle.classList.remove('active');
    document.body.style.overflow = '';
  }
  toggle && toggle.addEventListener('click', () => mobileNav.classList.contains('open') ? closeMobileNav() : openMobileNav());
  mobileClose && mobileClose.addEventListener('click', closeMobileNav);
  mobileOverlay && mobileOverlay.addEventListener('click', closeMobileNav);
  $$('.mobile-nav-list a').forEach(a => a.addEventListener('click', closeMobileNav));

  // Mobile dropdowns
  $$('.mobile-dropdown-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const submenu = btn.parentElement.querySelector('.mobile-submenu');
      const icon = btn.querySelector('i');
      if (submenu) {
        const open = submenu.classList.toggle('open');
        if (icon) icon.style.transform = open ? 'rotate(180deg)' : '';
      }
    });
  });

  // Close mobile nav on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeMobileNav(); closeSearch(); }
  });

  // ---------- Search overlay ----------
  const searchOverlay = $('.search-overlay');
  const searchTriggers = $$('.js-search-trigger');
  const searchClose = $('.search-overlay-close');
  const searchInput = $('.search-overlay input[type="search"], .search-overlay input[type="text"]');

  function openSearch(e) {
    if (e) e.preventDefault();
    if (!searchOverlay) { window.location.href = 'search.html'; return; }
    searchOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput && searchInput.focus(), 100);
  }
  function closeSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  searchTriggers.forEach(btn => btn.addEventListener('click', openSearch));
  searchClose && searchClose.addEventListener('click', closeSearch);
  searchOverlay && searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) closeSearch();
  });

  // Search form submit
  const searchForm = $('.search-form-lg');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = (searchInput && searchInput.value || '').trim();
      if (q) window.location.href = 'search.html?q=' + encodeURIComponent(q);
    });
  }

  // ---------- Back to top ----------
  const backToTop = $('.back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ---------- Smooth anchor scrolling ----------
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      const offset = (header ? header.offsetHeight : 0) + 20;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });

  // ---------- Newsletter forms ----------
  function handleNewsletterForm(form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const email = input ? input.value.trim() : '';
      const err = form.parentElement.querySelector('.form-error');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (input) input.classList.add('error');
        if (err) { err.textContent = 'Please enter a valid email address.'; err.classList.add('show'); }
        return;
      }
      if (input) { input.classList.remove('error'); input.value = ''; }
      if (err) err.classList.remove('show');
      showToast('Thank you for subscribing to AQUAÉ.');
      form.innerHTML = '<p style="color:var(--ocean); font-weight:600; padding:10px 0;"><i class="fa-solid fa-circle-check" style="color:var(--aqua); margin-right:8px;"></i>You’re on the list. Welcome to AQUAÉ.</p>';
    });
  }
  $$('.js-newsletter-form').forEach(handleNewsletterForm);

  // ---------- Header cart/wishlist icon links (badge sync) ----------
  updateBadges();

  // ---------- Active nav link ----------
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  $$('.nav-list a, .mobile-nav-list a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage) a.classList.add('active');
  });

  // ---------- Generic reveal on scroll ----------
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(el => io.observe(el));
  } else {
    revealItems.forEach(el => el.classList.add('revealed'));
  }

  // ---------- Footer year ----------
  const yearEl = $('.js-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
