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
    <circle cx="160" cy="116" r="24" fill="${motif}" opacity="0.85"/>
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
    description: "Reusable neutral-base press-on nails with crisp tips designed for comfortable daily wear.",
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
    artwork: (v) => nailArtwork(v === "Rose Velvet" ? "#B86B77" : "#D8CFC9", "#F2ECE6")
  },
  {
    id: "nails-other",
    name: "Custom Nail Kit & Sizing Pack",
    category: "Nails",
    subcategory: "Other",
    price: 349,
    variants: ["Full Prep + Glue", "Adhesive Tabs"],
    description: "Includes sizing guide, buffer, cuticle pusher, alcohol wipes, and extra adhesive tabs.",
    artwork: () => nailArtwork("#C9B9A6", "#787166")
  },
  {
    id: "bouquet-mini",
    name: "Petite Studio Posy",
    category: "Bouquets",
    subcategory: "Mini Bouquet",
    price: 650,
    variants: ["Kraft Wrap", "Linen Ribbon"],
    description: "Compact hand-tied mini bouquet of seasonal blooms and dried filler stems.",
    artwork: () => bouquetArtwork("#F5D8E3", "#CF2E6A", "#FFF8FA", 0.78)
  },
  {
    id: "bouquet-only-flowers",
    name: "Seasonal Loose Flower Bunch",
    category: "Bouquets",
    subcategory: "Only Flowers",
    price: 850,
    variants: ["Warm Tones", "Pastel Mix"],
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
    variants: ["Terracotta Wrap", "Ivory Wrap"],
    description: "Generous multi-layered floral arrangement crafted for milestones, anniversaries, and gifting.",
    artwork: (v) => bouquetArtwork(v === "Ivory Wrap" ? "#FFFFFF" : "#CF2E6A", "#FF8FB6", "#FFF8FA", 1.15)
  },
  {
    id: "resin-aarti-plate",
    name: "Resin Aarti Thali",
    category: "Resin",
    subcategory: "Aarti Plate",
    price: 1450,
    variants: ["Ivory & Gold", "Crimson & Gold"],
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
    artwork: () => resinPlateArtwork("#DFD5C5", "#8A5E3B")
  },
  {
    id: "resin-watch",
    name: "Customised Resin Wall Clock",
    category: "Resin",
    subcategory: "Customise Watch",
    price: 2200,
    variants: ["12-inch Geode", "14-inch Ocean"],
    description: "Silent-sweep wall watch poured in layered pigmented resin with metallic hour markers.",
    artwork: (v) => `
      <svg viewBox="0 0 320 240" width="320" height="240" fill="none" aria-hidden="true">
        <rect width="320" height="240" fill="#FFEEF4"/>
        <circle cx="160" cy="120" r="70" fill="${v === "14-inch Ocean" ? "#77A8B8" : "#FFF8FA"}" stroke="#E8B468" stroke-width="4"/>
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
    description: "Serene altar frame cast in pearl-white resin with embedded sacred calligraphy.",
    artwork: () => resinFrameArtwork("#F7F4EF", "#DFD5C5", "#C59B4F")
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

const STORAGE_KEY = "bhanjan_studio_bag_v1";

const state = {
  category: "all",
  subcategory: "all",
  search: "",
  sort: "featured",
  promoCode: "",
  cart: loadCart(),
  deliveryDetails: null
};

const els = {
  grid: document.getElementById("product-grid"),
  emptyCatalog: document.getElementById("empty-catalog"),
  resetFiltersBtn: document.getElementById("reset-filters-btn"),
  searchInput: document.getElementById("search-input"),
  sortSelect: document.getElementById("sort-select"),
  categoryButtons: document.querySelectorAll(".filter-chip"),
  subcategoryBar: document.getElementById("subcategory-bar"),
  cartCount: document.getElementById("cart-count"),
  cartDialog: document.getElementById("cart-dialog"),
  openCartBtn: document.getElementById("open-cart-btn"),
  cartItems: document.getElementById("cart-items"),
  cartFooter: document.getElementById("cart-footer"),
  promoForm: document.getElementById("promo-form"),
  promoInput: document.getElementById("promo-input"),
  promoFeedback: document.getElementById("promo-feedback"),
  cartSubtotal: document.getElementById("cart-subtotal"),
  cartDiscountRow: document.getElementById("cart-discount-row"),
  cartDiscount: document.getElementById("cart-discount"),
  cartShipping: document.getElementById("cart-shipping"),
  cartTotal: document.getElementById("cart-total"),
  proceedCheckoutBtn: document.getElementById("proceed-checkout-btn"),
  quickViewDialog: document.getElementById("quick-view-dialog"),
  qvContent: document.getElementById("qv-content"),
  checkoutDialog: document.getElementById("checkout-dialog"),
  checkoutStepLabel: document.getElementById("checkout-step-label"),
  checkoutDeliveryForm: document.getElementById("checkout-delivery-form"),
  checkoutStep1Total: document.getElementById("checkout-step1-total"),
  checkoutPaymentForm: document.getElementById("checkout-payment-form"),
  checkoutStep2Total: document.getElementById("checkout-step2-total"),
  paymentUpiFields: document.getElementById("payment-upi-fields"),
  paymentCardFields: document.getElementById("payment-card-fields"),
  paymentCodFields: document.getElementById("payment-cod-fields"),
  cardNumberInput: document.getElementById("card-number"),
  backToDeliveryBtn: document.getElementById("back-to-delivery-btn"),
  payNowBtn: document.getElementById("pay-now-btn"),
  checkoutConfirmation: document.getElementById("checkout-confirmation"),
  confirmationMessage: document.getElementById("confirmation-message"),
  confirmationReceipt: document.getElementById("confirmation-receipt"),
  printReceiptBtn: document.getElementById("print-receipt-btn"),
  closeConfirmationBtn: document.getElementById("close-confirmation-btn"),
  mobileNavPopover: document.getElementById("mobile-nav-popover"),
  toast: document.getElementById("toast"),
  footerYear: document.getElementById("footer-year")
};

let toastTimer = null;

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

function formatPrice(amount) {
  return CURRENCY_FORMAT.format(amount);
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2400);
}

function bumpCartBadge() {
  els.cartCount.classList.remove("is-bumped");
  void els.cartCount.offsetWidth;
  els.cartCount.classList.add("is-bumped");
  setTimeout(() => els.cartCount.classList.remove("is-bumped"), 200);
}

function selectCategory(category) {
  state.category = category;
  state.subcategory = "all";
  els.categoryButtons.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.category === category)));
  renderSubcategories();
  renderCatalog();
}

function renderSubcategories() {
  const subs = SUBCATEGORIES[state.category];
  if (!subs) {
    els.subcategoryBar.hidden = true;
    els.subcategoryBar.replaceChildren();
    return;
  }

  els.subcategoryBar.hidden = false;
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

  els.subcategoryBar.replaceChildren(fragment);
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
      return filtered.toSorted((a, b) => a.price - b.price);
    case "price-desc":
      return filtered.toSorted((a, b) => b.price - a.price);
    case "name-asc":
      return filtered.toSorted((a, b) => a.name.localeCompare(b.name));
    default:
      return filtered;
  }
}

function renderCatalog() {
  const items = getFilteredProducts();
  els.emptyCatalog.hidden = items.length > 0;

  const fragment = document.createDocumentFragment();
  for (const product of items) {
    const card = document.createElement("article");
    card.className = "product-card";
    const defaultVariant = product.variants[0];

    card.innerHTML = `
      <button type="button" class="product-thumb" data-action="quick-view" data-id="${product.id}" aria-label="View ${product.name}">
        ${product.artwork(defaultVariant)}
      </button>
      <div class="product-meta">
        <span class="product-category">${product.category} &middot; ${product.subcategory}</span>
        <div class="product-title-row">
          <h3>${product.name}</h3>
          <span class="product-price">${formatPrice(product.price)}</span>
        </div>
        <p class="product-desc">${product.description}</p>
      </div>
      <div class="product-actions">
        <button type="button" class="btn btn-primary" data-action="add" data-id="${product.id}">Add to bag</button>
        <button type="button" class="btn btn-secondary" data-action="quick-view" data-id="${product.id}">Details</button>
      </div>
    `;
    fragment.appendChild(card);
  }

  els.grid.replaceChildren(fragment);
}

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

function renderCart() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  els.cartCount.textContent = String(totalCount);

  if (state.cart.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.innerHTML = `<p>Your bag is currently empty.</p>`;
    els.cartItems.replaceChildren(empty);
    els.cartFooter.hidden = true;
    return;
  }

  els.cartFooter.hidden = false;
  const fragment = document.createDocumentFragment();

  state.cart.forEach((entry, idx) => {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    if (!product) return;

    const noteHtml = entry.note ? `<span>Note: ${entry.note}</span>` : "";
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-thumb">${product.artwork(entry.variant)}</div>
      <div class="cart-item-details">
        <strong>${product.name}</strong>
        <span>${entry.variant} &middot; <span class="tabular-nums">${formatPrice(product.price)}</span></span>
        ${noteHtml}
        <div class="qty-stepper" aria-label="Quantity for ${product.name}">
          <button type="button" data-cart-action="dec" data-index="${idx}" aria-label="Decrease quantity">&minus;</button>
          <span>${entry.qty}</span>
          <button type="button" data-cart-action="inc" data-index="${idx}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button type="button" class="remove-btn" data-cart-action="remove" data-index="${idx}">Remove</button>
    `;
    fragment.appendChild(row);
  });

  els.cartItems.replaceChildren(fragment);

  const { subtotal, discount, shipping, total } = computeTotals();
  els.cartSubtotal.textContent = formatPrice(subtotal);
  els.cartDiscountRow.hidden = discount === 0;
  els.cartDiscount.textContent = `-${formatPrice(discount)}`;
  els.cartShipping.textContent = shipping === 0 ? "Complimentary" : formatPrice(shipping);
  els.cartTotal.textContent = formatPrice(total);
}

