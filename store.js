/* Bhanjan Studio — Shared Client-Side E-Commerce Engine */

const SUBCATEGORIES = {
  Nails: ["According to Festival", "Regular", "Trendy Ones", "Other"],
  Bouquets: ["Mini Bouquet", "Only Flowers", "Large Bouquet"],
  Resin: [
    "Aarti Plate",
    "Welcome Plate",
    "Customise Watch",
    "Photo / Couple Frame",
    "Spiritual Frame",
    "Other"
  ]
};

const nailArtwork = (color, accent) => `
  <svg viewBox="0 0 320 240" width="320" height="240" fill="none" aria-hidden="true">
    <rect width="320" height="240" fill="#FFEEF4"/>
    <rect x="64" y="64" width="192" height="112" rx="14" fill="#FFFFFF" stroke="#F5D8E3" stroke-width="1.5"/>
    <rect x="86" y="88" width="20" height="58" rx="10" fill="${color}"/>
    <rect x="118" y="82" width="20" height="64" rx="10" fill="${accent}"/>
    <rect x="150" y="78" width="20" height="68" rx="10" fill="${color}"/>
    <rect x="182" y="82" width="20" height="64" rx="10" fill="${accent}"/>
    <rect x="214" y="90" width="20" height="56" rx="10" fill="${color}"/>
  </svg>`;

const bouquetArtwork = (wrapColor, flowerA, flowerB, scale = 1) => `
  <svg viewBox="0 0 320 240" width="320" height="240" fill="none" aria-hidden="true">
    <rect width="320" height="240" fill="#FFEEF4"/>
    <g transform="translate(160 130) scale(${scale}) translate(-160 -130)">
      <path d="M122 118H198L174 202H146L122 118Z" fill="${wrapColor}"/>
      <circle cx="138" cy="96" r="20" fill="${flowerA}"/>
      <circle cx="182" cy="96" r="20" fill="${flowerB}"/>
      <circle cx="160" cy="76" r="22" fill="${flowerA}"/>
      <circle cx="160" cy="104" r="14" fill="#F4C16D"/>
    </g>
  </svg>`;

const resinPlateArtwork = (base, rim) => `
  <svg viewBox="0 0 320 240" width="320" height="240" fill="none" aria-hidden="true">
    <rect width="320" height="240" fill="#FFEEF4"/>
    <circle cx="160" cy="120" r="74" fill="${base}" stroke="${rim}" stroke-width="5"/>
    <circle cx="160" cy="120" r="46" stroke="${rim}" stroke-width="1.5" stroke-dasharray="4 4"/>
    <circle cx="160" cy="120" r="12" fill="${rim}"/>
  </svg>`;

const resinFrameArtwork = (border, inner, motif) => `
  <svg viewBox="0 0 320 240" width="320" height="240" fill="none" aria-hidden="true">
    <rect width="320" height="240" fill="#FFEEF4"/>
    <rect x="92" y="42" width="136" height="156" rx="12" fill="${border}" stroke="#E8B468" stroke-width="3"/>
    <rect x="108" y="58" width="104" height="124" rx="8" fill="${inner}"/>
    <circle cx="160" cy="116" r="24" fill="${motif}" opacity="0.88"/>
  </svg>`;

