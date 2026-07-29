// ==========================================================================
// Theme Management (Dark / Light Mode)
// ==========================================================================
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  // Set initial theme from localStorage or system preferences
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');

  setTheme(initialTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-bs-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-bs-theme', theme);
  localStorage.setItem('theme', theme);

  const themeIcon = document.getElementById('themeIcon');
  if (theme === 'dark') {
    themeIcon.className = 'bi bi-sun-fill';
  } else {
    themeIcon.className = 'bi bi-moon-stars-fill';
  }
}

// ==========================================================================
// Dynamic SVG Graphic Generator (Placeholder-Free Design)
// ==========================================================================
function getProductSVG(type, width = "100%", height = "100%") {
  let innerContent = '';
  if (type === 'keyboard-cyberboard') {
    innerContent = `
      <!-- Keyboard Frame -->
      <rect x="20" y="50" width="160" height="90" rx="10" fill="url(#cyberGrad)" stroke="#00f0ff" stroke-width="2" />
      <rect x="30" y="60" width="140" height="50" rx="4" fill="#0f172a" />
      <!-- LED Matrix -->
      <rect x="30" y="118" width="140" height="12" rx="2" fill="#ff007f" opacity="0.8" filter="url(#neonGlow)" />
      <!-- Keys -->
      <g fill="#334155" stroke="#00f0ff" stroke-width="0.5">
        <rect x="35" y="65" width="15" height="10" rx="1" />
        <rect x="55" y="65" width="15" height="10" rx="1" />
        <rect x="75" y="65" width="15" height="10" rx="1" />
        <rect x="95" y="65" width="15" height="10" rx="1" />
        <rect x="115" y="65" width="15" height="10" rx="1" fill="#ff007f" />
        <rect x="135" y="65" width="15" height="10" rx="1" />
        <rect x="155" y="65" width="10" height="10" rx="1" />
        
        <rect x="35" y="80" width="12" height="10" rx="1" />
        <rect x="52" y="80" width="15" height="10" rx="1" />
        <rect x="72" y="80" width="15" height="10" rx="1" />
        <rect x="92" y="80" width="15" height="10" rx="1" />
        <rect x="112" y="80" width="15" height="10" rx="1" />
        <rect x="132" y="80" width="15" height="10" rx="1" />
        <rect x="152" y="80" width="13" height="10" rx="1" />
        
        <rect x="35" y="95" width="18" height="10" rx="1" />
        <rect x="58" y="95" width="80" height="10" rx="1" fill="#00f0ff" />
        <rect x="143" y="95" width="22" height="10" rx="1" />
      </g>
    `;
  } else if (type === 'keycaps-neonpulse') {
    innerContent = `
      <!-- Keycap 1 -->
      <path d="M40 100 L60 50 L100 50 L120 100 Z" fill="url(#cyberGrad)" stroke="#ff007f" stroke-width="2" />
      <rect x="62" y="55" width="36" height="30" rx="3" fill="#1e293b" />
      <text x="80" y="78" fill="#00f0ff" font-family="'Space Grotesk', sans-serif" font-weight="bold" font-size="20" text-anchor="middle">ESC</text>
      <!-- Accent keycap keycap2 -->
      <path d="M125 110 L140 75 L170 75 L180 110 Z" fill="url(#neonPulse)" stroke="#00f0ff" stroke-width="1.5" opacity="0.8"/>
    `;
  } else if (type === 'deskmat-aeroshield') {
    innerContent = `
      <!-- Deskmat roll/surface -->
      <rect x="25" y="45" width="150" height="100" rx="8" fill="#1e293b" stroke="#ff007f" stroke-width="2" filter="url(#shadow)" />
      <!-- Stitching effect -->
      <rect x="29" y="49" width="142" height="92" rx="6" fill="none" stroke="#00f0ff" stroke-width="1" stroke-dasharray="3,3" />
      <!-- Graphics on Mat -->
      <path d="M30 110 L60 80 L90 120 L130 60 L170 120" fill="none" stroke="url(#cyberGrad)" stroke-width="3" opacity="0.6"/>
      <circle cx="130" cy="60" r="4" fill="#ff007f" />
    `;
  } else if (type === 'earbuds-sonicglide') {
    innerContent = `
      <!-- Charger case -->
      <rect x="60" y="40" width="80" height="90" rx="20" fill="#0f172a" stroke="#00f0ff" stroke-width="2" />
      <line x1="60" y1="85" x2="140" y2="85" stroke="#ff007f" stroke-width="1" />
      <!-- LED Indicator -->
      <circle cx="100" cy="105" r="3" fill="#00f0ff" filter="url(#neonGlow)"/>
      <!-- Right Bud -->
      <path d="M40 70 C40 50, 20 50, 20 70 C20 85, 35 90, 40 100" fill="none" stroke="#ff007f" stroke-width="3" />
      <circle cx="40" cy="70" r="8" fill="url(#cyberGrad)" />
    `;
  } else if (type === 'mouse-orbittrack') {
    innerContent = `
      <!-- Mouse Body -->
      <rect x="65" y="40" width="70" height="110" rx="35" fill="url(#cyberGrad)" stroke="#00f0ff" stroke-width="2" />
      <!-- Trackball -->
      <circle cx="100" cy="70" r="16" fill="#ff007f" filter="url(#neonGlow)" />
      <circle cx="95" cy="65" r="5" fill="#ffa6c9" />
      <!-- Scroll ring border -->
      <circle cx="100" cy="70" r="20" fill="none" stroke="#00f0ff" stroke-width="1" />
      <line x1="100" y1="40" x2="100" y2="54" stroke="#1e293b" stroke-width="2" />
    `;
  } else if (type === 'macropad-macrodeck') {
    innerContent = `
      <!-- Pad body -->
      <rect x="50" y="45" width="100" height="110" rx="10" fill="#0f172a" stroke="#ff007f" stroke-width="2" />
      <!-- Small OLED Screen -->
      <rect x="60" y="55" width="80" height="20" rx="3" fill="#000" stroke="#00f0ff" stroke-width="1" />
      <text x="65" y="69" fill="#00f0ff" font-family="'Space Grotesk', sans-serif" font-size="9" font-weight="bold">STATS: OK</text>
      <!-- Buttons grid -->
      <g fill="#1e293b" stroke="#ff007f" stroke-width="0.5">
        <rect x="60" y="85" width="20" height="15" rx="2" />
        <rect x="90" y="85" width="20" height="15" rx="2" />
        <rect x="120" y="85" width="20" height="15" rx="2" />
        <rect x="60" y="105" width="20" height="15" rx="2" fill="#00f0ff" />
        <rect x="90" y="105" width="20" height="15" rx="2" />
        <rect x="120" y="105" width="20" height="15" rx="2" />
        <rect x="60" y="125" width="20" height="15" rx="2" />
        <rect x="90" y="125" width="20" height="15" rx="2" />
        <rect x="120" y="125" width="20" height="15" rx="2" fill="#ff007f" />
      </g>
    `;
  } else if (type === 'lamp-luminalight') {
    innerContent = `
      <!-- Lamp stand -->
      <rect x="96" y="80" width="8" height="70" fill="#334155" />
      <ellipse cx="100" cy="150" rx="25" ry="5" fill="#1e293b" stroke="#ff007f" />
      <!-- Light Bar -->
      <rect x="30" y="50" width="140" height="10" rx="3" fill="#0f172a" stroke="#00f0ff" stroke-width="1.5" />
      <rect x="32" y="60" width="136" height="5" rx="1" fill="#fff" filter="url(#neonGlow)" opacity="0.9" />
    `;
  } else if (type === 'cable-coppercore') {
    innerContent = `
      <!-- Aviator connector -->
      <rect x="85" y="80" width="30" height="20" rx="4" fill="#64748b" stroke="#00f0ff" stroke-width="1" />
      <circle cx="100" cy="90" r="4" fill="#ff007f" />
      <!-- Coiled cables -->
      <path d="M20 70 Q30 50, 40 70 T60 70 T80 70 T100 70 L85 90" fill="none" stroke="url(#cyberGrad)" stroke-width="4" stroke-linecap="round"/>
      <path d="M115 90 L130 90 Q150 90, 160 110 T180 130" fill="none" stroke="url(#cyberGrad)" stroke-width="4" stroke-linecap="round"/>
    `;
  } else if (type === 'macbook-pro-16-inch-m4-pro') {
    innerContent = `
      <!-- MacBook Lid -->
      <rect x="30" y="30" width="140" height="95" rx="8" fill="#c0c0c8" stroke="#888" stroke-width="1.5" />
      <!-- Screen bezel -->
      <rect x="35" y="35" width="130" height="85" rx="5" fill="#0c111d" />
      <!-- Screen glow content -->
      <rect x="40" y="40" width="120" height="75" rx="3" fill="#0b0f19" />
      <!-- Simulated UI on screen -->
      <rect x="45" y="45" width="110" height="10" rx="2" fill="#1e293b" />
      <rect x="45" y="45" width="22" height="10" rx="2" fill="#00f0ff" opacity="0.7" />
      <rect x="45" y="60" width="75" height="4" rx="1" fill="#334155" />
      <rect x="45" y="68" width="55" height="4" rx="1" fill="#334155" />
      <rect x="45" y="76" width="90" height="4" rx="1" fill="#334155" />
      <rect x="45" y="84" width="40" height="4" rx="1" fill="#ff007f" opacity="0.7" />
      <!-- Apple logo on lid -->
      <circle cx="100" cy="78" r="8" fill="#888" opacity="0.4" />
      <!-- MacBook Base/Body -->
      <rect x="22" y="125" width="156" height="40" rx="6" fill="#c0c0c8" stroke="#888" stroke-width="1" />
      <!-- Keyboard area -->
      <rect x="35" y="130" width="130" height="28" rx="3" fill="#b0b0b8" />
      <!-- Touchpad -->
      <rect x="78" y="133" width="44" height="18" rx="3" fill="#aaaaB2" stroke="#999" stroke-width="0.5" />
      <!-- Key rows suggestion -->
      <g fill="#999" opacity="0.5">
        <rect x="38" y="133" width="6" height="5" rx="1" /><rect x="47" y="133" width="6" height="5" rx="1" />
        <rect x="56" y="133" width="6" height="5" rx="1" /><rect x="65" y="133" width="6" height="5" rx="1" />
        <rect x="38" y="141" width="6" height="5" rx="1" /><rect x="47" y="141" width="6" height="5" rx="1" />
        <rect x="56" y="141" width="6" height="5" rx="1" /><rect x="65" y="141" width="6" height="5" rx="1" />
        <rect x="155" y="133" width="6" height="5" rx="1" /><rect x="147" y="133" width="5" height="5" rx="1" />
        <rect x="155" y="141" width="6" height="5" rx="1" /><rect x="147" y="141" width="5" height="5" rx="1" />
      </g>
      <!-- M4 Pro badge label -->
      <rect x="155" y="150" width="18" height="8" rx="2" fill="url(#cyberGrad)" opacity="0.85" />
      <text x="164" y="157" fill="#000" font-size="5" font-weight="bold" text-anchor="middle" font-family="'Space Grotesk',sans-serif">M4</text>
    `;
  } else {
    innerContent = `<circle cx="100" cy="100" r="40" fill="url(#cyberGrad)" />`;
  }

  return `
    <svg viewBox="0 0 200 200" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" class="img-fluid">
      <defs>
        <!-- Gradients -->
        <linearGradient id="cyberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#00f0ff" />
          <stop offset="100%" stop-color="#ff007f" />
        </linearGradient>
        <linearGradient id="neonPulse" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#ff007f" />
          <stop offset="100%" stop-color="#3b0066" />
        </linearGradient>
        <!-- Glow Filter -->
        <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <!-- Shadow Filter -->
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" flood-opacity="0.5"/>
        </filter>
      </defs>
      <!-- Dark backdrop inside card -->
      <rect width="200" height="200" fill="#0c111d" rx="12" />
      <!-- Decorative Grid Lines -->
      <g stroke="rgba(255,255,255,0.03)" stroke-width="1">
        <line x1="0" y1="40" x2="200" y2="40" />
        <line x1="0" y1="80" x2="200" y2="80" />
        <line x1="0" y1="120" x2="200" y2="120" />
        <line x1="0" y1="160" x2="200" y2="160" />
        <line x1="40" y1="0" x2="40" y2="200" />
        <line x1="80" y1="0" x2="80" y2="200" />
        <line x1="120" y1="0" x2="120" y2="200" />
        <line x1="160" y1="0" x2="160" y2="200" />
      </g>
      ${innerContent}
    </svg>
  `;
}

