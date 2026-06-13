// ─── PRODUCT DATA (24 items) ──────────────────────────────────────────────────
const products = [
  { id: 1,  name: 'Quantum Earbuds',          brand: 'SoundLab',      category: 'electronics', price: 129.99, rating: 4.5, reviews: 248, stock: 35,  emoji: '🎧', color: '#1a1a2e', description: 'Studio-grade sound in an ultra-compact form. Adaptive noise cancellation, 36hr battery life, seamless multi-device pairing.' },
  { id: 2,  name: 'Linen Throw Pillow',       brand: 'Casa Nova',     category: 'home',        price: 44.99,  rating: 4.8, reviews: 112, stock: 60,  emoji: '🪑', color: '#f5efe6', description: 'Handwoven Belgian linen with a subtle textured weave. Hypoallergenic fill. Machine-washable cover.' },
  { id: 3,  name: 'Merino Crewneck',          brand: 'Thread & Oak',  category: 'apparel',     price: 98.00,  rating: 4.6, reviews: 87,  stock: 22,  emoji: '👕', color: '#2d4a3e', description: 'Superfine 17.5-micron merino wool. Relaxed fit, ribbed cuffs and collar. Available in 6 seasonal colours.' },
  { id: 4,  name: 'The Pragmatic Mind',       brand: 'Penrose Press', category: 'books',       price: 28.00,  rating: 4.9, reviews: 503, stock: 150, emoji: '📖', color: '#3d2b1f', description: 'A definitive guide to analytical thinking and decision-making under uncertainty. Hardcover, 480 pages.' },
  { id: 5,  name: 'Ceramic Pour-Over Set',    brand: 'Brew Theory',   category: 'home',        price: 72.00,  rating: 4.7, reviews: 76,  stock: 18,  emoji: '☕', color: '#d4c5b0', description: 'Hand-thrown stoneware dripper and carafe. Food-safe matte glaze. Fits standard #2 filters.' },
  { id: 6,  name: 'Mechanical Keyboard 65%',  brand: 'KeyForge',      category: 'electronics', price: 159.00, rating: 4.4, reviews: 199, stock: 41,  emoji: '⌨️', color: '#0d1b2a', description: '65% layout with hot-swap sockets. Tactile brown switches, PBT double-shot keycaps, USB-C cable.' },
  { id: 7,  name: 'Wide-Brim Sun Hat',        brand: 'Horizon Wear',  category: 'apparel',     price: 55.00,  rating: 4.3, reviews: 64,  stock: 30,  emoji: '🎩', color: '#c8b89a', description: 'UPF 50+ raffia construction. Adjustable inner drawstring. Packable and travel-ready.' },
  { id: 8,  name: 'Design as Intention',      brand: 'Bauhaus Books', category: 'books',       price: 35.00,  rating: 4.7, reviews: 291, stock: 88,  emoji: '🎨', color: '#1c1c1c', description: 'A visual essay on object design, craft, and the philosophy of purposeful making. Fully illustrated.' },
  { id: 9,  name: 'Wireless Charging Pad',    brand: 'SoundLab',      category: 'electronics', price: 39.99,  rating: 4.2, reviews: 310, stock: 75,  emoji: '🔋', color: '#16213e', description: '15W fast wireless charging. Qi-compatible. Slim profile with anti-slip surface and LED indicator.' },
  { id: 10, name: 'Beeswax Taper Candles',    brand: 'Casa Nova',     category: 'home',        price: 18.00,  rating: 4.9, reviews: 430, stock: 200, emoji: '🕯️', color: '#2a1f0e', description: 'Pure beeswax, hand-dipped. Clean honey-scented burn. Set of 6 — 10 inches, 9-hour burn time.' },
  { id: 11, name: 'Technical Chino Trousers', brand: 'Thread & Oak',  category: 'apparel',     price: 115.00, rating: 4.5, reviews: 52,  stock: 28,  emoji: '👖', color: '#5c4033', description: 'Four-way stretch ripstop fabric. Hidden zip pockets, articulated knees. Trail to table.' },
  { id: 12, name: 'Notebook — Dot Grid',      brand: 'Penrose Press', category: 'books',       price: 22.00,  rating: 4.8, reviews: 178, stock: 120, emoji: '📓', color: '#2c3e50', description: 'A5 format. 200 pages of 90gsm ivory paper. Lay-flat binding, ribbon bookmark, rear pocket.' },
  { id: 13, name: 'Marble Desk Organiser',    brand: 'Casa Nova',     category: 'home',        price: 88.00,  rating: 4.6, reviews: 94,  stock: 15,  emoji: '🪨', color: '#4a4540', description: 'Hand-cut Carrara marble. Three compartments for pens, cards, and clips. Weighty and refined.' },
  { id: 14, name: 'Trail Running Vest',       brand: 'Horizon Wear',  category: 'apparel',     price: 135.00, rating: 4.7, reviews: 38,  stock: 20,  emoji: '🦺', color: '#1b4332', description: 'Ultralight ripstop nylon, 10L capacity, hydration-compatible. Chest strap with emergency whistle.' },
  { id: 15, name: 'Smart LED Desk Lamp',      brand: 'SoundLab',      category: 'electronics', price: 89.00,  rating: 4.3, reviews: 157, stock: 55,  emoji: '💡', color: '#2b2d42', description: 'Touch-dimming, 3 colour temperatures, USB-C pass-through charging, memory function.' },
  { id: 16, name: 'Atlas of Remote Islands',  brand: 'Penrose Press', category: 'books',       price: 42.00,  rating: 5.0, reviews: 612, stock: 80,  emoji: '🗺️', color: '#264653', description: 'Fifty islands never visited by the author. Each spread is a meditation on place, distance, and longing.' },
  { id: 17, name: 'Folding Camping Chair',    brand: 'Horizon Wear',  category: 'home',        price: 65.00,  rating: 4.4, reviews: 83,  stock: 40,  emoji: '🪑', color: '#3b2f2f', description: 'Aircraft-grade aluminium frame, 150kg load capacity. Packs to 60cm. Carry bag included.' },
  { id: 18, name: 'Noise-Cancel Headphones',  brand: 'SoundLab',      category: 'electronics', price: 249.00, rating: 4.8, reviews: 521, stock: 30,  emoji: '🎵', color: '#0f0e17', description: 'Over-ear ANC headphones. 40hr battery, foldable frame, premium protein leather ear cushions.' },
  { id: 19, name: 'Linen Blazer',             brand: 'Thread & Oak',  category: 'apparel',     price: 195.00, rating: 4.6, reviews: 29,  stock: 12,  emoji: '🥼', color: '#4a3728', description: 'Unlined pure linen construction. Relaxed Italian fit. Patch pockets, horn buttons.' },
  { id: 20, name: 'French Press 1L',          brand: 'Brew Theory',   category: 'home',        price: 55.00,  rating: 4.9, reviews: 204, stock: 65,  emoji: '🫖', color: '#1a0a00', description: 'Borosilicate glass beaker, matte stainless frame. Produces rich, full-bodied coffee in 4 minutes.' },
  { id: 21, name: 'Pocket Sketchbook',        brand: 'Bauhaus Books', category: 'books',       price: 16.00,  rating: 4.7, reviews: 319, stock: 200, emoji: '✏️', color: '#2e2b26', description: '160 pages of 120gsm acid-free cartridge paper. Lay-flat sewn binding. Fits in any jacket pocket.' },
  { id: 22, name: 'USB-C Hub 10-in-1',        brand: 'KeyForge',      category: 'electronics', price: 69.99,  rating: 4.3, reviews: 445, stock: 90,  emoji: '🔌', color: '#1c2333', description: 'HDMI 4K, 100W PD, SD card, 3×USB-A, 2×USB-C, Ethernet. Aluminium shell, braided cable.' },
  { id: 23, name: 'Soy Wax Candle Set',       brand: 'Casa Nova',     category: 'home',        price: 38.00,  rating: 4.8, reviews: 167, stock: 85,  emoji: '🌿', color: '#1c2b1c', description: 'Three seasonal scents: cedar & moss, fig & amber, salt & driftwood. 45hr burn per candle.' },
  { id: 24, name: 'Merino Beanie',            brand: 'Thread & Oak',  category: 'apparel',     price: 42.00,  rating: 4.9, reviews: 93,  stock: 50,  emoji: '🧢', color: '#2d3142', description: 'Double-knit 100% merino wool. Naturally temperature-regulating, itch-free, machine washable.' },
];