const PRODUCTS = [
  {
    id: "nails-festival",
    name: "Festive Gold-Leaf Nail Set",
    category: "Nails",
    subcategory: "According to Festival",
    price: 899,
    variants: ["Almond (S/M)", "Coffin (M/L)", "Custom Size"],
    description: "Hand-painted press-on set with gold foil accents crafted for Diwali, Eid, and wedding festivities.",
    artwork: () => nailArtwork("#CF2E6A", "#F4C16D")
  },
  {
    id: "nails-regular",
    name: "Everyday Classic French Nails",
    category: "Nails",
    subcategory: "Regular",
    price: 599,
    variants: ["Short Squoval", "Medium Oval"],
    description: "Reusable blush-base press-on nails with crisp tips designed for comfortable daily wear.",
    artwork: () => nailArtwork("#FAD4E2", "#FFFFFF")
  },
  {
    id: "nails-trendy",
    name: "Cat-Eye & Chrome Glaze Set",
    category: "Nails",
    subcategory: "Trendy Ones",
    price: 799,
    variants: ["Pearl Chrome", "Rose Velvet"],
    description: "Magnetic cat-eye shimmer and glazed chrome finish for contemporary, statement looks.",
    artwork: (v) => nailArtwork(v === "Rose Velvet" ? "#CF2E6A" : "#FF9EBB", "#FFF8FA")
  },
  {
    id: "nails-other",
    name: "Custom Nail Kit & Sizing Pack",
    category: "Nails",
    subcategory: "Other",
    price: 349,
    variants: ["Full Prep + Glue", "Adhesive Tabs"],
    description: "Includes sizing guide, buffer, cuticle pusher, alcohol wipes, and extra adhesive tabs.",
    artwork: () => nailArtwork("#F5D8E3", "#CF2E6A")
  },
  {
    id: "bouquet-mini",
    name: "Petite Studio Posy",
    category: "Bouquets",
    subcategory: "Mini Bouquet",
    price: 650,
    variants: ["Blush Wrap", "Linen Ribbon"],
    description: "Compact hand-tied mini bouquet of seasonal blooms and dried filler stems.",
    artwork: () => bouquetArtwork("#F5D8E3", "#CF2E6A", "#FFF8FA", 0.78)
  },
  {
    id: "bouquet-only-flowers",
    name: "Seasonal Loose Flower Bunch",
    category: "Bouquets",
    subcategory: "Only Flowers",
    price: 850,
    variants: ["Berry Tones", "Pastel Mix"],
    description: "Unwrapped bunch of fresh-cut stems ready for your favourite home vase.",
    artwork: (v) =>
      bouquetArtwork(
        "#FFEEF4",
        v === "Pastel Mix" ? "#FF9EBB" : "#CF2E6A",
        v === "Pastel Mix" ? "#FFE4EE" : "#F4C16D",
        0.95
      )
  },
  {
    id: "bouquet-large",
    name: "Grand Celebration Bouquet",
    category: "Bouquets",
    subcategory: "Large Bouquet",
    price: 1850,
    variants: ["Candy Pink Wrap", "Ivory Wrap"],
    description: "Generous multi-layered floral arrangement crafted for milestones, anniversaries, and gifting.",
    artwork: (v) => bouquetArtwork(v === "Ivory Wrap" ? "#FFFFFF" : "#CF2E6A", "#FF8FB6", "#FFF8FA", 1.15)
  },
  {
    id: "resin-aarti-plate",
    name: "Resin Aarti Thali",
    category: "Resin",
    subcategory: "Aarti Plate",
    price: 1450,
    variants: ["Blush & Gold", "Crimson & Gold"],
    description: "Hand-poured resin aarti plate with metallic flakes and fixed diya & kumkum holders.",
    artwork: (v) => resinPlateArtwork(v === "Crimson & Gold" ? "#CF2E6A" : "#FFF8FA", "#E8B468")
  },
  {
    id: "resin-welcome-plate",
    name: "Floral Resin Welcome Plate",
    category: "Resin",
    subcategory: "Welcome Plate",
    price: 1650,
    variants: ["Round 12-inch", "Arch Plaque"],
    description: "Customised entryway welcome plate with preserved botanicals and raised gold lettering.",
    artwork: () => resinPlateArtwork("#FFD6E5", "#CF2E6A")
  },
  {
    id: "resin-watch",
    name: "Customised Resin Wall Clock",
    category: "Resin",
    subcategory: "Customise Watch",
    price: 2200,
    variants: ["12-inch Geode", "14-inch Rose Quartz"],
    description: "Silent-sweep wall watch poured in layered pigmented resin with metallic hour markers.",
    artwork: (v) => `
      <svg viewBox="0 0 320 240" width="320" height="240" fill="none" aria-hidden="true">
        <rect width="320" height="240" fill="#FFEEF4"/>
        <circle cx="160" cy="120" r="70" fill="${v === "14-inch Rose Quartz" ? "#FAD4E2" : "#FFF8FA"}" stroke="#E8B468" stroke-width="4"/>
        <line x1="160" y1="120" x2="160" y2="78" stroke="#38212B" stroke-width="3" stroke-linecap="round"/>
        <line x1="160" y1="120" x2="192" y2="132" stroke="#CF2E6A" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="160" cy="120" r="4" fill="#E8B468"/>
      </svg>`
  },
  {
    id: "resin-couple-frame",
    name: "Photo / Couple Keepsake Frame",
    category: "Resin",
    subcategory: "Photo / Couple Frame",
    price: 1550,
    variants: ["6 × 8 inch", "8 × 10 inch"],
    description: "Clear resin frame preserving couple photographs with pressed flowers and custom dates.",
    artwork: () => resinFrameArtwork("#FFFFFF", "#FFEEF4", "#FF8FB6")
  },
  {
    id: "resin-spiritual-frame",
    name: "Spiritual Mantra Resin Frame",
    category: "Resin",
    subcategory: "Spiritual Frame",
    price: 1350,
    variants: ["Gold Foil Om", "Gayatri Mantra"],
    description: "Serene altar frame cast in pearl-blush resin with embedded sacred calligraphy.",
    artwork: () => resinFrameArtwork("#FFF8FA", "#FFD6E5", "#E8B468")
  },
  {
    id: "resin-other",
    name: "Resin Coaster & Tray Set",
    category: "Resin",
    subcategory: "Other",
    price: 950,
    variants: ["Set of 4 Coasters", "Trinket Tray"],
    description: "Heat-resistant resin coasters and desk trays finished with hand-painted gold rims.",
    artwork: () => resinPlateArtwork("#FFD6E5", "#CF2E6A")
  }
];

const CURRENCY_FORMAT = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

const STORAGE_KEYS = {
  cart: "bhanjan_studio_bag_v1",
  promo: "bhanjan_studio_promo_v1",
  wishlist: "bhanjan_studio_wishlist_v1",
  users: "bhanjan_studio_users_v1",
  currentUser: "bhanjan_studio_user_v1",
  orders: "bhanjan_studio_orders_v1",
  latestOrder: "bhanjan_studio_latest_order_v1"
};