// ==========================================================================
// Toast Notification Engine
// ==========================================================================
function showToast(message, type = 'success') {
  const container = document.querySelector('.toast-container');
  const toastId = 'toast-' + Date.now();
  const icon = type === 'success' ? 'bi-check-circle-fill text-success' : 'bi-exclamation-triangle-fill text-warning';

  const toastHTML = `
    <div id="${toastId}" class="toast align-items-center border-0 glass-card" role="alert" aria-live="assertive" aria-atomic="true">
      <div class="d-flex">
        <div class="toast-body d-flex align-items-center gap-2">
          <i class="bi ${icon}"></i>
          <span>${message}</span>
        </div>
        <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    </div>
  `;

  container.insertAdjacentHTML('beforeend', toastHTML);
  const toastEl = document.getElementById(toastId);
  const bsToast = new bootstrap.Toast(toastEl, { delay: 3000 });
  bsToast.show();

  // Remove toast from DOM after hidden
  toastEl.addEventListener('hidden.bs.toast', () => {
    toastEl.remove();
  });
}

// ==========================================================================
// Stock Persistence System
// ==========================================================================
function getStoredProducts() {
  const stored = localStorage.getItem('products');
  if (!stored) {
    localStorage.setItem('products', JSON.stringify(PRODUCTS));
    return PRODUCTS;
  }
  return JSON.parse(stored);
}

