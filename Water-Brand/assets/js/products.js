/**
 * AQUAÉ - Products: quick view, listing filters/sort, single product page
 */
(function () {
  'use strict';
  const A = window.Aquae;
  if (!A) return;
  const { $, $$, showToast } = A;

  const PRODUCT_DATA = {
    'still-500': {
      id:'still-500', name:'AQUAÉ Still Water', category:'Still Water', categorySlug:'still',
      price:18, oldPrice:null, rating:4.5, reviews:48, badge:'Bestseller', badgeClass:'',
      variant:'500ml', variants:['500ml','1L'], variantPrices:{'500ml':18,'1L':28},
      image:'img/1797404256332.png',
      images:['img/1797404256332.png','img/1797404261428.png','img/1797404306607.png','img/1797404242630.png'],
      desc:'Pure, naturally balanced still water with a smooth, clean finish. Sourced from protected origins and refined for everyday hydration.',
      longDesc:'AQUAÉ Still Water is crafted for those who appreciate purity in its simplest form. Naturally filtered through mineral-rich layers, it delivers a clean, refreshing taste with a perfectly balanced finish. Ideal for daily hydration, dining, and wellness rituals.',
      details:{'Source':'Protected natural spring','pH Level':'7.8 (naturally balanced)','Minerals':'Calcium, Magnesium, Potassium','Packaging':'BPA-free recyclable bottle','Origin':'Alpine source region'},
      composition:['Calcium: 45 mg/L','Magnesium: 12 mg/L','Potassium: 2 mg/L','Sodium: 6 mg/L','Bicarbonates: 180 mg/L','Total Dissolved Solids: 220 mg/L'],
      shipping:'Delivered within 2–5 business days. Free shipping on orders over $50. Carefully packed to preserve quality.'
    },
    'still-1l': {
      id:'still-1l', name:'AQUAÉ Still Water', category:'Still Water', categorySlug:'still',
      price:28, oldPrice:null, rating:4.7, reviews:32, badge:'Popular', badgeClass:'',
      variant:'1L', variants:['500ml','1L'], variantPrices:{'500ml':18,'1L':28},
      image:'img/1797404261428.png',
      images:['img/1797404261428.png','img/1797404256332.png','img/1797404430175.png','img/1797404242630.png'],
      desc:'Our signature still water in a generous 1L format — pure, balanced, and perfect for sharing or all-day hydration.',
      longDesc:'The 1L AQUAÉ Still Water bottle brings our signature purity to your table and daily routine. With a naturally balanced mineral profile and a smooth taste, it is ideal for home, office, and gatherings.',
      details:{'Source':'Protected natural spring','pH Level':'7.8 (naturally balanced)','Minerals':'Calcium, Magnesium, Potassium','Packaging':'BPA-free recyclable bottle','Origin':'Alpine source region'},
      composition:['Calcium: 45 mg/L','Magnesium: 12 mg/L','Potassium: 2 mg/L','Sodium: 6 mg/L','Bicarbonates: 180 mg/L','Total Dissolved Solids: 220 mg/L'],
      shipping:'Delivered within 2–5 business days. Free shipping on orders over $50. Carefully packed to preserve quality.'
    },
    'sparkling-500': {
      id:'sparkling-500', name:'AQUAÉ Sparkling Water', category:'Sparkling', categorySlug:'sparkling',
      price:22, oldPrice:null, rating:5.0, reviews:36, badge:'Sparkling', badgeClass:'badge--aqua',
      variant:'500ml', variants:['500ml','1L'], variantPrices:{'500ml':22,'1L':34},
      image:'img/1797404246458.png',
      images:['img/1797404246458.png','img/1797404252697.png','img/1797404715923.png','img/1797404240803.png'],
      desc:'Lively, refined bubbles with the same pure AQUAÉ taste. A refreshing sparkle for any moment.',
      longDesc:'AQUAÉ Sparkling Water combines natural mineral purity with fine, elegant carbonation. The result is a crisp, uplifting drink that refreshes without overpowering — perfect on its own or as a refined companion to meals.',
      details:{'Source':'Protected natural spring','Carbonation':'Fine natural-style bubbles','pH Level':'7.6','Minerals':'Calcium, Magnesium, Potassium','Packaging':'BPA-free recyclable bottle'},
      composition:['Calcium: 45 mg/L','Magnesium: 12 mg/L','Potassium: 2 mg/L','Sodium: 6 mg/L','Bicarbonates: 180 mg/L','Carbonation: Light & fine'],
      shipping:'Delivered within 2–5 business days. Free shipping on orders over $50. Carefully packed to preserve quality.'
    },
    'sparkling-1l': {
      id:'sparkling-1l', name:'AQUAÉ Sparkling Water', category:'Sparkling', categorySlug:'sparkling',
      price:34, oldPrice:null, rating:4.8, reviews:21, badge:'Refreshing', badgeClass:'badge--aqua',
      variant:'1L', variants:['500ml','1L'], variantPrices:{'500ml':22,'1L':34},
      image:'img/1797404252697.png',
      images:['img/1797404252697.png','img/1797404246458.png','img/1797404715923.png','img/1797404240803.png'],
      desc:'Fine bubbles in a generous format — perfect for the table, gatherings, and elevated everyday refreshment.',
      longDesc:'Our 1L Sparkling brings elegant effervescence to shared moments. With a balanced mineral base and delicate bubbles, it is a sophisticated choice for entertaining or simply enjoying a brighter sip.',
      details:{'Source':'Protected natural spring','Carbonation':'Fine natural-style bubbles','pH Level':'7.6','Minerals':'Calcium, Magnesium, Potassium','Packaging':'BPA-free recyclable bottle'},
      composition:['Calcium: 45 mg/L','Magnesium: 12 mg/L','Potassium: 2 mg/L','Sodium: 6 mg/L','Bicarbonates: 180 mg/L','Carbonation: Light & fine'],
      shipping:'Delivered within 2–5 business days. Free shipping on orders over $50. Carefully packed to preserve quality.'
    },
    'glass-750': {
      id:'glass-750', name:'AQUAÉ Reserve Glass', category:'Glass Edition', categorySlug:'glass',
      price:36, oldPrice:null, rating:5.0, reviews:29, badge:'Premium', badgeClass:'badge--dark',
      variant:'750ml', variants:['750ml'], variantPrices:{'750ml':36},
      image:'img/1797404249378.png',
      images:['img/1797404249378.png','img/1797404600838.png','img/1797404382043.png','img/1797404430175.png'],
      desc:'Our signature mineral water in an elegant glass bottle. Made for dining, gifting, and special moments.',
      longDesc:'AQUAÉ Reserve Glass is the purest expression of our brand. Presented in a beautifully crafted glass bottle, it preserves the water’s clean taste while elevating any table setting. A premium choice for restaurants, celebrations, and thoughtful gifting.',
      details:{'Source':'Protected natural spring','pH Level':'7.8','Minerals':'Calcium, Magnesium, Potassium','Packaging':'Premium glass bottle','Best for':'Dining, gifting, events'},
      composition:['Calcium: 45 mg/L','Magnesium: 12 mg/L','Potassium: 2 mg/L','Sodium: 6 mg/L','Bicarbonates: 180 mg/L','Total Dissolved Solids: 220 mg/L'],
      shipping:'Delivered within 2–5 business days in protective packaging. Free shipping on orders over $50.'
    },
    'mineral-1l': {
      id:'mineral-1l', name:'AQUAÉ Natural Mineral', category:'Mineral Water', categorySlug:'still',
      price:30, oldPrice:34, rating:4.4, reviews:18, badge:'New', badgeClass:'badge--sale',
      variant:'1L', variants:['1L'], variantPrices:{'1L':30},
      image:'img/1797404258854.png',
      images:['img/1797404258854.png','img/1797404261428.png','img/1797404517288.png','img/1797404242630.png'],
      desc:'Rich in natural minerals with a beautifully balanced taste. Everyday hydration, naturally elevated.',
      longDesc:'AQUAÉ Natural Mineral Water is enriched by its journey through natural stone layers, gathering essential minerals that give it a distinctive, smooth character. A nourishing choice for those who value both taste and wellness.',
      details:{'Source':'Protected natural spring','pH Level':'7.8','Minerals':'Calcium, Magnesium, Potassium, Silica','Packaging':'BPA-free recyclable bottle','Origin':'Alpine source region'},
      composition:['Calcium: 52 mg/L','Magnesium: 14 mg/L','Potassium: 3 mg/L','Silica: 8 mg/L','Bicarbonates: 195 mg/L','Total Dissolved Solids: 245 mg/L'],
      shipping:'Delivered within 2–5 business days. Free shipping on orders over $50. Carefully packed to preserve quality.'
    },
    'sport-750': {
      id:'sport-750', name:'AQUAÉ Sport Hydration', category:'Sport', categorySlug:'still',
      price:24, oldPrice:null, rating:4.6, reviews:22, badge:'Active', badgeClass:'',
      variant:'750ml', variants:['750ml'], variantPrices:{'750ml':24},
      image:'img/1797404264317.png',
      images:['img/1797404264317.png','img/1797404256332.png','img/1797404715923.png','img/1797404240803.png'],
      desc:'Designed for movement. Clean, refreshing hydration that keeps up with your active lifestyle.',
      longDesc:'AQUAÉ Sport Hydration is made for life in motion. With a refreshing mineral balance and an easy-carry format, it is the perfect companion for workouts, commutes, and outdoor adventures.',
      details:{'Source':'Protected natural spring','pH Level':'7.8','Minerals':'Calcium, Magnesium, Potassium','Packaging':'BPA-free recyclable sport bottle','Best for':'Active lifestyle, travel'},
      composition:['Calcium: 45 mg/L','Magnesium: 12 mg/L','Potassium: 2 mg/L','Sodium: 6 mg/L','Bicarbonates: 180 mg/L','Total Dissolved Solids: 220 mg/L'],
      shipping:'Delivered within 2–5 business days. Free shipping on orders over $50. Carefully packed to preserve quality.'
    },
    'gift-set': {
      id:'gift-set', name:'AQUAÉ Signature Gift Set', category:'Gift Sets', categorySlug:'gifts',
      price:68, oldPrice:78, rating:5.0, reviews:14, badge:'Gift', badgeClass:'badge--dark',
      variant:'6 Pack', variants:['6 Pack'], variantPrices:{'6 Pack':68},
      image:'img/1797404561694.png',
      images:['img/1797404561694.png','img/1797404249378.png','img/1797404246458.png','img/1797404382043.png'],
      desc:'A curated selection of AQUAÉ favorites, beautifully presented for gifting or special occasions.',
      longDesc:'The AQUAÉ Signature Gift Set brings together a thoughtful selection of our most loved waters in a premium presentation. Perfect for celebrations, corporate gifting, or introducing someone to the AQUAÉ experience.',
      details:{'Includes':'Curated 6-bottle selection','Mix':'Still, sparkling & glass editions','Packaging':'Premium gift box','Best for':'Gifting, events, celebrations','Personalization':'Gift note available at checkout'},
      composition:['Includes a curated selection of AQUAÉ still and sparkling waters.','Each bottle features our natural mineral profile.','See individual products for detailed composition.'],
      shipping:'Delivered within 2–5 business days in protective gift packaging. Free shipping on orders over $50.'
    }
  };
  A.PRODUCT_DATA = PRODUCT_DATA;

  function getProduct(id) { return PRODUCT_DATA[id] || PRODUCT_DATA['still-500']; }
  A.getProduct = getProduct;

  function starsHTML(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
      if (rating >= i) html += '<i class="fa-solid fa-star"></i>';
      else if (rating >= i - 0.5) html += '<i class="fa-solid fa-star-half-stroke"></i>';
      else html += '<i class="fa-regular fa-star"></i>';
    }
    return html;
  }
  A.starsHTML = starsHTML;

  // ---------- Quick View ----------
  const modal = $('#quickViewModal');
  let qvProduct = null;
  let qvVariant = null;

  function openQuickView(id) {
    const p = getProduct(id);
    qvProduct = p;
    qvVariant = p.variant;
    $('#qv-image').src = p.image;
    $('#qv-image').alt = p.name;
    $('#qv-category').textContent = p.category;
    $('#qv-title').textContent = p.name;
    $('#qv-rating-text').textContent = `(${p.reviews} reviews)`;
    $('#qv-desc').textContent = p.desc;
    $('#qv-link').href = `single-product.html?id=${encodeURIComponent(p.id)}`;
    $('#qv-add-btn').setAttribute('data-product-id', p.id);
    $('#qv-qty').value = 1;
    renderQvVariants(p);
    updateQvPrice();
    if (modal) { modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
  }

  function closeQuickView() {
    if (modal) { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  }

  function renderQvVariants(p) {
    const wrap = $('#qv-variants');
    if (!wrap) return;
    wrap.innerHTML = p.variants.map(v => `<button class="variant-btn ${v === p.variant ? 'active' : ''}" data-variant="${v}">${v}</button>`).join('');
    const label = $('#qv-variant-label');
    if (label) label.textContent = p.variant;
    $$('.variant-btn', wrap).forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.variant-btn', wrap).forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        qvVariant = btn.getAttribute('data-variant');
        if (label) label.textContent = qvVariant;
        updateQvPrice();
      });
    });
  }

  function updateQvPrice() {
    if (!qvProduct) return;
    const price = (qvProduct.variantPrices && qvProduct.variantPrices[qvVariant]) || qvProduct.price;
    const priceEl = $('#qv-price');
    if (priceEl) priceEl.textContent = '$' + Number(price).toFixed(2);
  }

  document.addEventListener('click', (e) => {
    const qvBtn = e.target.closest('.js-quick-view');
    if (qvBtn) { e.preventDefault(); openQuickView(qvBtn.getAttribute('data-product-id')); return; }
    if (e.target.closest('.js-modal-close') || e.target === modal) closeQuickView();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeQuickView(); });

  const qvMinus = $('.js-qv-qty-minus');
  const qvPlus = $('.js-qv-qty-plus');
  const qvQty = $('#qv-qty');
  if (qvMinus && qvQty) qvMinus.addEventListener('click', () => { qvQty.value = Math.max(1, parseInt(qvQty.value||1,10) - 1); });
  if (qvPlus && qvQty) qvPlus.addEventListener('click', () => { qvQty.value = Math.max(1, parseInt(qvQty.value||1,10) + 1); });

  const qvAdd = $('#qv-add-btn');
  if (qvAdd) {
    qvAdd.addEventListener('click', () => {
      if (!qvProduct) return;
      const qty = Math.max(1, parseInt(qvQty ? qvQty.value : 1, 10) || 1);
      // handle variant price by adding a synthetic cart item
      const cart = A.getCart();
      const variant = qvVariant || qvProduct.variant;
      const key = qvProduct.id + '::' + variant;
      const price = (qvProduct.variantPrices && qvProduct.variantPrices[variant]) || qvProduct.price;
      const existing = cart.find(i => (i.key || (i.id+'::'+i.variant)) === key);
      if (existing) existing.qty = (Number(existing.qty)||1) + qty;
      else cart.push({ key, id: qvProduct.id, name: qvProduct.name, variant, price, image: qvProduct.image, qty });
      A.storage.set('aquae_cart', cart);
      A.updateBadges();
      showToast(`${qvProduct.name} added to your cart.`);
      closeQuickView();
    });
  }

  // ---------- Product Listing (products.html) ----------
  function initProductListing() {
    const grid = $('#products-grid');
    if (!grid) return;

    const cards = $$('.product-card[data-id]', grid);
    const resultCount = $('#results-count');
    const sortSelect = $('#sort-select');
    const categoryInputs = $$('input[name="category"]');
    const minPrice = $('#min-price');
    const maxPrice = $('#max-price');
    const applyPrice = $('#apply-price');
    const clearFilters = $('#clear-filters');
    const pagination = $('#pagination');

    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get('category');
    if (initialCat) {
      categoryInputs.forEach(inp => { inp.checked = inp.value === initialCat; });
    }

    let currentPage = 1;
    const perPage = 6;

    function getFilters() {
      const cat = (categoryInputs.find(i => i.checked) || {}).value || 'all';
      const min = minPrice && minPrice.value ? Number(minPrice.value) : 0;
      const max = maxPrice && maxPrice.value ? Number(maxPrice.value) : Infinity;
      return { cat, min, max };
    }

    function applyFilters() {
      const { cat, min, max } = getFilters();
      const sort = sortSelect ? sortSelect.value : 'featured';
      let visible = cards.filter(card => {
        const pCat = card.getAttribute('data-category');
        const price = Number(card.getAttribute('data-price'));
        const catMatch = cat === 'all' || pCat === cat;
        const priceMatch = price >= min && price <= max;
        return catMatch && priceMatch;
      });

      visible.sort((a,b) => {
        const pa = Number(a.getAttribute('data-price'));
        const pb = Number(b.getAttribute('data-price'));
        const na = (a.getAttribute('data-name')||'').toLowerCase();
        const nb = (b.getAttribute('data-name')||'').toLowerCase();
        const ra = Number(a.getAttribute('data-rating')||0);
        const rb = Number(b.getAttribute('data-rating')||0);
        switch (sort) {
          case 'price-asc': return pa - pb;
          case 'price-desc': return pb - pa;
          case 'name-asc': return na.localeCompare(nb);
          case 'rating': return rb - ra;
          default: return 0;
        }
      });

      cards.forEach(c => { c.style.display = 'none'; c.dataset.visible = '0'; });
      visible.forEach(c => { c.dataset.visible = '1'; });

      const total = visible.length;
      const totalPages = Math.max(1, Math.ceil(total / perPage));
      if (currentPage > totalPages) currentPage = 1;
      const start = (currentPage - 1) * perPage;
      const end = start + perPage;
      visible.forEach((c, idx) => { c.style.display = (idx >= start && idx < end) ? '' : 'none'; });

      if (resultCount) resultCount.textContent = `Showing ${total === 0 ? 0 : start + 1}–${Math.min(end, total)} of ${total} products`;
      renderPagination(totalPages);
    }

    function renderPagination(totalPages) {
      if (!pagination) return;
      if (totalPages <= 1) { pagination.innerHTML = ''; return; }
      let html = '';
      html += `<button class="page-btn" data-page="prev" aria-label="Previous page"><i class="fa-solid fa-chevron-left"></i></button>`;
      for (let i = 1; i <= totalPages; i++) {
        html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
      }
      html += `<button class="page-btn" data-page="next" aria-label="Next page"><i class="fa-solid fa-chevron-right"></i></button>`;
      pagination.innerHTML = html;
      $$('.page-btn', pagination).forEach(btn => {
        btn.addEventListener('click', () => {
          const p = btn.getAttribute('data-page');
          if (p === 'prev') currentPage = Math.max(1, currentPage - 1);
          else if (p === 'next') currentPage = Math.min(totalPages, currentPage + 1);
          else currentPage = Number(p);
          applyFilters();
          const top = grid.getBoundingClientRect().top + window.scrollY - 140;
          window.scrollTo({ top, behavior: 'smooth' });
        });
      });
    }

    categoryInputs.forEach(inp => inp.addEventListener('change', () => { currentPage = 1; applyFilters(); }));
    if (sortSelect) sortSelect.addEventListener('change', () => { currentPage = 1; applyFilters(); });
    if (applyPrice) applyPrice.addEventListener('click', () => { currentPage = 1; applyFilters(); });
    if (clearFilters) clearFilters.addEventListener('click', () => {
      categoryInputs.forEach(i => { i.checked = i.value === 'all'; });
      if (minPrice) minPrice.value = '';
      if (maxPrice) maxPrice.value = '';
      if (sortSelect) sortSelect.value = 'featured';
      currentPage = 1;
      applyFilters();
    });

    // view toggle
    const gridViewBtn = $('#grid-view-btn');
    const listViewBtn = $('#list-view-btn');
    if (gridViewBtn && listViewBtn) {
      gridViewBtn.addEventListener('click', () => { grid.classList.remove('list-view'); gridViewBtn.classList.add('active'); listViewBtn.classList.remove('active'); });
      listViewBtn.addEventListener('click', () => { grid.classList.add('list-view'); listViewBtn.classList.add('active'); gridViewBtn.classList.remove('active'); });
    }

    // mobile filter drawer
    const filterToggle = $('#filter-toggle');
    const sidebar = $('.shop-sidebar');
    const filterOverlay = $('.filter-drawer-overlay');
    const filterClose = $('.filter-drawer-close');
    function openFilters() { sidebar && sidebar.classList.add('open'); filterOverlay && filterOverlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function closeFilters() { sidebar && sidebar.classList.remove('open'); filterOverlay && filterOverlay.classList.remove('open'); document.body.style.overflow = ''; }
    if (filterToggle) filterToggle.addEventListener('click', openFilters);
    if (filterClose) filterClose.addEventListener('click', closeFilters);
    if (filterOverlay) filterOverlay.addEventListener('click', closeFilters);

    applyFilters();
  }

  // ---------- Single Product Page ----------
  function initSingleProduct() {
    const wrap = $('#product-detail');
    if (!wrap) return;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'still-500';
    const p = getProduct(id);

    // Update basic fields
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    const setHTML = (id, val) => { const el = document.getElementById(id); if (el) el.innerHTML = val; };
    setText('pdp-category', p.category);
    setText('pdp-title', p.name);
    setText('pdp-desc', p.desc);
    setText('pdp-breadcrumb-name', p.name);
    setText('pdp-price', '$' + Number((p.variantPrices && p.variantPrices[p.variant]) || p.price).toFixed(2));
    setHTML('pdp-stars', starsHTML(p.rating));
    setText('pdp-rating-text', `(${p.reviews} reviews)`);
    setText('pdp-sku', p.id.toUpperCase());
    setText('pdp-cat-meta', p.category);

    const oldPriceEl = $('#pdp-old-price');
    if (oldPriceEl) { oldPriceEl.textContent = p.oldPrice ? '$' + p.oldPrice.toFixed(2) : ''; oldPriceEl.style.display = p.oldPrice ? '' : 'none'; }
    const saveTag = $('#pdp-save');
    if (saveTag) {
      if (p.oldPrice) { saveTag.textContent = `Save $${(p.oldPrice - p.price).toFixed(2)}`; saveTag.style.display = ''; }
      else saveTag.style.display = 'none';
    }

    // Gallery
    const mainImg = $('#pdp-main-image');
    const thumbs = $('#pdp-thumbs');
    if (mainImg) { mainImg.src = p.images[0]; mainImg.alt = p.name; }
    if (thumbs) {
      thumbs.innerHTML = p.images.map((src, i) => `
        <button class="gallery-thumb ${i===0?'active':''}" data-src="${src}" aria-label="View image ${i+1}">
          <img src="${src}" alt="${p.name} view ${i+1}">
        </button>`).join('');
      $$('.gallery-thumb', thumbs).forEach(btn => {
        btn.addEventListener('click', () => {
          $$('.gallery-thumb', thumbs).forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          if (mainImg) { mainImg.style.opacity = '0.5'; mainImg.src = btn.getAttribute('data-src'); mainImg.onload = () => mainImg.style.opacity = '1'; }
        });
      });
    }

    // Variants
    let selectedVariant = p.variant;
    const variantWrap = $('#pdp-variants');
    const variantLabel = $('#pdp-variant-label');
    function updatePrice() {
      const price = (p.variantPrices && p.variantPrices[selectedVariant]) || p.price;
      setText('pdp-price', '$' + Number(price).toFixed(2));
      if (variantLabel) variantLabel.textContent = selectedVariant;
    }
    if (variantWrap) {
      variantWrap.innerHTML = p.variants.map(v => `<button class="variant-btn ${v===selectedVariant?'active':''}" data-variant="${v}">${v}</button>`).join('');
      $$('.variant-btn', variantWrap).forEach(btn => {
        btn.addEventListener('click', () => {
          $$('.variant-btn', variantWrap).forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          selectedVariant = btn.getAttribute('data-variant');
          updatePrice();
        });
      });
    }
    updatePrice();

    // Qty & add to cart
    const qtyInput = $('#pdp-qty');
    const minus = $('#pdp-qty-minus');
    const plus = $('#pdp-qty-plus');
    if (minus && qtyInput) minus.addEventListener('click', () => { qtyInput.value = Math.max(1, parseInt(qtyInput.value||1,10)-1); });
    if (plus && qtyInput) plus.addEventListener('click', () => { qtyInput.value = Math.max(1, parseInt(qtyInput.value||1,10)+1); });

    const addBtn = $('#pdp-add-to-cart');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const qty = Math.max(1, parseInt(qtyInput ? qtyInput.value : 1, 10) || 1);
        const cart = A.getCart();
        const variant = selectedVariant || p.variant;
        const key = p.id + '::' + variant;
        const price = (p.variantPrices && p.variantPrices[variant]) || p.price;
        const existing = cart.find(i => (i.key || (i.id+'::'+i.variant)) === key);
        if (existing) existing.qty = (Number(existing.qty)||1) + qty;
        else cart.push({ key, id: p.id, name: p.name, variant, price, image: p.image, qty });
        A.storage.set('aquae_cart', cart);
        A.updateBadges();
        showToast(`${p.name} added to your cart.`);
      });
    }

    const buyNow = $('#pdp-buy-now');
    if (buyNow) {
      buyNow.addEventListener('click', () => {
        const qty = Math.max(1, parseInt(qtyInput ? qtyInput.value : 1, 10) || 1);
        const cart = A.getCart();
        const variant = selectedVariant || p.variant;
        const key = p.id + '::' + variant;
        const price = (p.variantPrices && p.variantPrices[variant]) || p.price;
        const existing = cart.find(i => (i.key || (i.id+'::'+i.variant)) === key);
        if (existing) existing.qty = (Number(existing.qty)||1) + qty;
        else cart.push({ key, id: p.id, name: p.name, variant, price, image: p.image, qty });
        A.storage.set('aquae_cart', cart);
        A.updateBadges();
        window.location.href = 'checkout.html';
      });
    }

    // Wishlist
    const wishBtn = $('#pdp-wishlist');
    if (wishBtn) {
      wishBtn.setAttribute('data-product-id', p.id);
      wishBtn.classList.add('js-wishlist-btn');
      // sync initial state
      const list = A.getWishlist();
      const active = list.some(i => i.id === p.id);
      wishBtn.classList.toggle('active', active);
      wishBtn.innerHTML = active ? '<i class="fa-solid fa-heart"></i> Saved to Wishlist' : '<i class="fa-regular fa-heart"></i> Add to Wishlist';
      // observe class changes via click handled globally; also update label on click
      wishBtn.addEventListener('click', () => {
        setTimeout(() => {
          const nowActive = wishBtn.classList.contains('active');
          wishBtn.innerHTML = nowActive ? '<i class="fa-solid fa-heart"></i> Saved to Wishlist' : '<i class="fa-regular fa-heart"></i> Add to Wishlist';
        }, 0);
      });
    }

    // Tabs content
    setText('pdp-tab-desc', p.longDesc);
    const detailsTable = $('#pdp-details-table');
    if (detailsTable) {
      detailsTable.innerHTML = Object.entries(p.details).map(([k,v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('');
    }
    const compList = $('#pdp-composition');
    if (compList) compList.innerHTML = p.composition.map(c => `<li>${c}</li>`).join('');
    setText('pdp-shipping', p.shipping);

    // Tabs behavior
    $$('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');
        $$('.tab-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected','false'); });
        $$('.tab-panel').forEach(pn => pn.classList.remove('active'));
        btn.classList.add('active');
        btn.setAttribute('aria-selected','true');
        const panel = document.getElementById(target);
        if (panel) panel.classList.add('active');
      });
    });

    // Related products (simple: show others)
    const relatedWrap = $('#related-products');
    if (relatedWrap) {
      const others = Object.values(PRODUCT_DATA).filter(x => x.id !== p.id).slice(0, 4);
      relatedWrap.innerHTML = others.map(r => productCardHTML(r)).join('');
      A.updateBadges();
    }

    // Update document title
    document.title = `${p.name} ${p.variant} — AQUAÉ`;
  }

  function productCardHTML(p) {
    const badge = p.badge ? `<div class="product-badges"><span class="badge ${p.badgeClass||''}">${p.badge}</span></div>` : '';
    const old = p.oldPrice ? `<span class="old-price">$${p.oldPrice.toFixed(2)}</span>` : '';
    return `
      <article class="product-card" data-id="${p.id}" data-category="${p.categorySlug}" data-price="${p.price}" data-name="${p.name}" data-rating="${p.rating}">
        <div class="product-media">
          <a href="single-product.html?id=${p.id}"><img src="${p.image}" alt="${p.name} ${p.variant}" loading="lazy"></a>
          ${badge}
          <div class="product-actions">
            <button class="product-action-btn js-wishlist-btn" data-product-id="${p.id}" aria-label="Add to wishlist"><i class="fa-regular fa-heart"></i></button>
            <button class="product-action-btn js-quick-view" data-product-id="${p.id}" aria-label="Quick view"><i class="fa-regular fa-eye"></i></button>
          </div>
          <button class="product-add-cart js-add-to-cart" data-product-id="${p.id}"><i class="fa-solid fa-bag-shopping"></i> Add to Cart</button>
        </div>
        <div class="product-info">
          <span class="product-category">${p.category}</span>
          <h3 class="product-title"><a href="single-product.html?id=${p.id}">${p.name}</a></h3>
          <div class="product-price"><span class="price">$${p.price.toFixed(2)}</span>${old} <span style="font-size:13px; color:var(--text-muted); font-weight:400;">/ ${p.variant}</span></div>
          <div class="product-rating">${starsHTML(p.rating)}<span>(${p.reviews})</span></div>
          <p class="product-short">${p.desc}</p>
        </div>
      </article>`;
  }
  A.productCardHTML = productCardHTML;

  document.addEventListener('DOMContentLoaded', () => {
    initProductListing();
    initSingleProduct();
  });
})();