const DEMO_CUSTOMER = {
  name: "Aarohi Sharma",
  email: "aarohi@bhanjanstudio.in",
  phone: "+91 98290 12345",
  address: "42, Johari Lane, C-Scheme, Jaipur, Rajasthan 302001"
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatPrice(amount) {
  return CURRENCY_FORMAT.format(amount);
}

const state = {
  category: "all",
  subcategory: "all",
  search: "",
  sort: "featured",
  promoCode: readStorage(STORAGE_KEYS.promo, ""),
  cart: readStorage(STORAGE_KEYS.cart, []),
  wishlist: readStorage(STORAGE_KEYS.wishlist, [])
};

let toastTimer = null;

function showToast(message) {
  const toastEl = document.getElementById("toast");
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

function saveCart() {
  writeStorage(STORAGE_KEYS.cart, state.cart);
}

function savePromo() {
  writeStorage(STORAGE_KEYS.promo, state.promoCode);
}

function saveWishlist() {
  writeStorage(STORAGE_KEYS.wishlist, state.wishlist);
}

function computeTotals() {
  const subtotal = state.cart.reduce((sum, entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    return sum + (product ? product.price * entry.qty : 0);
  }, 0);
  const discount = state.promoCode === "BHANJAN10" ? Math.round(subtotal * 0.1) : 0;
  const discounted = subtotal - discount;
  const shipping = discounted === 0 || discounted >= 2500 ? 0 : 120;
  return { subtotal, discount, shipping, total: discounted + shipping };
}

function bumpCartBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  badge.classList.remove("is-bumped");
  void badge.offsetWidth;
  badge.classList.add("is-bumped");
  setTimeout(() => badge.classList.remove("is-bumped"), 220);
}

function updateHeaderBadges() {
  const cartCountEl = document.getElementById("cart-count");
  if (cartCountEl) {
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.textContent = String(totalCount);
  }

  const wishlistCountEl = document.getElementById("wishlist-count");
  if (wishlistCountEl) {
    wishlistCountEl.textContent = String(state.wishlist.length);
  }

  const accountLink = document.getElementById("nav-account-link");
  if (accountLink) {
    const user = getCurrentUser();
    if (user && user.name) {
      const firstName = user.name.trim().split(/\s+/)[0];
      accountLink.textContent = firstName;
      accountLink.setAttribute("href", "account.html");
      accountLink.setAttribute("aria-label", `Account (${user.name})`);
    } else {
      accountLink.textContent = "Sign in";
      accountLink.setAttribute("href", "login.html");
      accountLink.setAttribute("aria-label", "Sign in or create account");
    }
  }
}

/* ---------- Auth Helpers ---------- */

function getUsers() {
  const users = readStorage(STORAGE_KEYS.users, []);
  if (!Array.isArray(users) || users.length === 0) {
    const seeded = [{ ...DEMO_CUSTOMER, password: "bhanjan123" }];
    writeStorage(STORAGE_KEYS.users, seeded);
    return seeded;
  }
  return users;
}

function getCurrentUser() {
  return readStorage(STORAGE_KEYS.currentUser, null);
}

function setCurrentUser(user) {
  if (!user) {
    try {
      localStorage.removeItem(STORAGE_KEYS.currentUser);
    } catch {
      // Ignore
    }
  } else {
    const { password: _ignored, ...safeUser } = user;
    writeStorage(STORAGE_KEYS.currentUser, safeUser);
  }
  updateHeaderBadges();
}

function loginUser(email, password) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const users = getUsers();
  const found = users.find((u) => u.email.toLowerCase() === cleanEmail && u.password === password);
  if (!found) {
    return { ok: false, error: "Invalid email or password. Try demo customer login below." };
  }
  setCurrentUser(found);
  return { ok: true, user: found };
}

function registerUser({ name, email, phone, address, password }) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const users = getUsers();
  if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
    return { ok: false, error: "An account with this email already exists. Please sign in." };
  }
  const newUser = {
    name: String(name || "").trim(),
    email: cleanEmail,
    phone: String(phone || "").trim(),
    address: String(address || "").trim(),
    password: String(password || "")
  };
  users.push(newUser);
  writeStorage(STORAGE_KEYS.users, users);
  setCurrentUser(newUser);
  return { ok: true, user: newUser };
}

function loginDemoCustomer() {
  getUsers();
  setCurrentUser(DEMO_CUSTOMER);
  return DEMO_CUSTOMER;
}

function logoutUser() {
  setCurrentUser(null);
}

/* ---------- Wishlist Helpers ---------- */

function isWishlisted(productId) {
  return state.wishlist.includes(productId);
}