function updateStoredProductStock(id, newStock) {
  const products = getStoredProducts();
  const product = products.find(p => p.id === id);
  if (product) {
    product.stock = newStock;
    localStorage.setItem('products', JSON.stringify(products));
  }
}

// ==========================================================================
// Drop Countdown Timer Logic
// ==========================================================================
let dropLive = false;

function initCountdown() {
  let targetTime = localStorage.getItem('dropTargetTime');

  if (!targetTime) {
    // If no target time is stored, set it to 15 seconds from the first load of the page.
    const newTarget = new Date(Date.now() + 15 * 1000).toISOString();
    localStorage.setItem('dropTargetTime', newTarget);
    targetTime = newTarget;
  }

  const hVal = document.getElementById('timer-hours');
  const mVal = document.getElementById('timer-minutes');
  const sVal = document.getElementById('timer-seconds');
  const statusEl = document.getElementById('countdown-status');

  const timer = setInterval(() => {
    const diff = new Date(targetTime) - new Date();

    if (diff <= 0) {
      clearInterval(timer);
      hVal.textContent = "00";
      mVal.textContent = "00";
      sVal.textContent = "00";
      statusEl.textContent = "DROP IS LIVE";
      statusEl.className = "mt-3 text-success fw-bold tracking-widest text-uppercase";
      dropLive = true;
      renderProductsGrid();
      return;
    }

    const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');

    hVal.textContent = h;
    mVal.textContent = m;
    sVal.textContent = s;
    statusEl.textContent = "LOCKOUT ACTIVE";
    dropLive = false;
  }, 1000);
}

