/**
 * AQUAÉ - Page-specific JS: FAQ, contact form, blog filters, search, checkout validation
 */
(function () {
  'use strict';
  const A = window.Aquae || {};
  const $ = A.$ || ((s, c=document)=>c.querySelector(s));
  const $$ = A.$$ || ((s, c=document)=>Array.from(c.querySelectorAll(s)));
  const showToast = A.showToast || ((m)=>alert(m));

  // ---------- FAQ Accordion ----------
  function initFaq() {
    const items = $$('.accordion-item');
    if (!items.length) return;
    items.forEach(item => {
      const btn = item.querySelector('.accordion-trigger');
      const content = item.querySelector('.accordion-content');
      if (!btn || !content) return;
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        // close others in same group
        const group = item.closest('.faq-group') || item.parentElement;
        $$('.accordion-item', group).forEach(i => {
          i.classList.remove('open');
          const b = i.querySelector('.accordion-trigger');
          const c = i.querySelector('.accordion-content');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    // Category filter
    const catBtns = $$('.faq-cat-btn');
    const groups = $$('.faq-group[data-category]');
    catBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        catBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-cat');
        groups.forEach(g => {
          g.style.display = (cat === 'all' || g.getAttribute('data-category') === cat) ? '' : 'none';
        });
      });
    });

    // Search
    const search = $('#faq-search');
    if (search) {
      search.addEventListener('input', () => {
        const q = search.value.trim().toLowerCase();
        $$('.accordion-item').forEach(item => {
          const text = item.textContent.toLowerCase();
          item.style.display = !q || text.includes(q) ? '' : 'none';
        });
        groups.forEach(g => {
          const visible = $$('.accordion-item', g).some(i => i.style.display !== 'none');
          g.style.display = visible ? '' : 'none';
        });
      });
    }

    // Open from hash
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        const group = target.closest('.faq-group');
        if (group) {
          const cat = group.getAttribute('data-category');
          const btn = $(`.faq-cat-btn[data-cat="${cat}"]`);
          if (btn) btn.click();
        }
        target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    }
  }

  // ---------- Contact Form ----------
  function initContactForm() {
    const form = $('#contact-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      const get = (id) => form.querySelector('#' + id);
      const setErr = (id, msg) => {
        const el = form.querySelector(`[data-error-for="${id}"]`);
        const input = get(id);
        if (el) { el.textContent = msg; el.classList.toggle('show', !!msg); }
        if (input) input.classList.toggle('error', !!msg);
      };
      const name = get('name').value.trim();
      const email = get('email').value.trim();
      const phone = get('phone').value.trim();
      const subject = get('subject').value.trim();
      const message = get('message').value.trim();

      setErr('name', name.length < 2 ? 'Please enter your full name.' : '');
      if (name.length < 2) ok = false;
      setErr('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Please enter a valid email address.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ok = false;
      setErr('phone', phone && !/^[0-9+()\-\s]{7,20}$/.test(phone) ? 'Please enter a valid phone number.' : '');
      if (phone && !/^[0-9+()\-\s]{7,20}$/.test(phone)) ok = false;
      setErr('subject', subject.length < 2 ? 'Please select or enter a subject.' : '');
      if (subject.length < 2) ok = false;
      setErr('message', message.length < 10 ? 'Please enter a message (at least 10 characters).' : '');
      if (message.length < 10) ok = false;

      if (!ok) return;
      form.reset();
      const success = $('#contact-success');
      if (success) {
        success.style.display = 'block';
        success.scrollIntoView({behavior:'smooth', block:'center'});
      }
      showToast('Your message has been sent. We’ll be in touch soon.');
    });
  }

  // ---------- Blog filters / search ----------
  function initBlog() {
    const grid = $('#blog-grid');
    if (!grid) return;
    const cards = $$('.blog-card[data-category]', grid);
    const pills = $$('.js-blog-filter');
    const search = $('#blog-search-input');
    const count = $('#blog-count');

    function apply() {
      const active = ($('.js-blog-filter.active') || {}).getAttribute?.('data-filter') || 'all';
      const q = (search ? search.value : '').trim().toLowerCase();
      let visible = 0;
      cards.forEach(card => {
        const cat = card.getAttribute('data-category');
        const text = card.textContent.toLowerCase();
        const match = (active === 'all' || cat === active) && (!q || text.includes(q));
        card.style.display = match ? '' : 'none';
        if (match) visible++;
      });
      if (count) count.textContent = `${visible} article${visible === 1 ? '' : 's'}`;
      const empty = $('#blog-empty');
      if (empty) empty.style.display = visible ? 'none' : 'block';
    }

    pills.forEach(pill => pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      apply();
    }));
    if (search) search.addEventListener('input', apply);
    apply();
  }

  // ---------- Search page ----------
  function initSearchPage() {
    const input = $('#search-page-input');
    const form = $('#search-page-form');
    const results = $('#search-results');
    if (!form || !results) return;

    const data = [
      {type:'Product', title:'AQUAÉ Still Water 500ml', url:'single-product.html?id=still-500', desc:'Pure, naturally balanced still water with a smooth, clean finish.', image:'img/1797404256332.png'},
      {type:'Product', title:'AQUAÉ Still Water 1L', url:'single-product.html?id=still-1l', desc:'Our signature still water in a generous 1L format.', image:'img/1797404261428.png'},
      {type:'Product', title:'AQUAÉ Sparkling Water 500ml', url:'single-product.html?id=sparkling-500', desc:'Lively, refined bubbles with the same pure AQUAÉ taste.', image:'img/1797404246458.png'},
      {type:'Product', title:'AQUAÉ Sparkling Water 1L', url:'single-product.html?id=sparkling-1l', desc:'Fine bubbles in a generous format for the table.', image:'img/1797404252697.png'},
      {type:'Product', title:'AQUAÉ Reserve Glass 750ml', url:'single-product.html?id=glass-750', desc:'Signature mineral water in an elegant glass bottle.', image:'img/1797404249378.png'},
      {type:'Product', title:'AQUAÉ Natural Mineral 1L', url:'single-product.html?id=mineral-1l', desc:'Rich in natural minerals with a beautifully balanced taste.', image:'img/1797404258854.png'},
      {type:'Product', title:'AQUAÉ Sport Hydration 750ml', url:'single-product.html?id=sport-750', desc:'Clean, refreshing hydration for an active lifestyle.', image:'img/1797404264317.png'},
      {type:'Product', title:'AQUAÉ Signature Gift Set', url:'single-product.html?id=gift-set', desc:'A curated selection of AQUAÉ favorites, beautifully presented.', image:'img/1797404561694.png'},
      {type:'Article', title:'The Art of Staying Hydrated: Simple Habits for Better Living', url:'single-blog.html', desc:'Discover how small daily hydration habits can improve your energy and well-being.', image:'img/1797404517288.png'},
      {type:'Article', title:'Why Mineral Balance Matters in the Water You Drink', url:'single-blog.html', desc:'Learn how natural minerals shape taste, quality, and hydration.', image:'img/1797404475152.png'},
      {type:'Article', title:'Our Commitment to Sustainable Bottling and a Cleaner Future', url:'single-blog.html', desc:'How AQUAÉ is reducing impact while delivering premium hydration.', image:'img/1797404382043.png'},
      {type:'Page', title:'Our Story', url:'about.html', desc:'Learn about AQUAÉ’s source, mission, and commitment to purity.', image:'img/1797404430175.png'},
      {type:'Page', title:'Contact AQUAÉ', url:'contact.html', desc:'Get in touch with our team for support, orders, or inquiries.', image:'img/1797404242630.png'},
      {type:'Page', title:'Frequently Asked Questions', url:'faq.html', desc:'Answers about products, water quality, orders, delivery, and returns.', image:'img/1797404306607.png'}
    ];

    function render(q) {
      const query = (q || '').trim().toLowerCase();
      const meta = $('#search-meta');
      if (!query) {
        results.innerHTML = '<p style="color:var(--text-muted);">Enter a search term to find products, articles, and pages.</p>';
        if (meta) meta.textContent = '';
        return;
      }
      const matches = data.filter(item => (item.title + ' ' + item.desc + ' ' + item.type).toLowerCase().includes(query));
      if (meta) meta.textContent = `${matches.length} result${matches.length === 1 ? '' : 's'} for “${q}”`;
      if (!matches.length) {
        results.innerHTML = `<div class="empty-state" style="padding:50px 20px;"><div class="empty-state-icon"><i class="fa-solid fa-magnifying-glass"></i></div><h3>No results found</h3><p>Try a different search term, or browse our collection.</p><a class="btn btn-primary" href="products.html">Shop Products</a></div>`;
        return;
      }
      results.innerHTML = `<div class="search-results-list">` + matches.map(item => `
        <a class="search-result-item" href="${item.url}">
          <div class="search-result-img"><img src="${item.image}" alt="${item.title}"></div>
          <div class="search-result-body">
            <span class="search-result-type">${item.type}</span>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
          </div>
        </a>`).join('') + `</div>`;
    }

    const params = new URLSearchParams(window.location.search);
    const q = params.get('q') || '';
    if (input) input.value = q;
    render(q);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input ? input.value.trim() : '';
      const url = new URL(window.location.href);
      if (val) url.searchParams.set('q', val); else url.searchParams.delete('q');
      window.history.replaceState({}, '', url);
      render(val);
    });
  }

  // ---------- Checkout validation ----------
  function initCheckout() {
    const form = $('#checkout-form');
    if (!form) return;

    // Show/hide card details based on payment method
    const paymentRadios = $$('input[name="payment"]', form);
    const cardDetails = $('#card-details');
    function syncPayment() {
      const val = (paymentRadios.find(r=>r.checked)||{}).value;
      if (cardDetails) cardDetails.style.display = val === 'card' ? 'block' : 'none';
    }
    paymentRadios.forEach(r => r.addEventListener('change', syncPayment));
    syncPayment();

    // Ship to different address
    const shipDifferent = $('#ship-different');
    const shippingFields = $('#shipping-fields');
    function syncShipping() {
      if (shippingFields) shippingFields.style.display = shipDifferent && shipDifferent.checked ? 'block' : 'none';
    }
    if (shipDifferent) { shipDifferent.addEventListener('change', syncShipping); syncShipping(); }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      const err = (name, msg) => {
        const el = form.querySelector(`[data-error-for="${name}"]`);
        const input = form.querySelector(`[name="${name}"]`);
        if (el) { el.textContent = msg || ''; el.classList.toggle('show', !!msg); }
        if (input) input.classList.toggle('error', !!msg);
        if (msg) ok = false;
      };
      const val = (name) => (form.querySelector(`[name="${name}"]`)?.value || '').trim();

      err('firstName', val('firstName').length < 2 ? 'First name is required.' : '');
      err('lastName', val('lastName').length < 2 ? 'Last name is required.' : '');
      err('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('email')) ? '' : 'A valid email is required.');
      err('phone', /^[0-9+()\-\s]{7,20}$/.test(val('phone')) ? '' : 'A valid phone number is required.');
      err('address', val('address').length < 5 ? 'Address is required.' : '');
      err('city', val('city').length < 2 ? 'City is required.' : '');
      err('state', val('state').length < 2 ? 'State/region is required.' : '');
      err('zip', val('zip').length < 3 ? 'Postal code is required.' : '');
      err('country', val('country') ? '' : 'Please select a country.');

      const payment = (paymentRadios.find(r=>r.checked)||{}).value;
      if (payment === 'card') {
        err('cardName', val('cardName').length < 2 ? 'Name on card is required.' : '');
        const cn = val('cardNumber').replace(/\s+/g,'');
        err('cardNumber', /^\d{12,19}$/.test(cn) ? '' : 'Enter a valid card number (demo).');
        err('cardExpiry', /^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(val('cardExpiry')) ? '' : 'Use MM/YY format.' : '');
        err('cardCvc', /^\d{3,4}$/.test(val('cardCvc')) ? '' : 'Enter a 3–4 digit CVC.' : '');
      } else {
        ['cardName','cardNumber','cardExpiry','cardCvc'].forEach(n => err(n, ''));
      }

      if (!ok) {
        const firstErr = form.querySelector('.form-error.show');
        if (firstErr) firstErr.scrollIntoView({behavior:'smooth', block:'center'});
        return;
      }

      const cart = (A.getCart ? A.getCart() : []);
      if (!cart.length) {
        showToast('Your cart is empty.', 'fa-circle-exclamation');
        return;
      }

      // "Place order" demo
      A.storage && A.storage.set('aquae_cart', []);
      A.storage && A.storage.set('aquae_discount', 0);
      A.updateBadges && A.updateBadges();
      window.location.href = 'index.html?order=success';
    });

    // Order success message on home
  }

  // Show order success on home
  function initOrderSuccess() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('order') === 'success') {
      const hero = document.querySelector('.hero-content');
      if (hero) {
        const banner = document.createElement('div');
        banner.style.cssText = 'background:#edf7f4;border:1px solid #cfe7dd;color:#1f6a54;padding:16px 20px;border-radius:6px;margin-bottom:24px;font-size:15px;display:flex;gap:10px;align-items:flex-start;';
        banner.innerHTML = '<i class="fa-solid fa-circle-check" style="margin-top:3px;"></i><div><strong>Order placed successfully (demo).</strong><br><span style="color:#3f6a5f;">Thank you for your AQUAÉ order. This is a frontend demo checkout — no real payment was processed.</span></div>';
        hero.prepend(banner);
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initFaq();
    initContactForm();
    initBlog();
    initSearchPage();
    initCheckout();
    initOrderSuccess();
  });
})();