function toggleWishlist(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const idx = state.wishlist.indexOf(productId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast(`Removed ${product.name} from wishlist`);
  } else {
    state.wishlist.push(productId);
    showToast(`Saved ${product.name} to wishlist`);
  }
  saveWishlist();
  updateHeaderBadges();

  document.querySelectorAll(`.wishlist-btn[data-id="${productId}"]`).forEach((btn) => {
    const saved = isWishlisted(productId);
    btn.setAttribute("aria-pressed", String(saved));
    btn.setAttribute("aria-label", saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`);
  });

  if (document.getElementById("wishlist-grid")) {
    renderWishlistPage();
  }
}

/* ---------- Cart Helpers ---------- */

function addToCart(productId, variant, qty = 1, customNote = "") {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const chosenVariant = variant || product.variants[0];
  const existing = state.cart.find(
    (item) => item.id === productId && item.variant === chosenVariant && (item.note || "") === customNote
  );

  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: productId, variant: chosenVariant, qty, note: customNote });
  }

  saveCart();
  renderCart();
  bumpCartBadge();
  showToast(`Added ${product.name} (${chosenVariant}) to bag`);
}

function updateCartQty(index, delta) {
  if (!state.cart[index]) return;
  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveCart();
  renderCart();
  if (document.getElementById("checkout-summary-items")) {
    renderCheckoutSummary();
  }
}

function applyPromoCode(codeInput) {
  const code = String(codeInput || "").trim().toUpperCase();
  if (code === "BHANJAN10") {
    state.promoCode = code;
    savePromo();
    return { ok: true, message: "10% studio discount applied." };
  }
  state.promoCode = "";
  savePromo();
  return { ok: false, message: "Invalid code. Try BHANJAN10 for 10% off." };
}

function renderCart() {
  updateHeaderBadges();

  const cartItems = document.getElementById("cart-items");
  const cartFooter = document.getElementById("cart-footer");
  if (!cartItems || !cartFooter) return;

  if (state.cart.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.innerHTML = `<p>Your bag is currently empty.</p>`;
    cartItems.replaceChildren(empty);
    cartFooter.hidden = true;
    return;
  }

  cartFooter.hidden = false;
  const fragment = document.createDocumentFragment();

  state.cart.forEach((entry, idx) => {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    if (!product) return;

    const noteHtml = entry.note ? `<span>Note: ${escapeHtml(entry.note)}</span>` : "";
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-thumb">${product.artwork(entry.variant)}</div>
      <div class="cart-item-details">
        <strong>${escapeHtml(product.name)}</strong>
        <span>${escapeHtml(entry.variant)} &middot; <span class="tabular-nums">${formatPrice(product.price)}</span></span>
        ${noteHtml}
        <div class="qty-stepper" aria-label="Quantity for ${escapeHtml(product.name)}">
          <button type="button" data-cart-action="dec" data-index="${idx}" aria-label="Decrease quantity">&minus;</button>
          <span>${entry.qty}</span>
          <button type="button" data-cart-action="inc" data-index="${idx}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button type="button" class="remove-btn" data-cart-action="remove" data-index="${idx}">Remove</button>
    `;
    fragment.appendChild(row);
  });

  cartItems.replaceChildren(fragment);

  const { subtotal, discount, shipping, total } = computeTotals();
  const cartSubtotal = document.getElementById("cart-subtotal");
  const cartDiscountRow = document.getElementById("cart-discount-row");
  const cartDiscount = document.getElementById("cart-discount");
  const cartShipping = document.getElementById("cart-shipping");
  const cartTotal = document.getElementById("cart-total");
  const promoInput = document.getElementById("promo-input");

  if (promoInput && state.promoCode) promoInput.value = state.promoCode;
  if (cartSubtotal) cartSubtotal.textContent = formatPrice(subtotal);
  if (cartDiscountRow) cartDiscountRow.hidden = discount === 0;
  if (cartDiscount) cartDiscount.textContent = `-${formatPrice(discount)}`;
  if (cartShipping) cartShipping.textContent = shipping === 0 ? "Complimentary" : formatPrice(shipping);
  if (cartTotal) cartTotal.textContent = formatPrice(total);
}

/* ---------- Product Card & Quick View ---------- */

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  const defaultVariant = product.variants[0];
  const saved = isWishlisted(product.id);

  card.innerHTML = `
    <div class="product-media-wrap">
      <button type="button" class="product-thumb" data-action="quick-view" data-id="${product.id}" aria-label="View ${escapeHtml(product.name)}">
        ${product.artwork(defaultVariant)}
      </button>
      <button
        type="button"
        class="wishlist-btn"
        data-action="wishlist"
        data-id="${product.id}"
        aria-pressed="${saved}"
        aria-label="${saved ? `Remove ${escapeHtml(product.name)} from wishlist` : `Save ${escapeHtml(product.name)} to wishlist`}"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 20.5s-7-4.5-9-9.2C1.6 7.9 3.9 4.5 7.4 4.5c2 0 3.6 1 4.6 2.5 1-1.5 2.6-2.5 4.6-2.5 3.5 0 5.8 3.4 4.4 6.8-2 4.7-9 9.2-9 9.2Z"/>
        </svg>
      </button>
    </div>
    <div class="product-meta">
      <span class="product-category">${escapeHtml(product.category)} &middot; ${escapeHtml(product.subcategory)}</span>
      <div class="product-title-row">
        <h3>${escapeHtml(product.name)}</h3>
        <span class="product-price">${formatPrice(product.price)}</span>
      </div>
      <p class="product-desc">${escapeHtml(product.description)}</p>
    </div>
    <div class="product-actions">
      <button type="button" class="btn btn-primary" data-action="add" data-id="${product.id}">Add to bag</button>
      <button type="button" class="btn btn-secondary" data-action="quick-view" data-id="${product.id}">Details</button>
    </div>
  `;
  return card;
}

function openQuickView(productId) {
  const quickViewDialog = document.getElementById("quick-view-dialog");
  const qvContent = document.getElementById("qv-content");
  if (!quickViewDialog || !qvContent) return;

  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  let selectedVariant = product.variants[0];

  const renderModal = () => {
    const saved = isWishlisted(product.id);
    const variantsHtml = product.variants
      .map(
        (v) =>
          `<button type="button" class="variant-btn" data-variant="${escapeHtml(v)}" aria-pressed="${v === selectedVariant}">${escapeHtml(v)}</button>`
      )
      .join("");

    qvContent.innerHTML = `
      <div class="qv-media">${product.artwork(selectedVariant)}</div>
      <div class="qv-info">
        <span class="product-category">${escapeHtml(product.category)} &middot; ${escapeHtml(product.subcategory)}</span>
        <h2 id="qv-title">${escapeHtml(product.name)}</h2>
        <p class="product-price">${formatPrice(product.price)}</p>
        <p class="product-desc">${escapeHtml(product.description)}</p>
        <div>
          <span class="product-category">Option</span>
          <div class="variant-row">${variantsHtml}</div>
        </div>
        <div class="form-field">
          <label for="qv-note">Customisation note (optional)</label>
          <input id="qv-note" type="text" placeholder="e.g. Name on plate or nail size" />
        </div>
        <div class="qv-actions">
          <button type="button" class="btn btn-primary btn-full" id="qv-add-btn">Add to bag</button>
          <button type="button" class="btn btn-secondary" id="qv-wishlist-btn" aria-pressed="${saved}">
            ${saved ? "Saved in wishlist" : "Save to wishlist"}
          </button>
        </div>
      </div>
    `;
  };

  renderModal();
  quickViewDialog.showModal();

  qvContent.onclick = (event) => {
    const variantBtn = event.target.closest("[data-variant]");
    if (variantBtn) {
      selectedVariant = variantBtn.dataset.variant;
      renderModal();
      return;
    }
    if (event.target.closest("#qv-wishlist-btn")) {
      toggleWishlist(product.id);
      renderModal();
      return;
    }
    if (event.target.closest("#qv-add-btn")) {
      const noteInput = document.getElementById("qv-note");
      const note = noteInput ? noteInput.value.trim() : "";
      addToCart(product.id, selectedVariant, 1, note);
      quickViewDialog.close();
    }
  };
}