// ==========================================================================
// Wishlist Logic
// ==========================================================================
function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem('wishlist')) || [];
  } catch {
    return [];
  }
}

function toggleWishlist(id) {
  const wishlist = getWishlist();
  const index = wishlist.indexOf(id);

  if (index === -1) {
    wishlist.push(id);
    showToast("Added to Wishlist", "success");
  } else {
    wishlist.splice(index, 1);
    showToast("Removed from Wishlist", "warning");
  }

  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistUI();
  renderProductsGrid();
}

function updateWishlistUI() {
  const wishlist = getWishlist();
  const countBadge = document.getElementById('wishlistCount');
  countBadge.textContent = wishlist.length;

  const listContainer = document.getElementById('wishlistItems');
  const emptyState = document.getElementById('wishlistEmptyState');

  listContainer.innerHTML = '';

  if (wishlist.length === 0) {
    emptyState.classList.remove('d-none');
    return;
  }

  emptyState.classList.add('d-none');
  const products = getStoredProducts();

  wishlist.forEach(id => {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const itemHTML = `
      <div class="list-group-item bg-transparent d-flex justify-content-between align-items-center border-0 border-bottom border-secondary-subtle py-3 px-0">
        <div class="d-flex align-items-center gap-3">
          <div style="width: 50px; height: 50px;">
            ${getProductSVG(product.image)}
          </div>
          <div>
            <h6 class="mb-0 fw-bold">${product.name}</h6>
            <small class="text-muted">Rs ${product.price.toLocaleString()}</small>
          </div>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-cyber btn-sm" onclick="handleAddToCartFromWishlist(${product.id})">Add to Cart</button>
          <button class="btn btn-outline-cyber btn-sm" onclick="toggleWishlist(${product.id})"><i class="bi bi-trash"></i></button>
        </div>
      </div>
    `;
    listContainer.insertAdjacentHTML('beforeend', itemHTML);
  });
}