function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  let selectedVariant = product.variants[0];

  const renderModal = () => {
    const variantsHtml = product.variants
      .map(
        (v) =>
          `<button type="button" class="variant-btn" data-variant="${v}" aria-pressed="${v === selectedVariant}">${v}</button>`
      )
      .join("");

    els.qvContent.innerHTML = `
      <div class="qv-media">${product.artwork(selectedVariant)}</div>
      <div class="qv-info">
        <span class="product-category">${product.category} &middot; ${product.subcategory}</span>
        <h2 id="qv-title">${product.name}</h2>
        <p class="product-price">${formatPrice(product.price)}</p>
        <p class="product-desc">${product.description}</p>
        <div>
          <span class="product-category">Option</span>
          <div class="variant-row">${variantsHtml}</div>
        </div>
        <div class="form-field">
          <label for="qv-note">Customisation note (optional)</label>
          <input id="qv-note" type="text" placeholder="e.g. Name on plate or nail size" />
        </div>
        <button type="button" class="btn btn-primary btn-full" id="qv-add-btn">Add to bag</button>
      </div>
    `;
  };

  renderModal();
  els.quickViewDialog.showModal();

  els.qvContent.onclick = (event) => {
    const variantBtn = event.target.closest("[data-variant]");
    if (variantBtn) {
      selectedVariant = variantBtn.dataset.variant;
      renderModal();
      return;
    }
    if (event.target.closest("#qv-add-btn")) {
      const noteInput = document.getElementById("qv-note");
      const note = noteInput ? noteInput.value.trim() : "";
      addToCart(product.id, selectedVariant, 1, note);
      els.quickViewDialog.close();
    }
  };
}