/* ---------- Catalog Page ---------- */

function selectCategory(category) {
  state.category = category;
  state.subcategory = "all";
  document.querySelectorAll(".filter-chip").forEach((b) => {
    b.setAttribute("aria-selected", String(b.dataset.category === category));
  });
  renderSubcategories();
  renderCatalog();
}

function renderSubcategories() {
  const subcategoryBar = document.getElementById("subcategory-bar");
  if (!subcategoryBar) return;

  const subs = SUBCATEGORIES[state.category];
  if (!subs) {
    subcategoryBar.hidden = true;
    subcategoryBar.replaceChildren();
    return;
  }

  subcategoryBar.hidden = false;
  const fragment = document.createDocumentFragment();
  const options = ["all", ...subs];

  for (const sub of options) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "subfilter-chip";
    btn.setAttribute("role", "tab");
    btn.dataset.subcategory = sub;
    btn.setAttribute("aria-selected", String(state.subcategory === sub));
    btn.textContent = sub === "all" ? `All ${state.category}` : sub;
    fragment.appendChild(btn);
  }

  subcategoryBar.replaceChildren(fragment);
}

function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();
  const filtered = PRODUCTS.filter((item) => {
    const matchesCategory = state.category === "all" || item.category === state.category;
    const matchesSubcategory = state.subcategory === "all" || item.subcategory === state.subcategory;
    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.subcategory.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);
    return matchesCategory && matchesSubcategory && matchesSearch;
  });

  switch (state.sort) {
    case "price-asc":
      return [...filtered].sort((a, b) => a.price - b.price);
    case "price-desc":
      return [...filtered].sort((a, b) => b.price - a.price);
    case "name-asc":
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    default:
      return filtered;
  }
}

function renderCatalog() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const emptyCatalog = document.getElementById("empty-catalog");
  const items = getFilteredProducts();
  if (emptyCatalog) emptyCatalog.hidden = items.length > 0;

  const fragment = document.createDocumentFragment();
  for (const product of items) {
    fragment.appendChild(createProductCard(product));
  }
  grid.replaceChildren(fragment);
}

function initCatalogPage() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  const urlCategory = params.get("category");
  if (urlCategory && ["Nails", "Bouquets", "Resin"].includes(urlCategory)) {
    state.category = urlCategory;
  }

  document.querySelectorAll("[data-nav-category]").forEach((link) => {
    link.addEventListener("click", () => {
      selectCategory(link.dataset.navCategory);
      const popover = document.getElementById("mobile-nav-popover");
      if (popover?.matches(":popover-open")) {
        popover.hidePopover();
      }
    });
  });

  document.querySelectorAll(".filter-chip").forEach((btn) => {
    btn.setAttribute("aria-selected", String(btn.dataset.category === state.category));
    btn.addEventListener("click", () => selectCategory(btn.dataset.category));
  });

  const subcategoryBar = document.getElementById("subcategory-bar");
  if (subcategoryBar) {
    subcategoryBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-subcategory]");
      if (!btn) return;
      state.subcategory = btn.dataset.subcategory;
      renderSubcategories();
      renderCatalog();
    });
  }

  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderCatalog();
    });
  }

  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });
  }

  const resetBtn = document.getElementById("reset-filters-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state.search = "";
      state.sort = "featured";
      if (searchInput) searchInput.value = "";
      if (sortSelect) sortSelect.value = "featured";
      selectCategory("all");
    });
  }

  grid.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-action]");
    if (!trigger) return;
    const { action, id } = trigger.dataset;
    if (action === "add") addToCart(id);
    if (action === "quick-view") openQuickView(id);
    if (action === "wishlist") toggleWishlist(id);
  });

  renderSubcategories();
  renderCatalog();
}

/* ---------- Wishlist Page ---------- */

function renderWishlistPage() {
  const wishlistGrid = document.getElementById("wishlist-grid");
  if (!wishlistGrid) return;

  const emptyWishlist = document.getElementById("empty-wishlist");
  const savedProducts = PRODUCTS.filter((p) => state.wishlist.includes(p.id));

  if (emptyWishlist) {
    emptyWishlist.hidden = savedProducts.length > 0;
  }

  const fragment = document.createDocumentFragment();
  for (const product of savedProducts) {
    fragment.appendChild(createProductCard(product));
  }
  wishlistGrid.replaceChildren(fragment);
}

function initWishlistPage() {
  const wishlistGrid = document.getElementById("wishlist-grid");
  if (!wishlistGrid) return;

  wishlistGrid.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-action]");
    if (!trigger) return;
    const { action, id } = trigger.dataset;
    if (action === "add") addToCart(id);
    if (action === "quick-view") openQuickView(id);
    if (action === "wishlist") toggleWishlist(id);
  });

  renderWishlistPage();
}