function handleAddToCartFromWishlist(id) {
  addToCart(id);
  // Hide the wishlist modal
  const modalEl = document.getElementById('wishlistModal');
  const bsModal = bootstrap.Modal.getInstance(modalEl);
  if (bsModal) {
    bsModal.hide();
  }
}

// ==========================================================================
// Combined Filtering & Sorting UI & Rendering
// ==========================================================================
function getFilters() {
  const query = document.getElementById('search').value.toLowerCase().trim();
  const category = document.getElementById('categoryFilter').value;
  const maxPrice = Number(document.getElementById('priceFilter').value);
  const sort = document.getElementById('sortSelect').value;

  return { query, category, maxPrice, sort };
}

function renderProductsGrid() {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';

  const products = getStoredProducts();
  const wishlist = getWishlist();
  const { query, category, maxPrice, sort } = getFilters();

  // 1. Filter
  let filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query);
    const matchesCategory = category === 'all' || p.category === category;
    const matchesPrice = p.price <= maxPrice;
    return matchesSearch && matchesCategory && matchesPrice;
  });

  // 2. Sort
  if (sort === 'low-high') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === 'high-low') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  // 3. Render
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-12 text-center py-5">
        <i class="bi bi-search display-3 text-muted mb-3 d-block"></i>
        <h5 class="text-muted">No matching hardware drops found.</h5>
        <p class="text-muted small">Try broadening your search or modifying filter criteria.</p>
      </div>
    `;
    updateFilterBadges();
    return;
  }

  filtered.forEach(p => {
    const isSoldOut = p.stock === 0;
    const isWishlisted = wishlist.includes(p.id);
    const badgeHTML = isSoldOut
      ? `<span class="badge product-badge-soldout">SOLD OUT</span>`
      : (p.stock <= 3 ? `<span class="badge product-badge-stock">ONLY ${p.stock} LEFT</span>` : '');

    const btnText = !dropLive
      ? 'DROP LOCK'
      : (isSoldOut ? 'Sold Out' : 'Add to Cart');

    const btnDisabled = !dropLive || isSoldOut ? 'disabled' : '';

    const cardHTML = `
      <div class="col">
        <div class="card h-100 glass-card product-card">
          <div class="card-img-wrapper" style="cursor: pointer;" onclick="openProductModal(${p.id})">
            ${getProductSVG(p.image)}
            ${badgeHTML}
            <button class="product-wishlist-btn ${isWishlisted ? 'active' : ''}" 
                    onclick="event.stopPropagation(); toggleWishlist(${p.id});" 
                    title="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}">
              <i class="bi ${isWishlisted ? 'bi-heart-fill' : 'bi-heart'}"></i>
            </button>
          </div>
          <div class="card-body d-flex flex-column justify-content-between p-3">
            <div>
              <div class="d-flex justify-content-between align-items-start mb-2">
                <h6 class="card-title mb-0 fw-bold" style="cursor: pointer;" onclick="openProductModal(${p.id})">${p.name}</h6>
                <span class="badge bg-secondary-subtle text-muted" style="font-size:0.7rem;">${p.category}</span>
              </div>
              <p class="text-muted small mb-2 line-clamp-2">${p.description}</p>
            </div>
            
            <div class="mt-3">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <span class="fw-bold fs-6 text-cyber-accent">Rs ${p.price.toLocaleString()}</span>
                <span class="small text-muted"><i class="bi bi-star-fill text-warning me-1"></i>${p.rating}</span>
              </div>
              <button class="btn btn-cyber w-100 py-2 d-flex align-items-center justify-content-center gap-2" 
                      data-id="${p.id}" ${btnDisabled}>
                <i class="bi bi-cart-plus"></i> ${btnText}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    grid.insertAdjacentHTML('beforeend', cardHTML);
  });

  updateFilterBadges();
}