// ─── THEME ────────────────────────────────────────────────────────────────────
function initTheme() {
  const saved = localStorage.getItem('nova_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  const btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = saved === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('nova_theme', next);
  const btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = next === 'dark' ? '☀️' : '🌙';
}

// ─── CART ─────────────────────────────────────────────────────────────────────
function getCart() { return JSON.parse(localStorage.getItem('nova_cart') || '[]'); }
function saveCart(cart) { localStorage.setItem('nova_cart', JSON.stringify(cart)); updateCartCount(); }

function addToCart(productId) {
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  existing ? existing.qty++ : cart.push({ id: productId, qty: 1 });
  saveCart(cart);
}

function updateCartCount() {
  const count = getCart().reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.classList.toggle('has-items', count > 0);
  });
}

// ─── WISHLIST ─────────────────────────────────────────────────────────────────
function getWishlist() { return JSON.parse(localStorage.getItem('nova_wishlist') || '[]'); }
function toggleWishlist(id) {
  let wl = getWishlist();
  const idx = wl.indexOf(id);
  idx === -1 ? wl.push(id) : wl.splice(idx, 1);
  localStorage.setItem('nova_wishlist', JSON.stringify(wl));
  document.querySelectorAll(`.wish-btn[data-id="${id}"]`).forEach(btn => {
    btn.classList.toggle('active', idx === -1);
    btn.setAttribute('aria-label', idx === -1 ? 'Remove from wishlist' : 'Add to wishlist');
  });
  showToast(idx === -1 ? '♥ Added to wishlist' : '♡ Removed from wishlist');
}
function isWishlisted(id) { return getWishlist().includes(id); }