/* ---------- Orders & Checkout Page ---------- */

function getOrders() {
  const orders = readStorage(STORAGE_KEYS.orders, []);
  return Array.isArray(orders) ? orders : [];
}

function placeOrder({ customer, paymentMethod }) {
  const totals = computeTotals();
  const orderRef = `BS-${Date.now().toString().slice(-6)}`;
  const currentUser = getCurrentUser();

  const items = state.cart
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return null;
      return {
        id: product.id,
        name: product.name,
        variant: entry.variant,
        qty: entry.qty,
        price: product.price,
        note: entry.note || ""
      };
    })
    .filter(Boolean);

  const order = {
    ref: orderRef,
    createdAt: new Date().toISOString(),
    customer,
    paymentMethod,
    promoCode: state.promoCode,
    items,
    totals,
    userEmail: currentUser ? currentUser.email : customer.email
  };

  const orders = getOrders();
  orders.unshift(order);
  writeStorage(STORAGE_KEYS.orders, orders);
  writeStorage(STORAGE_KEYS.latestOrder, order);

  state.cart = [];
  state.promoCode = "";
  saveCart();
  savePromo();
  renderCart();

  window.location.href = `order-confirmation.html?ref=${encodeURIComponent(orderRef)}`;
}

function renderCheckoutSummary() {
  const summaryItems = document.getElementById("checkout-summary-items");
  if (!summaryItems) return;

  const emptyState = document.getElementById("checkout-empty-state");
  const checkoutForm = document.getElementById("checkout-page-form");

  if (state.cart.length === 0) {
    summaryItems.replaceChildren();
    if (emptyState) emptyState.hidden = false;
    if (checkoutForm) checkoutForm.hidden = true;
    return;
  }

  if (emptyState) emptyState.hidden = true;
  if (checkoutForm) checkoutForm.hidden = false;

  const fragment = document.createDocumentFragment();
  for (const entry of state.cart) {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    if (!product) continue;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-thumb">${product.artwork(entry.variant)}</div>
      <div class="cart-item-details">
        <strong>${escapeHtml(product.name)}</strong>
        <span>${escapeHtml(entry.variant)} &times; ${entry.qty}</span>
        ${entry.note ? `<span>Note: ${escapeHtml(entry.note)}</span>` : ""}
      </div>
      <strong class="tabular-nums">${formatPrice(product.price * entry.qty)}</strong>
    `;
    fragment.appendChild(row);
  }
  summaryItems.replaceChildren(fragment);

  const { subtotal, discount, shipping, total } = computeTotals();
  const subEl = document.getElementById("checkout-subtotal");
  const discRow = document.getElementById("checkout-discount-row");
  const discEl = document.getElementById("checkout-discount");
  const shipEl = document.getElementById("checkout-shipping");
  const totalEl = document.getElementById("checkout-total");
  const promoInput = document.getElementById("checkout-promo-input");

  if (promoInput && state.promoCode) promoInput.value = state.promoCode;
  if (subEl) subEl.textContent = formatPrice(subtotal);
  if (discRow) discRow.hidden = discount === 0;
  if (discEl) discEl.textContent = `-${formatPrice(discount)}`;
  if (shipEl) shipEl.textContent = shipping === 0 ? "Complimentary" : formatPrice(shipping);
  if (totalEl) totalEl.textContent = formatPrice(total);
}

function initCheckoutPage() {
  const form = document.getElementById("checkout-page-form");
  if (!form) return;

  const user = getCurrentUser();
  if (user) {
    if (form.elements.name && !form.elements.name.value) form.elements.name.value = user.name || "";
    if (form.elements.phone && !form.elements.phone.value) form.elements.phone.value = user.phone || "";
    if (form.elements.email && !form.elements.email.value) form.elements.email.value = user.email || "";
    if (form.elements.address && !form.elements.address.value) form.elements.address.value = user.address || "";
  }

  const upiFields = document.getElementById("payment-upi-fields");
  const cardFields = document.getElementById("payment-card-fields");
  const codFields = document.getElementById("payment-cod-fields");

  form.addEventListener("change", (e) => {
    if (e.target.name !== "paymentMethod") return;
    const method = e.target.value;
    if (upiFields) upiFields.hidden = method !== "UPI";
    if (cardFields) cardFields.hidden = method !== "Card";
    if (codFields) codFields.hidden = method !== "COD";
  });

  const cardNumber = document.getElementById("card-number");
  if (cardNumber) {
    cardNumber.addEventListener("input", (e) => {
      const digits = e.target.value.replace(/\D/g, "").slice(0, 16);
      e.target.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
    });
  }

  const cardExpiry = document.getElementById("card-expiry");
  if (cardExpiry) {
    cardExpiry.addEventListener("input", (e) => {
      const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
      e.target.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    });
  }

  const promoForm = document.getElementById("checkout-promo-form");
  if (promoForm) {
    promoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const promoInput = document.getElementById("checkout-promo-input");
      const feedback = document.getElementById("checkout-promo-feedback");
      const res = applyPromoCode(promoInput ? promoInput.value : "");
      if (feedback) {
        feedback.hidden = false;
        feedback.textContent = res.message;
      }
      renderCheckoutSummary();
      renderCart();
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (state.cart.length === 0) {
      showToast("Your bag is empty.");
      return;
    }

    const fd = new FormData(form);
    const customer = {
      name: String(fd.get("name") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      address: String(fd.get("address") || "").trim(),
      note: String(fd.get("note") || "").trim()
    };
    const paymentMethod = String(fd.get("paymentMethod") || "UPI");
    const payBtn = document.getElementById("pay-now-btn");

    if (payBtn) {
      payBtn.disabled = true;
      payBtn.textContent = "Processing...";
    }

    setTimeout(() => {
      placeOrder({ customer, paymentMethod });
    }, 850);
  });

  renderCheckoutSummary();
}

/* ---------- Order Confirmation Page ---------- */

function initConfirmationPage() {
  const card = document.getElementById("confirmation-card");
  if (!card) return;

  const params = new URLSearchParams(window.location.search);
  const refParam = params.get("ref");
  const orders = getOrders();
  const order =
    (refParam && orders.find((o) => o.ref === refParam)) ||
    readStorage(STORAGE_KEYS.latestOrder, null);

  if (!order) {
    card.innerHTML = `
      <div class="empty-state">
        <h2>No recent order found</h2>
        <p>Browse our studio collection to start a new custom order.</p>
        <a href="index.html#catalog" class="btn btn-primary">Explore collection</a>
      </div>
    `;
    return;
  }

  const itemsHtml = order.items
    .map(
      (item) => `
      <div class="receipt-row">
        <span>${escapeHtml(item.name)} (${escapeHtml(item.variant)}) &times; ${item.qty}${item.note ? ` — ${escapeHtml(item.note)}` : ""}</span>
        <strong class="tabular-nums">${formatPrice(item.price * item.qty)}</strong>
      </div>
    `
    )
    .join("");

  const paymentLabel =
    order.paymentMethod === "COD"
      ? "Cash on Delivery (Pay on Delivery)"
      : `${escapeHtml(order.paymentMethod)} (Paid · Mockup)`;

  card.innerHTML = `
    <div class="confirmation-badge" aria-hidden="true">&#10003;</div>
    <h1>Order Confirmed</h1>
    <p class="section-subtitle">
      Thank you, ${escapeHtml(order.customer.name)}. Your handcrafted studio order <strong>${escapeHtml(order.ref)}</strong> has been received.
    </p>
    <div class="receipt-box">
      <div class="receipt-row"><span>Order Reference</span><strong class="tabular-nums">${escapeHtml(order.ref)}</strong></div>
      <div class="receipt-row"><span>Payment Status</span><span>${paymentLabel}</span></div>
      <div class="receipt-row"><span>Deliver To</span><span>${escapeHtml(order.customer.address)}</span></div>
      ${order.customer.note ? `<div class="receipt-row"><span>Order Note</span><span>${escapeHtml(order.customer.note)}</span></div>` : ""}
      <hr class="receipt-divider" />
      ${itemsHtml}
      <hr class="receipt-divider" />
      <div class="receipt-row"><span>Subtotal</span><span class="tabular-nums">${formatPrice(order.totals.subtotal)}</span></div>
      ${order.totals.discount > 0 ? `<div class="receipt-row"><span>Discount (${escapeHtml(order.promoCode)})</span><span class="tabular-nums">-${formatPrice(order.totals.discount)}</span></div>` : ""}
      <div class="receipt-row"><span>Shipping</span><span>${order.totals.shipping === 0 ? "Complimentary" : formatPrice(order.totals.shipping)}</span></div>
      <div class="receipt-row receipt-total"><span>Total</span><strong class="tabular-nums">${formatPrice(order.totals.total)}</strong></div>
    </div>
    <div class="confirmation-actions">
      <button type="button" class="btn btn-secondary" id="print-receipt-btn">Print receipt</button>
      <a href="index.html#catalog" class="btn btn-primary">Continue shopping</a>
    </div>
  `;

  const printBtn = document.getElementById("print-receipt-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }
}

/* ---------- Login & Register Page ---------- */

function initAuthPage() {
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  if (!loginForm && !registerForm) return;

  const params = new URLSearchParams(window.location.search);
  const redirectTarget = params.get("redirect") || "account.html";
  const feedbackEl = document.getElementById("auth-feedback");

  const showFeedback = (msg) => {
    if (!feedbackEl) return;
    feedbackEl.textContent = msg;
    feedbackEl.hidden = !msg;
  };

  const tabs = document.querySelectorAll("[data-auth-tab]");
  const switchTab = (tabName) => {
    tabs.forEach((tab) => {
      tab.setAttribute("aria-selected", String(tab.dataset.authTab === tabName));
    });
    if (loginForm) loginForm.hidden = tabName !== "login";
    if (registerForm) registerForm.hidden = tabName !== "register";
    showFeedback("");
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => switchTab(tab.dataset.authTab));
  });

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(loginForm);
      const res = loginUser(fd.get("email"), fd.get("password"));
      if (!res.ok) {
        showFeedback(res.error);
        return;
      }
      showToast(`Welcome back, ${res.user.name.split(/\s+/)[0]}!`);
      window.location.href = redirectTarget;
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(registerForm);
      const res = registerUser({
        name: fd.get("name"),
        email: fd.get("email"),
        phone: fd.get("phone"),
        address: fd.get("address"),
        password: fd.get("password")
      });
      if (!res.ok) {
        showFeedback(res.error);
        return;
      }
      showToast(`Account created! Welcome, ${res.user.name.split(/\s+/)[0]}.`);
      window.location.href = redirectTarget;
    });
  }

  const demoBtn = document.getElementById("demo-login-btn");
  if (demoBtn) {
    demoBtn.addEventListener("click", () => {
      const user = loginDemoCustomer();
      showToast(`Signed in as ${user.name}`);
      window.location.href = redirectTarget;
    });
  }
}

/* ---------- Account Page ---------- */

function initAccountPage() {
  const profileEl = document.getElementById("account-profile");
  const ordersEl = document.getElementById("account-orders");
  if (!profileEl && !ordersEl) return;

  const user = getCurrentUser();
  const logoutBtn = document.getElementById("logout-btn");

  if (!user) {
    if (logoutBtn) logoutBtn.hidden = true;
    if (profileEl) {
      profileEl.innerHTML = `
        <div class="empty-state">
          <h2>Sign in to view your studio account</h2>
          <p>Access your saved delivery details and past Bhanjan Studio orders.</p>
          <a href="login.html?redirect=account.html" class="btn btn-primary">Sign in or register</a>
        </div>
      `;
    }
    if (ordersEl) ordersEl.innerHTML = "";
    return;
  }

  if (profileEl) {
    profileEl.innerHTML = `
      <h2>${escapeHtml(user.name)}</h2>
      <div class="account-meta">
        <p><strong>Email:</strong> ${escapeHtml(user.email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(user.phone || "Not added")}</p>
        <p><strong>Delivery Address:</strong> ${escapeHtml(user.address || "Not added")}</p>
      </div>
      <div class="account-links">
        <a href="wishlist.html" class="btn btn-secondary">View Wishlist (${state.wishlist.length})</a>
        <a href="index.html#catalog" class="btn btn-primary">Shop Collection</a>
      </div>
    `;
  }

  if (ordersEl) {
    const allOrders = getOrders();
    const userOrders = allOrders.filter(
      (o) => !o.userEmail || o.userEmail.toLowerCase() === user.email.toLowerCase()
    );

    if (userOrders.length === 0) {
      ordersEl.innerHTML = `
        <div class="empty-state">
          <p>You have not placed any orders yet.</p>
          <a href="index.html#catalog" class="btn btn-secondary">Explore collection</a>
        </div>
      `;
    } else {
      ordersEl.innerHTML = userOrders
        .map((order) => {
          const dateLabel = new Date(order.createdAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
          });
          const itemSummary = order.items
            .map((i) => `${escapeHtml(i.name)} &times; ${i.qty}`)
            .join(", ");
          return `
            <article class="order-history-card">
              <div class="order-history-header">
                <strong>${escapeHtml(order.ref)}</strong>
                <span class="tabular-nums">${formatPrice(order.totals.total)}</span>
              </div>
              <p class="order-history-meta">${dateLabel} &middot; ${escapeHtml(order.paymentMethod)}</p>
              <p class="order-history-items">${itemSummary}</p>
              <a href="order-confirmation.html?ref=${encodeURIComponent(order.ref)}" class="text-link">View receipt</a>
            </article>
          `;
        })
        .join("");
    }
  }

  if (logoutBtn) {
    logoutBtn.hidden = false;
    logoutBtn.addEventListener("click", () => {
      logoutUser();
      showToast("Signed out of Bhanjan Studio.");
      window.location.href = "index.html";
    });
  }
}

/* ---------- Shared Events, Contact & Newsletter ---------- */

function initSharedEvents() {
  const footerYear = document.getElementById("footer-year");
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  const openCartBtn = document.getElementById("open-cart-btn");
  const cartDialog = document.getElementById("cart-dialog");
  if (openCartBtn && cartDialog) {
    openCartBtn.addEventListener("click", () => {
      renderCart();
      cartDialog.showModal();
    });
  }

  const cartItems = document.getElementById("cart-items");
  if (cartItems) {
    cartItems.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cart-action]");
      if (!btn) return;
      const idx = Number(btn.dataset.index);
      const { cartAction } = btn.dataset;
      if (cartAction === "inc") updateCartQty(idx, 1);
      if (cartAction === "dec") updateCartQty(idx, -1);
      if (cartAction === "remove") updateCartQty(idx, -Infinity);
    });
  }

  const promoForm = document.getElementById("promo-form");
  if (promoForm) {
    promoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const promoInput = document.getElementById("promo-input");
      const promoFeedback = document.getElementById("promo-feedback");
      const res = applyPromoCode(promoInput ? promoInput.value : "");
      if (promoFeedback) {
        promoFeedback.hidden = false;
        promoFeedback.textContent = res.message;
      }
      renderCart();
      if (document.getElementById("checkout-summary-items")) {
        renderCheckoutSummary();
      }
    });
  }

  const proceedCheckoutBtn = document.getElementById("proceed-checkout-btn");
  if (proceedCheckoutBtn) {
    proceedCheckoutBtn.addEventListener("click", () => {
      if (state.cart.length === 0) {
        showToast("Add items to your bag before checking out.");
        return;
      }
      window.location.href = "checkout.html";
    });
  }

  const quickViewDialog = document.getElementById("quick-view-dialog");
  [cartDialog, quickViewDialog].filter(Boolean).forEach((dialog) => {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  });

  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      newsletterForm.reset();
      showToast("Subscribed! Welcome to Bhanjan Studio updates.");
    });
  }

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactForm.reset();
      showToast("Thank you! We received your inquiry and will reply within 24 hours.");
    });
  }
}

function initScrollReveals() {
  const targets = document.querySelectorAll("[data-reveal]");
  if (targets.length === 0) return;

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}

function initStore() {
  renderCart();
  initSharedEvents();
  initCatalogPage();
  initWishlistPage();
  initCheckoutPage();
  initConfirmationPage();
  initAuthPage();
  initAccountPage();
  initScrollReveals();
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStore);
  } else {
    initStore();
  }
}