function setCheckoutStep(step) {
  els.checkoutDeliveryForm.hidden = step !== 1;
  els.checkoutPaymentForm.hidden = step !== 2;
  els.checkoutConfirmation.hidden = step !== 3;

  if (step === 1) els.checkoutStepLabel.textContent = "Step 1 of 2 · Delivery Details";
  if (step === 2) els.checkoutStepLabel.textContent = "Step 2 of 2 · Mockup Payment";
  if (step === 3) els.checkoutStepLabel.textContent = "Order Confirmed";
}

function initScrollReveals() {
  const targets = document.querySelectorAll("[data-reveal]");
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

function initEvents() {
  document.querySelectorAll("[data-nav-category]").forEach((link) => {
    link.addEventListener("click", () => {
      selectCategory(link.dataset.navCategory);
      if (els.mobileNavPopover?.matches(":popover-open")) {
        els.mobileNavPopover.hidePopover();
      }
    });
  });

  els.categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => selectCategory(btn.dataset.category));
  });

  els.subcategoryBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-subcategory]");
    if (!btn) return;
    state.subcategory = btn.dataset.subcategory;
    renderSubcategories();
    renderCatalog();
  });

  els.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  els.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  els.resetFiltersBtn.addEventListener("click", () => {
    state.search = "";
    state.sort = "featured";
    els.searchInput.value = "";
    els.sortSelect.value = "featured";
    selectCategory("all");
  });

  els.grid.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-action]");
    if (!trigger) return;
    const { action, id } = trigger.dataset;
    if (action === "add") addToCart(id);
    if (action === "quick-view") openQuickView(id);
  });

  els.openCartBtn.addEventListener("click", () => {
    renderCart();
    els.cartDialog.showModal();
  });

  els.cartItems.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cart-action]");
    if (!btn) return;
    const idx = Number(btn.dataset.index);
    const { cartAction } = btn.dataset;
    if (cartAction === "inc") updateCartQty(idx, 1);
    if (cartAction === "dec") updateCartQty(idx, -1);
    if (cartAction === "remove") updateCartQty(idx, -Infinity);
  });

  els.promoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = els.promoInput.value.trim().toUpperCase();
    els.promoFeedback.hidden = false;
    if (code === "BHANJAN10") {
      state.promoCode = code;
      els.promoFeedback.textContent = "10% studio discount applied.";
    } else {
      state.promoCode = "";
      els.promoFeedback.textContent = "Invalid code. Try BHANJAN10 for 10% off.";
    }
    renderCart();
  });

  [els.cartDialog, els.quickViewDialog, els.checkoutDialog].forEach((dialog) => {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  });

  els.proceedCheckoutBtn.addEventListener("click", () => {
    const { total } = computeTotals();
    els.checkoutStep1Total.textContent = formatPrice(total);
    els.checkoutStep2Total.textContent = formatPrice(total);
    setCheckoutStep(1);
    els.cartDialog.close();
    els.checkoutDialog.showModal();
  });

  els.checkoutDeliveryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(els.checkoutDeliveryForm);
    state.deliveryDetails = {
      name: String(fd.get("name") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      address: String(fd.get("address") || "").trim(),
      note: String(fd.get("note") || "").trim()
    };
    setCheckoutStep(2);
  });

  els.backToDeliveryBtn.addEventListener("click", () => setCheckoutStep(1));

  els.checkoutPaymentForm.addEventListener("change", (e) => {
    if (e.target.name !== "paymentMethod") return;
    const method = e.target.value;
    els.paymentUpiFields.hidden = method !== "UPI";
    els.paymentCardFields.hidden = method !== "Card";
    els.paymentCodFields.hidden = method !== "COD";
  });

  els.cardNumberInput.addEventListener("input", (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 16);
    e.target.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  });

  els.checkoutPaymentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(els.checkoutPaymentForm);
    const paymentMethod = String(fd.get("paymentMethod") || "UPI");
    const totals = computeTotals();
    const itemCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const orderRef = `BS-${Date.now().toString().slice(-6)}`;

    els.payNowBtn.disabled = true;
    els.payNowBtn.textContent = "Processing...";

    setTimeout(() => {
      els.payNowBtn.disabled = false;
      els.payNowBtn.textContent = "Pay now";

      const customer = state.deliveryDetails || { name: "Guest", address: "" };
      els.confirmationMessage.textContent = `Thank you, ${customer.name}. Your order ${orderRef} is confirmed.`;

      els.confirmationReceipt.innerHTML = `
        <div class="receipt-row"><span>Order Reference</span><strong class="tabular-nums">${orderRef}</strong></div>
        <div class="receipt-row"><span>Items</span><span class="tabular-nums">${itemCount}</span></div>
        <div class="receipt-row"><span>Payment Method</span><span>${paymentMethod} (${paymentMethod === "COD" ? "Pay on Delivery" : "Paid · Mockup"})</span></div>
        <div class="receipt-row"><span>Total Paid</span><strong class="tabular-nums">${formatPrice(totals.total)}</strong></div>
        ${customer.note ? `<div class="receipt-row"><span>Custom Note</span><span>${customer.note}</span></div>` : ""}
      `;

      state.cart = [];
      state.promoCode = "";
      els.promoInput.value = "";
      els.promoFeedback.hidden = true;
      saveCart();
      renderCart();

      els.checkoutDeliveryForm.reset();
      els.checkoutPaymentForm.reset();
      els.paymentUpiFields.hidden = false;
      els.paymentCardFields.hidden = true;
      els.paymentCodFields.hidden = true;

      setCheckoutStep(3);
    }, 900);
  });

  els.printReceiptBtn.addEventListener("click", () => window.print());
  els.closeConfirmationBtn.addEventListener("click", () => els.checkoutDialog.close());
}

els.footerYear.textContent = String(new Date().getFullYear());
renderSubcategories();
renderCatalog();
renderCart();
initEvents();
initScrollReveals();