// ─── TOAST ────────────────────────────────────────────────────────────────────
let toastTimer;
function showToast(msg, type = 'info') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.className = `toast show ${type}`;
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ─── SEARCH (debounced) ───────────────────────────────────────────────────────
function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

function searchProducts(query) {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q)
  );
}

function highlightText(text, query) {
  if (!query.trim()) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
}

// ─── FILTERS & SORT ───────────────────────────────────────────────────────────
let currentFilters = { category: 'all', query: '', minPrice: 0, maxPrice: 999, minRating: 0, sort: 'default' };

function applyFilters() {
  let list = searchProducts(currentFilters.query);
  if (currentFilters.category !== 'all') list = list.filter(p => p.category === currentFilters.category);
  list = list.filter(p => p.price >= currentFilters.minPrice && p.price <= currentFilters.maxPrice);
  list = list.filter(p => p.rating >= currentFilters.minRating);
  switch (currentFilters.sort) {
    case 'price-asc':  list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'rating':     list.sort((a, b) => b.rating - a.rating); break;
    case 'newest':     list.sort((a, b) => b.id - a.id); break;
    case 'popular':    list.sort((a, b) => b.reviews - a.reviews); break;
  }
  return list;
}

// ─── PAGINATION ───────────────────────────────────────────────────────────────
const PAGE_SIZE = 8;
let currentPage = 1;
let filteredList = [];

function renderPage(reset = true) {
  if (reset) currentPage = 1;
  filteredList = applyFilters();
  const container = document.getElementById('productsGrid');
  if (!container) return;

  const slice = filteredList.slice(0, currentPage * PAGE_SIZE);
  const query = currentFilters.query;

  if (filteredList.length === 0) {
    container.innerHTML = `<div class="no-results">
      <div class="no-results-icon">◯</div>
      <p>No products found for <strong>"${query}"</strong></p>
      <button class="btn-ghost" onclick="clearSearch()">Clear search</button>
    </div>`;
    hideLoadMore();
    updateResultCount(0);
    return;
  }

  if (reset) {
    container.innerHTML = '';
    // skeleton
    for (let i = 0; i < Math.min(PAGE_SIZE, filteredList.length); i++) {
      const sk = document.createElement('div');
      sk.className = 'product-card skeleton';
      sk.innerHTML = '<div class="sk-img"></div><div class="sk-body"><div class="sk-line w60"></div><div class="sk-line w40"></div><div class="sk-line w80"></div></div>';
      container.appendChild(sk);
    }
    setTimeout(() => { container.innerHTML = ''; renderCards(slice, container, query); observeCards(); }, 280);
  } else {
    const newSlice = filteredList.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
    renderCards(newSlice, container, query, true);
    observeCards();
  }

  updateResultCount(filteredList.length);
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  if (loadMoreBtn) {
    const hasMore = currentPage * PAGE_SIZE < filteredList.length;
    loadMoreBtn.style.display = hasMore ? 'flex' : 'none';
    loadMoreBtn.textContent = hasMore ? `Load More (${filteredList.length - currentPage * PAGE_SIZE} remaining)` : '';
  }
}

function loadMore() {
  currentPage++;
  renderPage(false);
}

function hideLoadMore() {
  const btn = document.getElementById('loadMoreBtn');
  if (btn) btn.style.display = 'none';
}

function updateResultCount(n) {
  const el = document.getElementById('resultCount');
  if (el) el.textContent = `${n} product${n !== 1 ? 's' : ''}`;
}

function clearSearch() {
  currentFilters.query = '';
  const inp = document.getElementById('searchInput');
  if (inp) inp.value = '';
  renderPage();
}

