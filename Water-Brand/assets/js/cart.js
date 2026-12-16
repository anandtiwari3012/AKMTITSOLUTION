/**
 * AQUAÉ - Cart & Wishlist (localStorage)
 */
(function () {
  'use strict';
  const A = window.Aquae;
  if (!A) return;
  const { $, $$, storage, showToast, updateBadges, getCart, getWishlist } = A;

  const PRODUCTS = {
    'still-500':     { id:'still-500',     name:'AQUAÉ Still Water',       variant:'500ml',  price:18, image:'img/1797404256332.png', category:'Still Water' },
    'still-1l':      { id:'still-1l',      name:'AQUAÉ Still Water',       variant:'1L',     price:28, image:'img/1797404261428.png', category:'Still Water' },
    'sparkling-500': { id:'sparkling-500', name:'AQUAÉ Sparkling Water',   variant:'500ml',  price:22, image:'img/1797404246458.png', category:'Sparkling' },
    'sparkling-1l':  { id:'sparkling-1l',  name:'AQUAÉ Sparkling Water',   variant:'1L',     price:34, image:'img/1797404252697.png', category:'Sparkling' },
    'glass-750':     { id:'glass-750',     name:'AQUAÉ Reserve Glass',     variant:'750ml',  price:36, image:'img/1797404249378.png', category:'Glass Edition' },
    'mineral-1l':    { id:'mineral-1l',    name:'AQUAÉ Natural Mineral',   variant:'1L',     price:30, image:'img/1797404258854.png', category:'Mineral Water' },
    'sport-750':     { id:'sport-750',     name:'AQUAÉ Sport Hydration',   variant:'750ml',  price:24, image:'img/1797404264317.png', category:'Sport' },
    'gift-set':      { id:'gift-set',      name:'AQUAÉ Signature Gift Set',variant:'6 Pack', price:68, image:'img/1797404561694.png', category:'Gift Sets' }
  };
  A.PRODUCTS = PRODUCTS;

  function saveCart(cart) { storage.set('aquae_cart', cart); updateBadges(); }
  function saveWishlist(list) { storage.set('aquae_wishlist', list); updateBadges(); }

  function addToCart(productId, qty = 1, variantOverride) {
    const base = PRODUCTS[productId];
    if (!base) return;
    const cart = getCart();
    const variant = variantOverride || base.variant;
    const key = productId + '::' + variant;
    const existing = cart.find(i => (i.key || (i.id + '::' + i.variant)) === key);
    if (existing) {
      existing.qty = (Number(existing.qty) || 1) + Number(qty);
    } else {
      cart.push({
        key,
        id: base.id,
        name: base.name,
        variant,
        price: base.price,
        image: base.image,
        qty: Number(qty)
      });
    }
    saveCart(cart);
    showToast(`${base.name} added to your cart.`);
  }

  function removeFromCart(key) {
    let cart = getCart();
    cart = cart.filter(i => (i.key || (i.id + '::' + i.variant)) !== key);
    saveCart(cart);
    renderCartPage();
  }

  function updateQty(key, delta) {
    const cart = getCart();
    const item = cart.find(i => (i.key || (i.id + '::' + i.variant)) === key);
    if (!item) return;
    item.qty = Math.max(1, (Number(item.qty) || 1) + delta);
    saveCart(cart);
    renderCartPage();
  }

  function setQty(key, value) {
    const cart = getCart();
    const item = cart.find(i => (i.key || (i.id + '::' + i.variant)) === key);
    if (!item) return;
    const v = parseInt(value, 10);
    item.qty = isNaN(v) || v < 1 ? 1 : v;
    saveCart(cart);
    renderCartPage();
  }

  function cartTotals() {
    const cart = getCart();
    const subtotal = cart.reduce((s, i) => s + (Number(i.price) || 0) * (Number(i.qty) || 1), 0);
    const shipping = subtotal === 0 ? 0 : (subtotal >= 50 ? 0 : 5);
    const discount = Number(storage.get('aquae_discount', 0)) || 0;
    const total = Math.max(0, subtotal + shipping - discount);
    return { subtotal, shipping, discount, total, count: cart.reduce((s,i)=>s+(Number(i.qty)||1),0) };
  }

  function toggleWishlist(productId) {
    const base = PRODUCTS[productId];
    if (!base) return;
    let list = getWishlist();
    const idx = list.findIndex(i => i.id === productId);
    if (idx > -1) {
      list.splice(idx, 1);
      saveWishlist(list);
      syncWishlistButtons();
      renderWishlistPage();
      showToast('Removed from wishlist.', 'fa-heart-crack');
      return false;
    } else {
      list.push({ id: base.id, name: base.name, variant: base.variant, price: base.price, image: base.image, category: base.category });
      saveWishlist(list);
      syncWishlistButtons();
      renderWishlistPage();
      showToast('Saved to your wishlist.', 'fa-heart');
      return true;
    }
  }

  function syncWishlistButtons() {
    const list = getWishlist();
    $$('.js-wishlist-btn').forEach(btn => {
      const id = btn.getAttribute('data-product-id');
      const active = list.some(i => i.id === id);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      const icon = btn.querySelector('i');
      if (icon) {
        icon.className = active ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
      }
      btn.title = active ? 'Remove from wishlist' : 'Add to wishlist';
    });
  }

  // ---------- Delegated clicks ----------
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.js-add-to-cart');
    if (addBtn) {
      e.preventDefault();
      const id = addBtn.getAttribute('data-product-id');
      const qty = Number(addBtn.getAttribute('data-qty') || 1);
      const variant = addBtn.getAttribute('data-variant') || undefined;
      addToCart(id, qty, variant);
      // button feedback
      if (addBtn.classList.contains('product-add-cart')) {
        const original = addBtn.innerHTML;
        addBtn.innerHTML = '<i class="fa-solid fa-check"></i> Added';
        setTimeout(() => { addBtn.innerHTML = original; }, 1200);
      }
      return;
    }

    const wishBtn = e.target.closest('.js-wishlist-btn');
    if (wishBtn) {
      e.preventDefault();
      toggleWishlist(wishBtn.getAttribute('data-product-id'));
      return;
    }

    const removeBtn = e.target.closest('.js-cart-remove');
    if (removeBtn) {
      e.preventDefault();
      removeFromCart(removeBtn.getAttribute('data-key'));
      return;
    }

    const qtyMinus = e.target.closest('.js-qty-minus');
    if (qtyMinus) { updateQty(qtyMinus.getAttribute('data-key'), -1); return; }
    const qtyPlus = e.target.closest('.js-qty-plus');
    if (qtyPlus) { updateQty(qtyPlus.getAttribute('data-key'), 1); return; }
  });

  document.addEventListener('change', (e) => {
    const input = e.target.closest('.js-qty-input');
    if (input) setQty(input.getAttribute('data-key'), input.value);
  });

  // ---------- Render cart page ----------
  function money(n) { return '$' + Number(n).toFixed(2); }

  function renderCartPage() {
    const wrap = $('#cart-items');
    if (!wrap) return;
    const cart = getCart();
    const empty = $('#cart-empty');
    const layout = $('#cart-layout');

    if (cart.length === 0) {
      if (layout) layout.style.display = 'none';
      if (empty) empty.style.display = 'block';
      updateSummary();
      return;
    }
    if (layout) layout.style.display = '';
    if (empty) empty.style.display = 'none';

    wrap.innerHTML = cart.map(item => {
      const key = item.key || (item.id + '::' + item.variant);
      const line = (Number(item.price) || 0) * (Number(item.qty) || 1);
      return `
        <tr class="cart-row">
          <td class="cart-product-cell">
            <div class="cart-product">
              <a class="cart-product-img" href="single-product.html?id=${encodeURIComponent(item.id)}">
                <img src="${item.image}" alt="${item.name}">
              </a>
              <div>
                <a class="cart-product-name" href="single-product.html?id=${encodeURIComponent(item.id)}">${item.name}</a>
                <div class="cart-product-variant">${item.variant || ''}</div>
                <button class="cart-remove js-cart-remove" data-key="${key}"><i class="fa-solid fa-xmark"></i> Remove</button>
              </div>
            </div>
          </td>
          <td class="cart-price" data-label="Price">${money(item.price)}</td>
          <td class="cart-qty" data-label="Quantity">
            <div class="qty-control">
              <button class="js-qty-minus" data-key="${key}" aria-label="Decrease quantity">−</button>
              <input type="number" class="js-qty-input" data-key="${key}" value="${item.qty}" min="1" aria-label="Quantity">
              <button class="js-qty-plus" data-key="${key}" aria-label="Increase quantity">+</button>
            </div>
          </td>
          <td class="cart-subtotal" data-label="Subtotal">${money(line)}</td>
        </tr>`;
    }).join('');
    updateSummary();
  }

  function updateSummary() {
    const t = cartTotals();
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('summary-subtotal', money(t.subtotal));
    set('summary-shipping', t.shipping === 0 ? (t.subtotal > 0 ? 'Free' : '$0.00') : money(t.shipping));
    set('summary-discount', t.discount > 0 ? '-'+money(t.discount) : '$0.00');
    set('summary-total', money(t.total));
    set('checkout-subtotal', money(t.subtotal));
    set('checkout-shipping', t.shipping === 0 ? (t.subtotal > 0 ? 'Free' : '$0.00') : money(t.shipping));
    set('checkout-discount', t.discount > 0 ? '-'+money(t.discount) : '$0.00');
    set('checkout-total', money(t.total));
  }
  A.renderCartPage = renderCartPage;
  A.cartTotals = cartTotals;

  // ---------- Coupon ----------
  const couponForm = $('#coupon-form');
  if (couponForm) {
    couponForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('#coupon-input');
      const code = (input ? input.value : '').trim().toUpperCase();
      const msg = $('#coupon-msg');
      if (!code) return;
      if (code === 'AQUAE10') {
        const subtotal = getCart().reduce((s,i)=>s+(Number(i.price)||0)*(Number(i.qty)||1),0);
        const discount = +(subtotal * 0.10).toFixed(2);
        storage.set('aquae_discount', discount);
        if (msg) { msg.textContent = 'Code AQUAE10 applied — 10% off your order.'; msg.style.color = 'var(--success)'; }
        showToast('Discount code applied.');
      } else if (code === 'FREESHIP') {
        storage.set('aquae_discount', 5);
        if (msg) { msg.textContent = 'Code FREESHIP applied.'; msg.style.color = 'var(--success)'; }
        showToast('Discount code applied.');
      } else {
        storage.set('aquae_discount', 0);
        if (msg) { msg.textContent = 'This code is not valid.'; msg.style.color = 'var(--danger)'; }
      }
      renderCartPage();
    });
  }

  // ---------- Wishlist page ----------
  function renderWishlistPage() {
    const wrap = $('#wishlist-items');
    if (!wrap) return;
    const list = getWishlist();
    const empty = $('#wishlist-empty');
    const tableWrap = $('#wishlist-table-wrap');
    if (list.length === 0) {
      if (tableWrap) tableWrap.style.display = 'none';
      if (empty) empty.style.display = 'block';
      return;
    }
    if (tableWrap) tableWrap.style.display = '';
    if (empty) empty.style.display = 'none';
    wrap.innerHTML = list.map(item => `
      <tr>
        <td class="cart-product-cell">
          <div class="cart-product">
            <a class="cart-product-img" href="single-product.html?id=${encodeURIComponent(item.id)}">
              <img src="${item.image}" alt="${item.name}">
            </a>
            <div>
              <a class="cart-product-name" href="single-product.html?id=${encodeURIComponent(item.id)}">${item.name}</a>
              <div class="cart-product-variant">${item.variant || ''}</div>
            </div>
          </div>
        </td>
        <td data-label="Price">${money(item.price)}</td>
        <td data-label="Stock"><span style="color:var(--success); font-weight:600; font-size:14px;">In stock</span></td>
        <td data-label="Action" style="text-align:right;">
          <div style="display:flex; gap:10px; justify-content:flex-end; flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm js-add-to-cart" data-product-id="${item.id}">Add to Cart</button>
            <button class="btn btn-outline btn-sm js-wishlist-btn" data-product-id="${item.id}" aria-label="Remove"><i class="fa-solid fa-xmark"></i></button>
          </div>
        </td>
      </tr>`).join('');
    syncWishlistButtons();
  }
  A.renderWishlistPage = renderWishlistPage;

  // ---------- Checkout summary ----------
  function renderCheckoutSummary() {
    const wrap = $('#checkout-items');
    if (!wrap) return;
    const cart = getCart();
    if (cart.length === 0) {
      wrap.innerHTML = '<p style="color:var(--text-muted); padding:16px 0;">Your cart is empty. <a href="products.html" style="color:var(--aqua); text-decoration:underline;">Shop products</a></p>';
    } else {
      wrap.innerHTML = cart.map(item => {
        const line = (Number(item.price)||0) * (Number(item.qty)||1);
        return `
          <div class="summary-item">
            <div class="summary-item-img"><img src="${item.image}" alt="${item.name}"></div>
            <div class="summary-item-info">
              <div class="summary-item-name">${item.name}</div>
              <div class="summary-item-meta">${item.variant} × ${item.qty}</div>
            </div>
            <div class="summary-item-price">${money(line)}</div>
          </div>`;
      }).join('');
    }
    updateSummary();
  }
  A.renderCheckoutSummary = renderCheckoutSummary;

  // ---------- Init ----------
  document.addEventListener('DOMContentLoaded', () => {
    renderCartPage();
    renderWishlistPage();
    renderCheckoutSummary();
    syncWishlistButtons();
  });

  // expose for inline handlers if needed
  window.Aquae.addToCart = addToCart;
  window.Aquae.toggleWishlist = toggleWishlist;
})();
