// File: assets/js/app.js

// CONFIG
const WHATSAPP_NUMBER = "27739909937"; // Replace with your SA number (no +, include country code)
const CURRENCY = "R"; // South African Rand display

// PRODUCT CATALOG
const PRODUCTS = [
  {
    id: "ts-astro-rift",
    name: "Kay Tee",
    price: 399,
    img: "/img/kofUniexT.jpg",
    category: "Arcade Classics",
    colors: ["Black", "Neon Purple"],
    sizes: ["S", "M", "L", "XL"],
    badge: "",
    desc: "Warp-core neon print with parallax starfield motif.",
  },
  {
    id: "ts-ki-combo",
    name: "Terry Tee",
    price: 429,
    img: "/img/kofxvTerry.webp",
    category: "Archde Classics",
    colors: ["Jet Black", "Crimson"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    badge: "",
    desc: "Glitched type, scanlines, and arcade cabinet callouts.",
  },
  {
    id: "ts-pixel-hero",
    name: "Kyo Tee",
    price: 379,
    img: "/img/kofxvK.webp",
    category: "Arcade Classics",
    colors: ["Navy", "Retro Blue"],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: "",
    desc: "16-bit sprite dash in a synthwave canyon.",
  },
  {
    id: "ts-quarter-master",
    name: "Kof Team Tee",
    price: 389,
    img: "/img/Fighting_team_KOF95.webp",
    category: "Arcade Classics",
    colors: ["Black", "Graphite"],
    sizes: ["S", "M", "L", "XL"],
    badge: "",
    desc: "Blinking 'INSERT COIN' homage with CRT flicker ink.",
  },
  {
    id: "ts-astro-rift",
    name: "Astro Rift Tee",
    price: 399,
    img: "/img/kof97.jpg",
    category: "Arcade Classics",
    colors: ["Black", "Neon Purple"],
    sizes: ["S", "M", "L", "XL"],
    badge: "",
    desc: "Warp-core neon print with parallax starfield motif.",
  },
  {
    id: "ts-ki-combo",
    name: "Combo Breaker Tee",
    price: 429,
    img: "/img/kof97.webp",
    category: "Arcade Classics",
    colors: ["Jet Black", "Crimson"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    badge: "",
    desc: "Glitched type, scanlines, and arcade cabinet callouts.",
  },
  {
    id: "ts-pixel-hero",
    name: "Premium Tee",
    price: 379,
    img: "/img/kofpremium.jpg",
    category: "Arcade Classics",
    colors: ["Navy", "Retro Blue"],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: "",
    desc: "16-bit sprite dash in a synthwave canyon.",
  },
  {
    id: "ts-quarter-master",
    name: "Kof Sweatshirt",
    price: 389,
    img: "/img/kof97sweatshirt.webp",
    category: "Arcade Classics",
    colors: ["Black", "Graphite"],
    sizes: ["S", "M", "L", "XL"],
    badge: "",
    desc: "Blinking 'INSERT COIN' homage with CRT flicker ink.",
  },
];

// STATE
const Cart = {
  key: "tycun_cart_v1",
  items: [],
  load() {
    try {
      this.items = JSON.parse(localStorage.getItem(this.key)) || [];
    } catch {
      this.items = [];
    }
    this.render();
  },
  save() {
    localStorage.setItem(this.key, JSON.stringify(this.items));
    this.render();
  },
  add(item) {
    // item: {id, name, price, qty, size, color}
    const existing = this.items.find(
      (i) => i.id === item.id && i.size === item.size && i.color === item.color
    );
    if (existing) {
      existing.qty += item.qty;
    } else {
      this.items.push(item);
    }
    this.save();
  },
  remove(index) {
    this.items.splice(index, 1);
    this.save();
  },
  clear() {
    this.items = [];
    this.save();
  },
  total() {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  },
  count() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  },
  render() {
    const countEl = document.querySelectorAll("[data-cart-count]");
    countEl.forEach((el) => (el.textContent = this.count()));
    const list = document.querySelector("#cartList");
    const totalEl = document.querySelector("#cartTotal");
    if (!list || !totalEl) return;

    list.innerHTML = "";
    this.items.forEach((i, idx) => {
      const li = document.createElement("div");
      li.className =
        "d-flex justify-content-between align-items-start mb-3 pb-3 border-bottom border-secondary";
      li.innerHTML = `
        <div class="me-3">
          <div class="fw-bold">${i.name}</div>
          <div class="xs">${i.color} • ${i.size}</div>
          <div class="xs">Qty: ${i.qty}</div>
        </div>
        <div class="text-end">
          <div>${CURRENCY} ${(i.price * i.qty).toFixed(2)}</div>
          <button class="btn btn-sm btn-outline-light mt-2" data-remove="${idx}">Remove</button>
        </div>
      `;
      list.appendChild(li);
    });
    totalEl.textContent = `${CURRENCY} ${this.total().toFixed(2)}`;
    list.querySelectorAll("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () =>
        this.remove(parseInt(btn.dataset.remove, 10))
      );
    });
  },
  checkoutWhatsApp() {
    if (this.items.length === 0) return;
    const lines = [];
    lines.push("TYCUN STUDIO Order:");
    this.items.forEach((i, idx) => {
      lines.push(
        `${idx + 1}. ${i.name} — ${i.color}/${i.size} x${
          i.qty
        } = ${CURRENCY} ${(i.price * i.qty).toFixed(2)}`
      );
    });
    lines.push(`Total: ${CURRENCY} ${this.total().toFixed(2)}`);
    lines.push("Delivery address:");
    lines.push("Notes:");

    const text = encodeURIComponent(lines.join("\n"));
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
    window.open(url, "_blank");
  },
};