// ─── RENDER CARDS ─────────────────────────────────────────────────────────────
function renderCards(list, container, query = '', append = false) {
  if (!append) container.innerHTML = '';
  list.forEach((p, i) => {
    const div = document.createElement('div');
    div.className = 'product-card reveal';
    div.style.animationDelay = `${(append ? 0 : i) * 60}ms`;
    div.innerHTML = `
      <a href="product.html?id=${p.id}" class="card-image-link">
        <div class="card-image" style="background:${p.color}">
          <span class="card-emoji">${p.emoji}</span>
          ${p.stock < 10 ? '<span class="stock-badge">Low Stock</span>' : ''}
        </div>
      </a>
      <button class="wish-btn ${isWishlisted(p.id) ? 'active' : ''}" data-id="${p.id}"
        aria-label="${isWishlisted(p.id) ? 'Remove from wishlist' : 'Add to wishlist'}"
        onclick="toggleWishlist(${p.id})">♥</button>
      <div class="card-body">
        <p class="card-category">${p.category}</p>
        <a href="product.html?id=${p.id}" class="card-name">${highlightText(p.name, query)}</a>
        <p class="card-brand">${p.brand}</p>
        <div class="card-rating">${starHTML(p.rating)} <span>${p.rating} (${p.reviews})</span></div>
        <div class="card-footer">
          <span class="card-price">$${p.price.toFixed(2)}</span>
          <button class="add-btn" onclick="handleAddToCart(event,${p.id},'${p.name.replace(/'/g,"\\'")}')">+</button>
        </div>
      </div>`;
    container.appendChild(div);
  });
}

function renderProductCards(list, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  renderCards(list, container);
  observeCards();
}

// ─── STAR HTML ────────────────────────────────────────────────────────────────
function starHTML(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let s = '';
  for (let i = 0; i < full; i++) s += '<span class="star full">★</span>';
  if (half) s += '<span class="star half">★</span>';
  for (let i = full + (half ? 1 : 0); i < 5; i++) s += '<span class="star empty">☆</span>';
  return s;
}

// ─── ADD TO CART HANDLER ──────────────────────────────────────────────────────
function handleAddToCart(e, id, name) {
  e.preventDefault();
  addToCart(id);
  const btn = e.currentTarget;
  btn.textContent = '✓';
  btn.classList.add('added');
  btn.disabled = true;
  setTimeout(() => { btn.textContent = '+'; btn.classList.remove('added'); btn.disabled = false; }, 1400);
  showToast(`${name} added to cart`, 'success');
}

// ─── INTERSECTION OBSERVER (scroll reveal) ────────────────────────────────────
function observeCards() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.08 });
  document.querySelectorAll('.product-card.reveal:not(.visible)').forEach(el => io.observe(el));
}

// ─── SEARCH AUTOCOMPLETE ──────────────────────────────────────────────────────
function initSearchAutocomplete() {
  const input = document.getElementById('searchInput');
  const dropdown = document.getElementById('searchDropdown');
  if (!input || !dropdown) return;

  const handleInput = debounce((e) => {
    const q = e.target.value.trim();
    currentFilters.query = q;
    renderPage();
    if (q.length < 2) { dropdown.classList.remove('open'); return; }
    const suggestions = products
      .filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || p.brand.toLowerCase().includes(q.toLowerCase()))
      .slice(0, 6);
    if (!suggestions.length) { dropdown.classList.remove('open'); return; }
    dropdown.innerHTML = suggestions.map(p => `
      <div class="suggest-item" onclick="selectSuggestion('${p.name.replace(/'/g,"\\'")}')">
        <span class="suggest-emoji">${p.emoji}</span>
        <div>
          <span class="suggest-name">${highlightText(p.name, q)}</span>
          <span class="suggest-brand">${p.brand}</span>
        </div>
        <span class="suggest-price">$${p.price.toFixed(2)}</span>
      </div>`).join('');
    dropdown.classList.add('open');
  }, 220);

  input.addEventListener('input', handleInput);
  document.addEventListener('click', (e) => { if (!e.target.closest('.search-wrap')) dropdown.classList.remove('open'); });
  input.addEventListener('keydown', (e) => { if (e.key === 'Escape') dropdown.classList.remove('open'); });
}

function selectSuggestion(name) {
  const input = document.getElementById('searchInput');
  const dropdown = document.getElementById('searchDropdown');
  if (input) input.value = name;
  if (dropdown) dropdown.classList.remove('open');
  currentFilters.query = name;
  renderPage();
}

// ─── IMAGE UPLOAD PREVIEW ─────────────────────────────────────────────────────
function initImageUpload() {
  const input = document.getElementById('imgUpload');
  const preview = document.getElementById('imgPreview');
  if (!input || !preview) return;
  input.addEventListener('change', () => {
    const file = input.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { showToast('Please upload an image file', 'error'); return; }
    if (file.size > 5 * 1024 * 1024) { showToast('Image must be under 5MB', 'error'); return; }
    const reader = new FileReader();
    reader.onload = (e) => {
      preview.src = e.target.result;
      preview.style.display = 'block';
      preview.closest('.upload-zone').classList.add('has-image');
    };
    reader.readAsDataURL(file);
  });
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateCartCount();
  initSearchAutocomplete();
  initImageUpload();
});