function updateFilterBadges() {
  const badgesContainer = document.getElementById('activeFilters');
  badgesContainer.innerHTML = '';

  const { query, category, maxPrice, sort } = getFilters();
  let hasActiveFilter = false;

  if (query) {
    hasActiveFilter = true;
    badgesContainer.insertAdjacentHTML('beforeend', `
      <span class="badge bg-secondary text-light d-flex align-items-center gap-1">
        Search: "${query}" <i class="bi bi-x-circle-fill" style="cursor:pointer;" onclick="clearFilter('search')"></i>
      </span>
    `);
  }

  if (category !== 'all') {
    hasActiveFilter = true;
    badgesContainer.insertAdjacentHTML('beforeend', `
      <span class="badge bg-secondary text-light d-flex align-items-center gap-1">
        Category: ${category} <i class="bi bi-x-circle-fill" style="cursor:pointer;" onclick="clearFilter('category')"></i>
      </span>
    `);
  }

  if (maxPrice < 1000000) {
    hasActiveFilter = true;
    badgesContainer.insertAdjacentHTML('beforeend', `
      <span class="badge bg-secondary text-light d-flex align-items-center gap-1">
        Max Price: Rs ${maxPrice.toLocaleString()} <i class="bi bi-x-circle-fill" style="cursor:pointer;" onclick="clearFilter('price')"></i>
      </span>
    `);
  }

  if (hasActiveFilter) {
    badgesContainer.insertAdjacentHTML('beforeend', `
      <button class="btn btn-link btn-sm text-decoration-none text-cyber-accent p-0 ms-2" onclick="clearAllFilters()">Clear All</button>
    `);
  }
}

function clearFilter(type) {
  if (type === 'search') {
    document.getElementById('search').value = '';
  } else if (type === 'category') {
    document.getElementById('categoryFilter').value = 'all';
  } else if (type === 'price') {
    document.getElementById('priceFilter').value = '35000';
    document.getElementById('priceVal').textContent = 'Rs 35,000';
  }
  renderProductsGrid();
}

function clearAllFilters() {
  document.getElementById('search').value = '';
  document.getElementById('categoryFilter').value = 'all';
  document.getElementById('priceFilter').value = '1000000';
  document.getElementById('priceVal').textContent = 'Rs 1,000,000';
  document.getElementById('sortSelect').value = 'default';
  renderProductsGrid();
}

// ==========================================================================
// Product Modal Population
// ==========================================================================
let currentModalProductId = null;

function openProductModal(id) {
  const products = getStoredProducts();
  const wishlist = getWishlist();
  const product = products.find(p => p.id === id);
  if (!product) return;

  currentModalProductId = id;

  // Fill text details
  document.getElementById('modalTitle').textContent = product.name;
  document.getElementById('modalCategory').textContent = product.category;
  document.getElementById('modalDesc').textContent = product.description;
  document.getElementById('modalPrice').textContent = 'Rs ' + product.price.toLocaleString();

  // Image container
  const imgContainer = document.getElementById('modalImageContainer');
  imgContainer.innerHTML = getProductSVG(product.image, "100%", "100%");

  // Stars & Rating
  const starsContainer = document.getElementById('modalRatingStars');
  starsContainer.innerHTML = '';
  const fullStars = Math.floor(product.rating);
  const hasHalf = product.rating % 1 !== 0;
  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      starsContainer.innerHTML += '<i class="bi bi-star-fill"></i> ';
    } else if (i === fullStars && hasHalf) {
      starsContainer.innerHTML += '<i class="bi bi-star-half"></i> ';
    } else {
      starsContainer.innerHTML += '<i class="bi bi-star"></i> ';
    }
  }
  document.getElementById('modalRatingVal').textContent = `(${product.rating})`;

  // Stock Availability Indicator
  const stockBadge = document.getElementById('modalStockStatus');
  const btnAdd = document.getElementById('modalAddToCart');

  if (product.stock === 0) {
    stockBadge.textContent = 'Sold Out';
    stockBadge.className = 'badge bg-danger-subtle text-danger';
    btnAdd.disabled = true;
    btnAdd.textContent = 'Sold Out';
  } else {
    stockBadge.textContent = `${product.stock} units left`;
    stockBadge.className = product.stock <= 3 ? 'badge bg-warning-subtle text-warning' : 'badge bg-success-subtle text-success';

    if (!dropLive) {
      btnAdd.disabled = true;
      btnAdd.textContent = 'Drop Locked';
    } else {
      btnAdd.disabled = false;
      btnAdd.textContent = 'Add to Cart';
    }
  }

  // Wishlist Heart Icon inside Modal
  const isWishlisted = wishlist.includes(id);
  const heartBtn = document.getElementById('modalWishlistToggle');
  heartBtn.innerHTML = `<i class="bi ${isWishlisted ? 'bi-heart-fill text-danger' : 'bi-heart'}"></i>`;

  // Show modal
  const modalEl = document.getElementById('productModal');
  const bsModal = new bootstrap.Modal(modalEl);
  bsModal.show();
}