// RENDER HELPERS
function renderProducts(container, filters = {}) {
  const el = document.querySelector(container);
  if (!el) return;
  let list = PRODUCTS.slice();
  if (filters.category && filters.category !== "All") {
    list = list.filter((p) => p.category === filters.category);
  }
  el.innerHTML = list
    .map(
      (p) => `
    <div class="col-6 col-md-4 col-lg-3 mb-4">
      <div class="card product-card h-100 crt">
        <div class="ratio ratio-1x1 pixel-frame">
          <img src="${p.img}" class="card-img-top" alt="${p.name}">
        </div>
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <h6 class="card-title mb-0">${p.name}</h6>
            ${
              p.badge
                ? `<span class="badge bg-warning text-dark">${p.badge}</span>`
                : ""
            }
          </div>
          <div class="xs mb-2">${p.category}</div>
          <div class="mb-3 fw-bold">${CURRENCY} ${p.price.toFixed(2)}</div>
          <div class="mt-auto d-grid gap-2">

            <a href="shop.html#${p.id}" class="btn btn-outline-light">View</a>


            <button class="btn btn-neon" data-quickadd="${p.id}">Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  `
    )
    .join("");

  el.querySelectorAll("[data-quickadd]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prod = PRODUCTS.find((pp) => pp.id === btn.dataset.quickadd);
      Cart.add({
        id: prod.id,
        name: prod.name,
        price: prod.price,
        qty: 1,
        size: prod.sizes[0],
        color: prod.colors[0],
      });
    });
  });
}

// FILTER UI
function setupFilters() {
  const container = document.querySelector("#filterPills");
  if (!container) return;
  const cats = ["All", ...new Set(PRODUCTS.map((p) => p.category))];
  container.innerHTML = cats
    .map(
      (c, i) =>
        `<button class="btn btn-sm me-2 mb-2 filter-pill ${
          i === 0 ? "active" : ""
        }" data-cat="${c}">${c}</button>`
    )
    .join("");
  container.querySelectorAll("[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      container
        .querySelectorAll(".filter-pill")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts("#shopGrid", { category: btn.dataset.cat });
    });
  });
}

// PRODUCT DEEP LINK (for shop.html#id)
function hydrateProductDetail() {
  const anchorId = decodeURIComponent(location.hash.replace("#", ""));
  if (!anchorId) return;
  const p = PRODUCTS.find((pp) => pp.id === anchorId);
  if (!p) return;
  const modalEl = document.getElementById("productModal");
  if (!modalEl) return;

  modalEl.querySelector("[data-p-name]").textContent = p.name;
  modalEl.querySelector("[data-p-img]").src = p.img;
  modalEl.querySelector(
    "[data-p-price]"
  ).textContent = `${CURRENCY} ${p.price.toFixed(2)}`;
  modalEl.querySelector("[data-p-desc]").textContent = p.desc;

  const sizeSel = modalEl.querySelector("[data-p-sizes]");
  const colorSel = modalEl.querySelector("[data-p-colors]");
  sizeSel.innerHTML = p.sizes
    .map((s) => `<option value="${s}">${s}</option>`)
    .join("");
  colorSel.innerHTML = p.colors
    .map((c) => `<option value="${c}">${c}</option>`)
    .join("");

  const addBtn = modalEl.querySelector("[data-p-add]");
  addBtn.onclick = () => {
    const size = sizeSel.value;
    const color = colorSel.value;
    const qty = parseInt(
      modalEl.querySelector("[data-p-qty]").value || "1",
      10
    );
    Cart.add({ id: p.id, name: p.name, price: p.price, qty, size, color });
  };

  const bsModal = new bootstrap.Modal(modalEl);
  bsModal.show();
}

// NEWSLETTER modal
function setupNewsletterModal() {
  const modalEl = document.getElementById("newsletterModal");
  if (!modalEl) return;
  if (sessionStorage.getItem("tycun_newsletter_seen")) return;
  setTimeout(() => {
    sessionStorage.setItem("tycun_newsletter_seen", "1");
    new bootstrap.Modal(modalEl).show();
  }, 1800);
}

// Cart buttons
function setupCartActions() {
  const checkoutBtns = document.querySelectorAll("[data-checkout-wa]");
  checkoutBtns.forEach((btn) =>
    btn.addEventListener("click", () => Cart.checkoutWhatsApp())
  );
  const clearBtns = document.querySelectorAll("[data-cart-clear]");
  clearBtns.forEach((btn) => btn.addEventListener("click", () => Cart.clear()));
}

// INIT
document.addEventListener("DOMContentLoaded", () => {
  Cart.load();
  renderProducts("#featuredGrid");
  renderProducts("#shopGrid");
  setupFilters();
  hydrateProductDetail();
  setupNewsletterModal();
  setupCartActions();
});
