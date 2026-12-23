// Meenu's Clothing — Interactive Shopping App Frontend

const FREE_SHIPPING_THRESHOLD = 1499;
const SHIPPING_FEE = 99;
const PROMO_CODE = 'MEENU10';
const PROMO_DISCOUNT_RATE = 0.1;

const CATEGORIES = [
  {
    name: 'Dresses',
    label: 'Dresses',
    img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Ethnic',
    label: 'Ethnic Wear',
    img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Sarees',
    label: 'Sarees',
    img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Co-ords',
    label: 'Co-ord Sets',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Partywear',
    label: 'Partywear',
    img: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'sale',
    label: 'Sale Picks',
    img: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=300&q=80',
  },
];

const PRODUCTS = [
  {
    id: 1,
    title: 'Rosewood Satin Midi Dress',
    category: 'Dresses',
    price: 2499,
    oldPrice: 3499,
    rating: 4.9,
    reviews: 184,
    badge: 'Trending',
    badgeType: 'sale',
    img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85',
    colors: [
      { name: 'Rosewood', hex: '#b55656' },
      { name: 'Champagne', hex: '#dfd0bc' },
      { name: 'Midnight', hex: '#232024' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Fluid bias-cut satin midi dress with delicate shoulder straps and a soft luminous drape—made for dinners and celebrations.',
  },
  {
    id: 2,
    title: 'Kanjeevaram Inspired Silk Saree',
    category: 'Sarees',
    price: 4299,
    oldPrice: 5999,
    rating: 4.9,
    reviews: 240,
    badge: 'Bestseller',
    badgeType: 'new',
    img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=85',
    colors: [
      { name: 'Crimson Gold', hex: '#9e2a2b' },
      { name: 'Royal Plum', hex: '#5a2d5c' },
    ],
    sizes: ['Free Size'],
    description: 'Richly woven festive silk saree finished with intricate zari borders and an unstitched matching blouse piece.',
  },
  {
    id: 3,
    title: 'Ivory Embroidered Anarkali Set',
    category: 'Ethnic',
    price: 3199,
    oldPrice: 4499,
    rating: 4.8,
    reviews: 132,
    badge: '29% Off',
    badgeType: 'sale',
    img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=700&q=85',
    colors: [
      { name: 'Ivory', hex: '#f2ece1' },
      { name: 'Blush Pink', hex: '#e7b5b5' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Graceful floor-length Anarkali kurta with tonal threadwork, paired with breathable cotton bottoms and an organza dupatta.',
  },
  {
    id: 4,
    title: 'Sunlit Floral Wrap Maxi',
    category: 'Dresses',
    price: 1899,
    oldPrice: 2599,
    rating: 4.7,
    reviews: 98,
    badge: 'New',
    badgeType: 'new',
    img: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=85',
    colors: [
      { name: 'Warm Floral', hex: '#d87d6c' },
      { name: 'Sage Mist', hex: '#8fa392' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Airy georgette wrap maxi with flutter sleeves and a flattering tie-waist silhouette perfect for brunches and vacations.',
  },
  {
    id: 5,
    title: 'Noir Sequin Evening Gown',
    category: 'Partywear',
    price: 3899,
    oldPrice: 5499,
    rating: 4.9,
    reviews: 165,
    badge: 'Sale',
    badgeType: 'sale',
    img: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85',
    colors: [
      { name: 'Obsidian', hex: '#1e1c1e' },
      { name: 'Emerald', hex: '#1f5c4a' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Statement evening gown designed with a sculpted bodice and subtle shimmer for cocktail nights and receptions.',
  },
  {
    id: 6,
    title: 'Linen Breeze Co-ord Set',
    category: 'Co-ords',
    price: 2199,
    oldPrice: 2199,
    rating: 4.8,
    reviews: 87,
    badge: 'New',
    badgeType: 'new',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85',
    colors: [
      { name: 'Sand', hex: '#c8b29b' },
      { name: 'Olive', hex: '#6c7356' },
      { name: 'White', hex: '#f5f5f2' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Relaxed two-piece linen blend co-ord featuring a cropped button shirt and wide-leg high-rise trousers.',
  },
  {
    id: 7,
    title: 'Blush Chiffon Tiered Dress',
    category: 'Dresses',
    price: 1699,
    oldPrice: 2299,
    rating: 4.6,
    reviews: 74,
    badge: '26% Off',
    badgeType: 'sale',
    img: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=700&q=85',
    colors: [
      { name: 'Blush', hex: '#e2a3a0' },
      { name: 'Sky', hex: '#9ebad1' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Romantic tiered chiffon dress with soft lining and a square neckline for effortless daytime elegance.',
  },
  {
    id: 8,
    title: 'Terracotta Silk Kurta Set',
    category: 'Ethnic',
    price: 2799,
    oldPrice: 3699,
    rating: 4.8,
    reviews: 112,
    badge: 'Trending',
    badgeType: 'sale',
    img: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=700&q=85',
    colors: [
      { name: 'Terracotta', hex: '#b85d43' },
      { name: 'Mustard', hex: '#c79a3a' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Chanderi silk blend straight kurta paired with tapered trousers and a delicate printed dupatta.',
  },
  {
    id: 9,
    title: 'Pearl Organza Festive Saree',
    category: 'Sarees',
    price: 3599,
    oldPrice: 4899,
    rating: 4.9,
    reviews: 156,
    badge: 'Limited',
    badgeType: 'sale',
    img: 'https://images.unsplash.com/photo-1609748340041-f5d61e061ebc?auto=format&fit=crop&w=700&q=85',
    colors: [
      { name: 'Pearl Ivory', hex: '#efeae2' },
      { name: 'Dusty Rose', hex: '#c98d8b' },
    ],
    sizes: ['Free Size'],
    description: 'Featherlight organza saree accented with delicate pearl edging for modern weddings and daytime festivities.',
  },
  {
    id: 10,
    title: 'Tailored Blazer Co-ord Set',
    category: 'Co-ords',
    price: 2999,
    oldPrice: 3999,
    rating: 4.7,
    reviews: 63,
    badge: '25% Off',
    badgeType: 'sale',
    img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=700&q=85',
    colors: [
      { name: 'Espresso', hex: '#4a352d' },
      { name: 'Charcoal', hex: '#3a3a3d' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Power dressing made effortless: structured cropped blazer and pleated wide-leg trousers in breathable suiting fabric.',
  },
  {
    id: 11,
    title: 'Velvet Cocktail Mini Dress',
    category: 'Partywear',
    price: 2699,
    oldPrice: 2699,
    rating: 4.8,
    reviews: 91,
    badge: 'New',
    badgeType: 'new',
    img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=85',
    colors: [
      { name: 'Wine', hex: '#6e2135' },
      { name: 'Black', hex: '#1c1a1c' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Plush velvet mini dress with ruched detailing that catches the light beautifully for evening parties.',
  },
  {
    id: 12,
    title: 'Golden Marigold Party Gown',
    category: 'Partywear',
    price: 4199,
    oldPrice: 5799,
    rating: 4.9,
    reviews: 128,
    badge: '28% Off',
    badgeType: 'sale',
    img: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=700&q=85',
    colors: [
      { name: 'Marigold', hex: '#d48b28' },
      { name: 'Coral', hex: '#d96b59' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Flowing celebration gown with delicate pleats and a radiant satin sheen designed for unforgettable entrances.',
  },
];

// State
const state = {
  filter: 'all',
  sort: 'featured',
  search: '',
  cart: JSON.parse(localStorage.getItem('meenu_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('meenu_wishlist') || '[]'),
  promoApplied: false,
  activeProduct: null,
  selectedColor: '',
  selectedSize: '',
};

// Format INR
const formatINR = (num) => `₹${num.toLocaleString('en-IN')}`;
const getDiscountPct = (price, oldPrice) =>
  oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;

// Toast Helper
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// Persistence
function saveState() {
  localStorage.setItem('meenu_cart', JSON.stringify(state.cart));
  localStorage.setItem('meenu_wishlist', JSON.stringify(state.wishlist));
}

// Render Category Stories
function renderCategoryStories() {
  const container = document.getElementById('categoryStories');
  container.innerHTML = CATEGORIES.map(
    (cat) => `
    <button class="story-card" data-story-cat="${cat.name}">
      <div class="story-ring">
        <img src="${cat.img}" alt="${cat.label}" loading="lazy" />
      </div>
      <span>${cat.label}</span>
    </button>
  `
  ).join('');

  container.querySelectorAll('.story-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      setCategoryFilter(btn.dataset.storyCat, true);
    });
  });
}

// Filter & Sort Products
function getFilteredProducts() {
  let list = [...PRODUCTS];

  if (state.filter === 'sale') {
    list = list.filter((p) => p.oldPrice > p.price);
  } else if (state.filter !== 'all') {
    list = list.filter((p) => p.category === state.filter);
  }

  if (state.search.trim()) {
    const q = state.search.toLowerCase().trim();
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  switch (state.sort) {
    case 'price-asc':
      list.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      list.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      list.sort((a, b) => b.rating - a.rating);
      break;
    case 'discount':
      list.sort((a, b) => getDiscountPct(b.price, b.oldPrice) - getDiscountPct(a.price, a.oldPrice));
      break;
    default:
      break;
  }

  return list;
}

// Render Product Grid
function renderProducts() {
  const grid = document.getElementById('productGrid');
  const emptyState = document.getElementById('emptyState');
  const countEl = document.getElementById('catalogCount');
  const titleEl = document.getElementById('catalogTitle');

  const items = getFilteredProducts();

  const titleMap = {
    all: 'All Collections',
    sale: 'Festive Sale Picks',
    Dresses: 'Dresses',
    Ethnic: 'Ethnic Wear',
    Sarees: 'Sarees',
    'Co-ords': 'Co-ord Sets',
    Partywear: 'Partywear',
  };
  titleEl.textContent = state.search.trim()
    ? `Results for "${state.search.trim()}"`
    : titleMap[state.filter] || 'All Collections';
  countEl.textContent = `Showing ${items.length} ${items.length === 1 ? 'style' : 'styles'}`;

  if (items.length === 0) {
    grid.innerHTML = '';
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  grid.innerHTML = items
    .map((p) => {
      const pct = getDiscountPct(p.price, p.oldPrice);
      const isWished = state.wishlist.includes(p.id);
      return `
      <article class="product-card" data-id="${p.id}">
        <div class="product-media" data-open-modal="${p.id}">
          <img src="${p.img}" alt="${p.title}" loading="lazy" />
          <div class="product-badges">
            ${p.badge ? `<span class="p-badge ${p.badgeType}">${p.badge}</span>` : ''}
          </div>
          <button class="wish-btn ${isWished ? 'active' : ''}" data-wish="${p.id}" aria-label="Save ${p.title}">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          <button class="quick-add-btn" data-quick-add="${p.id}">+ Quick Add</button>
        </div>
        <div class="product-info">
          <div class="product-meta">
            <span>${p.category}</span>
            <span class="rating-pill">★ ${p.rating}</span>
          </div>
          <h3 class="product-title" data-open-modal="${p.id}">${p.title}</h3>
          <div class="price-row">
            <span class="price-current">${formatINR(p.price)}</span>
            ${pct > 0 ? `<span class="price-old">${formatINR(p.oldPrice)}</span><span class="discount-tag">${pct}% off</span>` : ''}
          </div>
        </div>
      </article>
    `;
    })
    .join('');

  // Bind product card events
  grid.querySelectorAll('[data-open-modal]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-wish]') || e.target.closest('[data-quick-add]')) return;
      openProductModal(Number(el.dataset.openModal));
    });
  });

  grid.querySelectorAll('[data-wish]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWishlist(Number(btn.dataset.wish));
    });
  });

  grid.querySelectorAll('[data-quick-add]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const prod = PRODUCTS.find((p) => p.id === Number(btn.dataset.quickAdd));
      if (prod) {
        addToCart(prod, prod.colors[0].name, prod.sizes[0]);
      }
    });
  });
}

// Category Filtering Helper
function setCategoryFilter(filter, scrollToCatalog = false) {
  state.filter = filter;
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.filter === filter);
  });
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.classList.toggle('active', link.dataset.category === filter);
  });
  renderProducts();
  if (scrollToCatalog) {
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  }
}

// Wishlist Logic
function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  const prod = PRODUCTS.find((p) => p.id === productId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast(`Removed from Saved`);
  } else {
    state.wishlist.push(productId);
    showToast(`Saved ${prod ? prod.title : 'item'} ♥`);
  }
  saveState();
  updateBadges();
  renderProducts();
  renderWishlistDrawer();
  if (state.activeProduct && state.activeProduct.id === productId) {
    updateModalWishlistBtn();
  }
}

function renderWishlistDrawer() {
  const container = document.getElementById('wishlistItemsContainer');
  const countHeader = document.getElementById('wishlistHeaderCount');
  countHeader.textContent = `(${state.wishlist.length})`;

  if (state.wishlist.length === 0) {
    container.innerHTML = `
      <div class="drawer-empty">
        <p class="empty-icon">♡</p>
        <h4>Your wishlist is empty</h4>
        <p class="muted">Tap the heart on any dress to save it for later.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.wishlist
    .map((id) => {
      const p = PRODUCTS.find((item) => item.id === id);
      if (!p) return '';
      return `
      <div class="cart-item">
        <img src="${p.img}" alt="${p.title}" />
        <div class="cart-item-info">
          <div class="cart-item-title">${p.title}</div>
          <div class="cart-item-meta">${p.category} · ${formatINR(p.price)}</div>
          <div class="cart-item-bottom">
            <button class="btn btn-primary btn-sm" data-move-to-bag="${p.id}">Add to Bag</button>
            <button class="remove-btn" data-remove-wish="${p.id}">Remove</button>
          </div>
        </div>
      </div>
    `;
    })
    .join('');

  container.querySelectorAll('[data-move-to-bag]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = PRODUCTS.find((item) => item.id === Number(btn.dataset.moveToBag));
      if (p) {
        addToCart(p, p.colors[0].name, p.sizes[0]);
      }
    });
  });

  container.querySelectorAll('[data-remove-wish]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleWishlist(Number(btn.dataset.removeWish));
    });
  });
}

// Cart Logic
function addToCart(product, color, size) {
  const key = `${product.id}-${color}-${size}`;
  const existing = state.cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      id: product.id,
      title: product.title,
      price: product.price,
      img: product.img,
      color,
      size,
      qty: 1,
    });
  }
  saveState();
  updateBadges();
  renderCartDrawer();
  showToast(`Added ${product.title} to your bag`);
}

function updateCartQty(key, delta) {
  const item = state.cart.find((i) => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.key !== key);
  }
  saveState();
  updateBadges();
  renderCartDrawer();
}

function removeFromCart(key) {
  state.cart = state.cart.filter((i) => i.key !== key);
  saveState();
  updateBadges();
  renderCartDrawer();
}

function renderCartDrawer() {
  const container = document.getElementById('cartItemsContainer');
  const footer = document.getElementById('cartFooter');
  const headerCount = document.getElementById('cartHeaderCount');
  const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
  headerCount.textContent = `(${totalQty})`;

  const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  // Shipping progress bar
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  document.getElementById('shippingProgressFill').style.width = `${progressPct}%`;
  document.getElementById('shippingProgressText').innerHTML =
    remaining > 0
      ? `Add <strong>${formatINR(remaining)}</strong> more for <strong>Free Shipping</strong>`
      : `🎉 You've unlocked <strong>Free Express Shipping!</strong>`;

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="drawer-empty">
        <p class="empty-icon">🛍️</p>
        <h4>Your bag is empty</h4>
        <p class="muted">Explore our latest dresses and add your favorites.</p>
        <button class="btn btn-primary btn-sm" id="emptyBagShopBtn">Start Shopping</button>
      </div>
    `;
    footer.hidden = true;
    document.getElementById('emptyBagShopBtn')?.addEventListener('click', () => {
      closeDrawer('cart');
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
    return;
  }

  footer.hidden = false;
  container.innerHTML = state.cart
    .map(
      (item) => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.title}" />
      <div class="cart-item-info">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-meta">${item.color} · Size ${item.size}</div>
        <div class="cart-item-meta"><strong>${formatINR(item.price)}</strong></div>
        <div class="cart-item-bottom">
          <div class="qty-control">
            <button data-qty-dec="${item.key}" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button data-qty-inc="${item.key}" aria-label="Increase quantity">+</button>
          </div>
          <button class="remove-btn" data-remove-cart="${item.key}">Remove</button>
        </div>
      </div>
    </div>
  `
    )
    .join('');

  container.querySelectorAll('[data-qty-dec]').forEach((btn) =>
    btn.addEventListener('click', () => updateCartQty(btn.dataset.qtyDec, -1))
  );
  container.querySelectorAll('[data-qty-inc]').forEach((btn) =>
    btn.addEventListener('click', () => updateCartQty(btn.dataset.qtyInc, 1))
  );
  container.querySelectorAll('[data-remove-cart]').forEach((btn) =>
    btn.addEventListener('click', () => removeFromCart(btn.dataset.removeCart))
  );

  // Totals
  const discount = state.promoApplied ? Math.round(subtotal * PROMO_DISCOUNT_RATE) : 0;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = subtotal - discount + shipping;

  document.getElementById('cartSubtotal').textContent = formatINR(subtotal);
  document.getElementById('discountRow').hidden = !state.promoApplied;
  document.getElementById('cartDiscount').textContent = `-${formatINR(discount)}`;
  document.getElementById('cartShipping').textContent = shipping === 0 ? 'FREE' : formatINR(shipping);
  document.getElementById('cartTotal').textContent = formatINR(total);
}

function updateBadges() {
  const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartCount').textContent = totalQty;
  document.getElementById('wishlistCount').textContent = state.wishlist.length;

  const bnBadge = document.getElementById('bnCartBadge');
  bnBadge.textContent = totalQty;
  bnBadge.hidden = totalQty === 0;
}

// Product Quick-View Modal
function openProductModal(id) {
  const prod = PRODUCTS.find((p) => p.id === id);
  if (!prod) return;
  state.activeProduct = prod;
  state.selectedColor = prod.colors[0].name;
  state.selectedSize = prod.sizes[0];

  const pct = getDiscountPct(prod.price, prod.oldPrice);
  document.getElementById('modalProductImg').src = prod.img;
  document.getElementById('modalProductImg').alt = prod.title;
  document.getElementById('modalProductCategory').textContent = prod.category;
  document.getElementById('modalProductTitle').textContent = prod.title;
  document.getElementById('modalProductRating').textContent = `★ ${prod.rating} · ${prod.reviews} verified reviews`;
  document.getElementById('modalProductPrice').textContent = formatINR(prod.price);
  document.getElementById('modalProductOldPrice').textContent = pct > 0 ? formatINR(prod.oldPrice) : '';
  document.getElementById('modalProductDiscount').textContent = pct > 0 ? `${pct}% off` : '';
  document.getElementById('modalProductDesc').textContent = prod.description;
  document.getElementById('selectedColorName').textContent = state.selectedColor;

  // Colors
  const colorsEl = document.getElementById('modalColorOptions');
  colorsEl.innerHTML = prod.colors
    .map(
      (c, i) => `
    <button class="color-swatch ${i === 0 ? 'active' : ''}" data-color="${c.name}" aria-label="${c.name}">
      <span style="background:${c.hex}"></span>
    </button>
  `
    )
    .join('');
  colorsEl.querySelectorAll('.color-swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedColor = btn.dataset.color;
      document.getElementById('selectedColorName').textContent = state.selectedColor;
      colorsEl.querySelectorAll('.color-swatch').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Sizes
  const sizesEl = document.getElementById('modalSizeOptions');
  sizesEl.innerHTML = prod.sizes
    .map(
      (s, i) => `<button class="size-btn ${i === 0 ? 'active' : ''}" data-size="${s}">${s}</button>`
    )
    .join('');
  sizesEl.querySelectorAll('.size-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedSize = btn.dataset.size;
      sizesEl.querySelectorAll('.size-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  updateModalWishlistBtn();
  document.getElementById('productModalOverlay').hidden = false;
  document.body.style.overflow = 'hidden';
}

function updateModalWishlistBtn() {
  if (!state.activeProduct) return;
  const btn = document.getElementById('modalWishlistBtn');
  const wished = state.wishlist.includes(state.activeProduct.id);
  const svg = btn.querySelector('svg');
  svg.style.fill = wished ? 'var(--accent)' : 'none';
  svg.style.stroke = wished ? 'var(--accent)' : 'currentColor';
}

function closeProductModal() {
  document.getElementById('productModalOverlay').hidden = true;
  document.body.style.overflow = '';
  state.activeProduct = null;
}

// Drawer Helpers
function openDrawer(type) {
  const map = {
    cart: ['cartDrawer', 'cartOverlay'],
    wishlist: ['wishlistDrawer', 'wishlistOverlay'],
    mobileMenu: ['mobileMenuDrawer', 'mobileMenuOverlay'],
  };
  const [drawerId, overlayId] = map[type];
  document.getElementById(overlayId).hidden = false;
  document.getElementById(drawerId).classList.add('open');
  document.getElementById(drawerId).setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeDrawer(type) {
  const map = {
    cart: ['cartDrawer', 'cartOverlay'],
    wishlist: ['wishlistDrawer', 'wishlistOverlay'],
    mobileMenu: ['mobileMenuDrawer', 'mobileMenuOverlay'],
  };
  const [drawerId, overlayId] = map[type];
  document.getElementById(overlayId).hidden = true;
  document.getElementById(drawerId).classList.remove('open');
  document.getElementById(drawerId).setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Sale Countdown Timer
function startCountdown() {
  let totalSeconds = 8 * 3600 + 42 * 60 + 19;
  const hEl = document.getElementById('cdHours');
  const mEl = document.getElementById('cdMins');
  const sEl = document.getElementById('cdSecs');
  const pad = (n) => String(n).padStart(2, '0');

  setInterval(() => {
    totalSeconds = totalSeconds > 0 ? totalSeconds - 1 : 8 * 3600;
    hEl.textContent = pad(Math.floor(totalSeconds / 3600));
    mEl.textContent = pad(Math.floor((totalSeconds % 3600) / 60));
    sEl.textContent = pad(totalSeconds % 60);
  }, 1000);
}

// Init Events
function initEvents() {
  // Desktop nav & mobile nav links
  document.querySelectorAll('.nav-link, .mobile-nav-link, [data-footer-cat]').forEach((link) => {
    link.addEventListener('click', () => {
      const cat = link.dataset.category || link.dataset.footerCat;
      if (cat) {
        setCategoryFilter(cat, true);
        closeDrawer('mobileMenu');
      }
    });
  });

  // Filter chips
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => setCategoryFilter(chip.dataset.filter, false));
  });

  // Sort select
  document.getElementById('sortSelect').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  // Sale CTA
  document.getElementById('shopSaleBtn').addEventListener('click', () => {
    setCategoryFilter('sale', true);
  });

  // View all categories
  document.getElementById('viewAllCategories').addEventListener('click', () => {
    setCategoryFilter('all', true);
  });

  // Reset filters
  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    state.search = '';
    document.getElementById('searchInput').value = '';
    document.getElementById('searchClearBtn').hidden = true;
    setCategoryFilter('all', false);
  });

  // Search panel
  const searchPanel = document.getElementById('searchPanel');
  const searchInput = document.getElementById('searchInput');
  const searchClear = document.getElementById('searchClearBtn');

  const toggleSearch = (open) => {
    searchPanel.hidden = !open;
    if (open) searchInput.focus();
  };

  document.getElementById('searchToggleBtn').addEventListener('click', () =>
    toggleSearch(searchPanel.hidden)
  );
  document.getElementById('bnSearch').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toggleSearch(true);
  });
  document.getElementById('searchCloseBtn').addEventListener('click', () => toggleSearch(false));

  searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    searchClear.hidden = !state.search;
    renderProducts();
    if (state.search.trim().length > 1) {
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    }
  });

  searchClear.addEventListener('click', () => {
    state.search = '';
    searchInput.value = '';
    searchClear.hidden = true;
    renderProducts();
  });

  // Drawers
  document.getElementById('cartBtn').addEventListener('click', () => openDrawer('cart'));
  document.getElementById('bnBag').addEventListener('click', () => openDrawer('cart'));
  document.getElementById('cartCloseBtn').addEventListener('click', () => closeDrawer('cart'));
  document.getElementById('cartOverlay').addEventListener('click', () => closeDrawer('cart'));

  document.getElementById('wishlistBtn').addEventListener('click', () => openDrawer('wishlist'));
  document.getElementById('bnWishlist').addEventListener('click', () => openDrawer('wishlist'));
  document.getElementById('wishlistCloseBtn').addEventListener('click', () => closeDrawer('wishlist'));
  document.getElementById('wishlistOverlay').addEventListener('click', () => closeDrawer('wishlist'));

  document.getElementById('mobileMenuBtn').addEventListener('click', () => openDrawer('mobileMenu'));
  document.getElementById('mobileMenuCloseBtn').addEventListener('click', () => closeDrawer('mobileMenu'));
  document.getElementById('mobileMenuOverlay').addEventListener('click', () => closeDrawer('mobileMenu'));

  // Modal
  document.getElementById('modalCloseBtn').addEventListener('click', closeProductModal);
  document.getElementById('productModalOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'productModalOverlay') closeProductModal();
  });
  document.getElementById('modalAddToBagBtn').addEventListener('click', () => {
    if (state.activeProduct) {
      addToCart(state.activeProduct, state.selectedColor, state.selectedSize);
      closeProductModal();
      openDrawer('cart');
    }
  });
  document.getElementById('modalWishlistBtn').addEventListener('click', () => {
    if (state.activeProduct) toggleWishlist(state.activeProduct.id);
  });

  // Promo code
  document.getElementById('applyPromoBtn').addEventListener('click', () => {
    const code = document.getElementById('promoCodeInput').value.trim().toUpperCase();
    const feedback = document.getElementById('promoFeedback');
    feedback.hidden = false;
    if (code === PROMO_CODE) {
      state.promoApplied = true;
      feedback.classList.remove('error');
      feedback.textContent = '✓ MEENU10 applied — 10% off your order!';
      renderCartDrawer();
    } else {
      state.promoApplied = false;
      feedback.classList.add('error');
      feedback.textContent = 'Invalid code. Try MEENU10.';
      renderCartDrawer();
    }
  });

  // Checkout simulation
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    const orderNo = `MC${Math.floor(100000 + Math.random() * 900000)}`;
    state.cart = [];
    state.promoApplied = false;
    saveState();
    updateBadges();
    renderCartDrawer();
    closeDrawer('cart');
    showToast(`Order #${orderNo} placed! Thank you for shopping with Meenu's Clothing.`);
  });

  // Newsletter
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    showToast(`Welcome to Meenu's Club, ${emailInput.value}! Use MEENU10 for 10% off.`);
    emailInput.value = '';
  });

  // Keyboard Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeDrawer('cart');
      closeDrawer('wishlist');
      closeDrawer('mobileMenu');
    }
  });
}

// Bootstrap
renderCategoryStories();
renderProducts();
renderCartDrawer();
renderWishlistDrawer();
updateBadges();
startCountdown();
initEvents();