// ==========================================================================
// Persistent Shopping Cart & Coupons
// ==========================================================================
let cart = [];
let appliedCoupon = null;

function getCart() {
  try {
    return JSON.parse(localStorage.getItem('cart')) || [];
  } catch {
    return [];
  }
}

function saveCart(newCart) {
  localStorage.setItem('cart', JSON.stringify(newCart));
  updateCartUI();
}

function addToCart(id) {
  if (!dropLive) {
    showToast("Drop is currently locked!", "warning");
    return;
  }

  const products = getStoredProducts();
  const product = products.find(p => p.id === id);
  if (!product || product.stock <= 0) {
    showToast("Product is sold out!", "warning");
    return;
  }

  // Deduct stock
  product.stock--;
  updateStoredProductStock(product.id, product.stock);

  // Insert to cart
  const cartItems = getCart();
  const existing = cartItems.find(item => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cartItems.push({ id, qty: 1 });
  }

  saveCart(cartItems);
  renderProductsGrid();
  showToast(`${product.name} added to cart!`, "success");

  // Sync the detail modal if it's currently open
  const modalEl = document.getElementById('productModal');
  if (modalEl && modalEl.classList.contains('show') && currentModalProductId === id) {
    // Re-populate open modal with updated stock/actions
    openProductModal(id);
  }
}

function updateCartUI() {
  const cartItems = getCart();
  const products = getStoredProducts();

  const badgeCount = document.getElementById('cartCount');
  const listContainer = document.getElementById('cartItems');
  const emptyState = document.getElementById('cartEmptyState');
  const summaryEl = document.getElementById('cartSummary');

  // Count total quantity
  let totalQty = 0;
  let subtotal = 0;
  listContainer.innerHTML = '';

  cartItems.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return;

    totalQty += item.qty;
    subtotal += product.price * item.qty;

    const itemHTML = `
      <li class="list-group-item bg-transparent d-flex justify-content-between align-items-center border-0 border-bottom border-secondary-subtle py-3 px-0">
        <div class="d-flex align-items-center gap-3">
          <div style="width: 50px; height: 50px;">
            ${getProductSVG(product.image)}
          </div>
          <div>
            <h6 class="mb-0 fw-bold small">${product.name}</h6>
            <small class="text-muted">Rs ${product.price.toLocaleString()} × ${item.qty}</small>
          </div>
        </div>
        <div class="d-flex flex-column align-items-end gap-2">
          <span class="small fw-bold">Rs ${(product.price * item.qty).toLocaleString()}</span>
          <div class="btn-group btn-group-sm">
            <button class="btn btn-outline-cyber p-1 px-2" onclick="changeQty(${item.id}, -1)">-</button>
            <span class="btn btn-sm border-0 bg-transparent disabled text-light">${item.qty}</span>
            <button class="btn btn-outline-cyber p-1 px-2" onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
      </li>
    `;
    listContainer.insertAdjacentHTML('beforeend', itemHTML);
  });

  badgeCount.textContent = totalQty;

  if (totalQty === 0) {
    emptyState.classList.remove('d-none');
    summaryEl.classList.add('d-none');
  } else {
    emptyState.classList.add('d-none');
    summaryEl.classList.remove('d-none');

    // Pricing calculation
    let discount = 0;
    if (appliedCoupon === 'DROP10') {
      discount = subtotal * 0.1;
      document.getElementById('discountRow').classList.remove('d-none');
      document.getElementById('cartDiscount').textContent = `-Rs ${discount.toLocaleString()}`;
    } else {
      document.getElementById('discountRow').classList.add('d-none');
    }

    const finalTotal = subtotal - discount;
    document.getElementById('cartSubtotal').textContent = `Rs ${subtotal.toLocaleString()}`;
    document.getElementById('cartTotal').textContent = `Rs ${finalTotal.toLocaleString()}`;
  }
}

function changeQty(id, offset) {
  let cartItems = getCart();
  const item = cartItems.find(i => i.id === id);
  if (!item) return;

  const products = getStoredProducts();
  const product = products.find(p => p.id === id);
  if (!product) return;

  if (offset > 0) {
    // Increase quantity, check stock first
    if (product.stock <= 0) {
      showToast("No additional stock available!", "warning");
      return;
    }
    product.stock--;
    item.qty++;
  } else {
    // Decrease quantity
    product.stock++;
    item.qty--;
    if (item.qty === 0) {
      cartItems = cartItems.filter(i => i.id !== id);
    }
  }

  updateStoredProductStock(product.id, product.stock);
  saveCart(cartItems);
  renderProductsGrid();

  // Sync the detail modal if it's currently open
  const modalEl = document.getElementById('productModal');
  if (modalEl && modalEl.classList.contains('show') && currentModalProductId === id) {
    openProductModal(id);
  }
}

