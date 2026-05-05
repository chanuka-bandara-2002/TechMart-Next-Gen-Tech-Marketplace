/* TechMart — Cart Module */

const CART_KEY = 'tm_cart';
const COUPONS = {
  'TECH20': { type: 'percent', value: 20, label: '20% off' },
  'SAVE50': { type: 'fixed', value: 50, label: '$50 off' },
  'NEWUSER': { type: 'percent', value: 15, label: '15% off' },
  'FLASH10': { type: 'percent', value: 10, label: '10% off' }
};

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch { return []; }
}
function saveCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }

function addToCart(product, qty = 1, selectedColor = null, selectedStorage = null) {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id && item.selectedColor === selectedColor && item.selectedStorage === selectedStorage);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, 10);
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      category: product.category,
      selectedColor: selectedColor || (product.colors && product.colors[0]) || null,
      selectedStorage: selectedStorage || (product.storage && product.storage[0]) || null,
      qty: qty,
      addedAt: Date.now()
    });
  }
  saveCart(cart);
  updateCartBadge();
  return cart;
}

function removeFromCart(id) {
  let cart = getCart().filter(item => item.id !== id);
  saveCart(cart);
  updateCartBadge();
  return cart;
}

function updateCartQty(id, qty) {
  const cart = getCart();
  const item = cart.find(c => c.id === id);
  if (item) {
    if (qty <= 0) return removeFromCart(id);
    item.qty = Math.min(qty, 10);
    saveCart(cart);
    updateCartBadge();
  }
  return cart;
}

function clearCart() {
  saveCart([]);
  updateCartBadge();
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function getCartSubtotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartSavings() {
  return getCart().reduce((sum, item) => {
    const orig = item.originalPrice || item.price;
    return sum + (orig - item.price) * item.qty;
  }, 0);
}

function applyCoupon(code) {
  const coupon = COUPONS[code.toUpperCase()];
  if (!coupon) return { success: false, message: 'Invalid coupon code.' };
  const subtotal = getCartSubtotal();
  let discount = 0;
  if (coupon.type === 'percent') discount = subtotal * (coupon.value / 100);
  else discount = Math.min(coupon.value, subtotal);
  return { success: true, discount: Math.round(discount * 100) / 100, label: coupon.label, code: code.toUpperCase() };
}

function updateCartBadge() {
  const count = getCartCount();
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = count;
    el.classList.toggle('hidden', count === 0);
    if (count > 0) {
      el.classList.add('cart-badge-pulse');
      setTimeout(() => el.classList.remove('cart-badge-pulse'), 400);
    }
  });
}

/* ===== Cart Item Renderer ===== */
function renderCartItem(item) {
  const subtotal = item.price * item.qty;
  const savings = item.originalPrice ? (item.originalPrice - item.price) * item.qty : 0;
  return `
  <div class="cart-item flex gap-4 p-4 bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm group" data-id="${item.id}">
    <div class="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-gray-50 dark:bg-slate-700 cursor-pointer" onclick="window.location.href='product-details.html?id=${item.id}'">
      <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
           onerror="this.src='https://placehold.co/200x200/e2e8f0/94a3b8?text=${encodeURIComponent(item.brand)}'">
    </div>
    <div class="flex-1 min-w-0">
      <p class="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide mb-0.5">${item.brand}</p>
      <h3 class="font-semibold text-gray-900 dark:text-white text-sm leading-snug mb-1 hover:text-blue-600 cursor-pointer line-clamp-2"
          onclick="window.location.href='product-details.html?id=${item.id}'">${item.name}</h3>
      ${item.selectedColor ? `<p class="text-xs text-gray-500 dark:text-gray-400 mb-0.5">Color: ${item.selectedColor}</p>` : ''}
      ${item.selectedStorage ? `<p class="text-xs text-gray-500 dark:text-gray-400 mb-2">Storage: ${item.selectedStorage}</p>` : ''}
      <div class="flex items-center justify-between flex-wrap gap-3">
        <div class="flex items-center gap-2">
          <button onclick="changeQty(${item.id},-1)" class="w-8 h-8 rounded-lg bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 flex items-center justify-center text-gray-600 dark:text-gray-300 font-bold transition-colors">−</button>
          <span class="w-8 text-center font-semibold text-gray-900 dark:text-white text-sm">${item.qty}</span>
          <button onclick="changeQty(${item.id},1)" class="w-8 h-8 rounded-lg bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 flex items-center justify-center text-gray-600 dark:text-gray-300 font-bold transition-colors">+</button>
        </div>
        <div class="text-right">
          <p class="font-bold text-gray-900 dark:text-white">${formatPrice(subtotal)}</p>
          ${savings > 0 ? `<p class="text-xs text-green-600 dark:text-green-400 font-medium">Save ${formatPrice(savings)}</p>` : ''}
        </div>
      </div>
    </div>
    <button onclick="removeItem(${item.id})" class="self-start text-gray-300 dark:text-slate-600 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1 -mr-1" aria-label="Remove">
      <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
      </svg>
    </button>
  </div>`;
}

/* ===== Full Cart Render (cart.html) ===== */
function renderFullCart() {
  const cart = getCart();
  const cartItemsEl = document.getElementById('cart-items');
  const cartEmptyEl = document.getElementById('cart-empty');
  const cartContentEl = document.getElementById('cart-content');
  if (!cartItemsEl) return;

  if (cart.length === 0) {
    if (cartEmptyEl) cartEmptyEl.classList.remove('hidden');
    if (cartContentEl) cartContentEl.classList.add('hidden');
    return;
  }
  if (cartEmptyEl) cartEmptyEl.classList.add('hidden');
  if (cartContentEl) cartContentEl.classList.remove('hidden');
  cartItemsEl.innerHTML = cart.map(item => renderCartItem(item)).join('');
  updateOrderSummary();
}

function updateOrderSummary(couponDiscount = 0) {
  const subtotal = getCartSubtotal();
  const savings = getCartSavings();
  const shipping = subtotal >= 50 ? 0 : 9.99;
  const tax = (subtotal - couponDiscount) * 0.08;
  const total = subtotal - couponDiscount + shipping + tax;

  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('summary-subtotal', formatPrice(subtotal));
  set('summary-savings', savings > 0 ? `-${formatPrice(savings)}` : '$0.00');
  set('summary-coupon', couponDiscount > 0 ? `-${formatPrice(couponDiscount)}` : '$0.00');
  set('summary-shipping', shipping === 0 ? 'FREE' : formatPrice(shipping));
  set('summary-tax', formatPrice(tax));
  set('summary-total', formatPrice(total));
  set('item-count', `${getCartCount()} item${getCartCount() !== 1 ? 's' : ''}`);

  const couponRow = document.getElementById('coupon-row');
  if (couponRow) couponRow.style.display = couponDiscount > 0 ? '' : 'none';
}

/* Global cart page actions */
function changeQty(id, delta) {
  const cart = getCart();
  const item = cart.find(c => c.id === id);
  if (!item) return;
  const newQty = item.qty + delta;
  if (newQty <= 0) {
    if (confirm('Remove this item from cart?')) {
      removeFromCart(id);
      showToast('Item removed from cart', 'info');
    }
  } else {
    updateCartQty(id, newQty);
  }
  renderFullCart();
}

function removeItem(id) {
  removeFromCart(id);
  showToast('Item removed from cart', 'info');
  renderFullCart();
}