// Coupon system
function initCouponSystem() {
  const applyBtn = document.getElementById('applyCouponBtn');
  const couponInput = document.getElementById('couponInput');
  const msgEl = document.getElementById('couponMessage');

  applyBtn.addEventListener('click', () => {
    const code = couponInput.value.toUpperCase().trim();
    if (code === 'DROP10') {
      appliedCoupon = 'DROP10';
      msgEl.className = 'form-text text-success small';
      msgEl.textContent = 'Promo code "DROP10" applied! 10% discount subtracted.';
      showToast('10% Promo discount code applied!', 'success');
      updateCartUI();
    } else if (code === '') {
      appliedCoupon = null;
      msgEl.textContent = '';
      updateCartUI();
    } else {
      appliedCoupon = null;
      msgEl.className = 'form-text text-danger small';
      msgEl.textContent = 'Invalid promo code.';
      showToast('Invalid promo code.', 'warning');
      updateCartUI();
    }
  });
}

// ==========================================================================
// Checkout Validation & Simulation
// ==========================================================================
function initCheckout() {
  const form = document.getElementById('checkoutForm');
  const successAlert = document.getElementById('orderSuccess');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    // Simulate Order Process success
    successAlert.classList.remove('d-none');
    showToast("Drop secured successfully!", "success");

    // Clear cart completely
    localStorage.removeItem('cart');

    // Hide checkout form panel collapse
    const checkoutPanelEl = document.getElementById('checkoutPanel');
    const bsCollapse = bootstrap.Collapse.getInstance(checkoutPanelEl);
    if (bsCollapse) {
      bsCollapse.hide();
    }

    // Reset checkout form state
    form.reset();
    form.classList.remove('was-validated');

    // Update Cart UI
    updateCartUI();

    // Auto scroll to success message
    successAlert.scrollIntoView({ behavior: 'smooth' });

    // Auto hide success alert after 5s
    setTimeout(() => {
      successAlert.classList.add('d-none');
    }, 6000);
  });
}

// ==========================================================================
// Multi-Tab Storage Synchronizer
// ==========================================================================
function initStorageSync() {
  window.addEventListener('storage', (e) => {
    if (e.key === 'cart' || e.key === 'products' || e.key === 'wishlist' || e.key === 'dropTargetTime') {
      // Reload states and rebuild grids
      updateCartUI();
      updateWishlistUI();
      renderProductsGrid();

      // Update modal if showing
      const modalEl = document.getElementById('productModal');
      if (modalEl && modalEl.classList.contains('show') && currentModalProductId) {
        openProductModal(currentModalProductId);
      }
    }
  });
}

// ==========================================================================
// Initialization
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  // Init features
  initTheme();
  getStoredProducts(); // Triggers default load
  initCountdown();
  updateWishlistUI();
  updateCartUI();
  renderProductsGrid();
  initCouponSystem();
  initCheckout();
  initStorageSync();

  // Wire up filter events
  const filterInputs = ['search', 'categoryFilter', 'priceFilter', 'sortSelect'];
  filterInputs.forEach(id => {
    document.getElementById(id).addEventListener('input', (e) => {
      if (id === 'priceFilter') {
        document.getElementById('priceVal').textContent = 'Rs ' + Number(e.target.value).toLocaleString();
      }
      renderProductsGrid();
    });
  });

  // Product details modal wishlist heart click toggle
  document.getElementById('modalWishlistToggle').addEventListener('click', () => {
    if (currentModalProductId !== null) {
      toggleWishlist(currentModalProductId);
      // Re-render modal to toggle state representation
      openProductModal(currentModalProductId);
    }
  });

  // Product details modal Add to Cart click
  document.getElementById('modalAddToCart').addEventListener('click', () => {
    if (currentModalProductId !== null) {
      addToCart(currentModalProductId);
    }
  });

  // Event Delegation for Add to Cart buttons on the main Grid
  document.getElementById('productGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-id]');
    if (!btn || btn.classList.contains('product-wishlist-btn')) return;

    const id = Number(btn.getAttribute('data-id'));
    addToCart(id);
  });
});
