/* ============ World of Energy — app.js ============ */

// ---------- Product catalog ----------
const PRODUCTS = [
  { id: 1,  cat: "car",    emoji: "🚗", tag: "Bosch",  name: "Bosch S4 60Ah 540A",                    specs: "12V · 60Ah · 540A EN · 242×175×190mm", price: 95,   pop: 98 },
  { id: 2,  cat: "car",    emoji: "🚗", tag: "Varta",  name: "Varta Blue Dynamic 74Ah",               specs: "12V · 74Ah · 680A EN",                 price: 118,  pop: 95 },
  { id: 3,  cat: "car",    emoji: "🚗", tag: "Exide",  name: "Exide Premium 77Ah Carbon Boost",       specs: "12V · 77Ah · 760A EN",                 price: 129,  pop: 88 },
  { id: 4,  cat: "car",    emoji: "🚗", tag: "AGM",    name: "Varta Silver AGM 70Ah Start-Stop",      specs: "12V · 70Ah · 760A EN · AGM",           price: 189,  pop: 92 },
  { id: 5,  cat: "car",    emoji: "🚗", tag: "Banner", name: "Banner Power Bull 62Ah",                specs: "12V · 62Ah · 550A EN",                 price: 89,   pop: 80 },
  { id: 6,  cat: "hybrid", emoji: "🔋", tag: "Toyota", name: "Μπαταρία Toyota Prius Gen 2 (Ανακ/νη)", specs: "201.6V NiMH · Έλεγχος ανά κυψέλη · Εγγύηση 2 έτη", price: 1100, pop: 99 },
  { id: 7,  cat: "hybrid", emoji: "🔋", tag: "Toyota", name: "Μπαταρία Toyota Yaris Hybrid",          specs: "144V NiMH · Τοποθέτηση & διάγνωση",    price: 1250, pop: 96 },
  { id: 8,  cat: "hybrid", emoji: "🔋", tag: "Honda",  name: "Μπαταρία Honda Civic IMA (Ανακ/νη)",    specs: "158V NiMH · Εγγύηση 18 μήνες",         price: 1100, pop: 90 },
  { id: 9,  cat: "hybrid", emoji: "🔋", tag: "Lexus",  name: "Μπαταρία Lexus RX450h Lithium",         specs: "288V · Lithium-ion · Εγγύηση 3 έτη",   price: 3300, pop: 85 },
  { id: 10, cat: "moto",   emoji: "🏍️", tag: "AGM",    name: "Yuasa YTX9-BS AGM",                     specs: "12V · 8Ah · 135A · Χωρίς συντήρηση",   price: 52,   pop: 87 },
  { id: 11, cat: "moto",   emoji: "🏍️", tag: "Lithium", name: "Shido Lithium LTX12-BS",               specs: "12V · Lithium · -70% βάρος",           price: 96,   pop: 78 },
  { id: 12, cat: "marine", emoji: "⛵", tag: "Deep Cycle", name: "Exide Dual Marine 80Ah",            specs: "12V · 80Ah · 510A · Dual purpose",     price: 165,  pop: 75 },
  { id: 13, cat: "marine", emoji: "⛵", tag: "AGM",    name: "Optima Blue Top D34M",                  specs: "12V · 55Ah · 870A · Spiral AGM",       price: 335,  pop: 70 },
  { id: 14, cat: "solar",  emoji: "☀️", tag: "Solar",  name: "Ultracell GEL 100Ah Deep Cycle",        specs: "12V · 100Ah · GEL · 1500 κύκλοι",      price: 219,  pop: 82 },
  { id: 15, cat: "solar",  emoji: "☀️", tag: "Lithium", name: "LiFePO4 12.8V 100Ah με BMS",           specs: "12.8V · 100Ah · 4000+ κύκλοι · Bluetooth", price: 449, pop: 84 },
  { id: 16, cat: "truck",  emoji: "🚚", tag: "SHD",    name: "Bosch T5 225Ah Heavy Duty",             specs: "12V · 225Ah · 1150A EN",               price: 289,  pop: 73 },
  { id: 17, cat: "truck",  emoji: "🚚", tag: "Varta",  name: "Varta ProMotive 180Ah",                 specs: "12V · 180Ah · 1000A EN",               price: 239,  pop: 71 },
  { id: 18, cat: "car",    emoji: "🚗", tag: "EFB",    name: "Exide EFB 65Ah Start-Stop",             specs: "12V · 65Ah · 650A EN · EFB",           price: 139,  pop: 86 },
];

const fmt = (n) => n.toLocaleString("el-GR", { style: "currency", currency: "EUR" });

// ---------- State ----------
let activeFilter = "all";
let searchTerm = "";
let sortMode = "pop";
let cart = JSON.parse(localStorage.getItem("woe-cart") || "[]");

// ---------- Elements ----------
const $ = (s) => document.querySelector(s);
const grid = $("#productGrid");
const emptyMsg = $("#emptyMsg");
const toast = $("#toast");

// ---------- Products rendering ----------
function visibleProducts() {
  let list = PRODUCTS.filter(
    (p) =>
      (activeFilter === "all" || p.cat === activeFilter) &&
      (p.name + " " + p.tag + " " + p.specs).toLowerCase().includes(searchTerm)
  );
  if (sortMode === "asc") list.sort((a, b) => a.price - b.price);
  else if (sortMode === "desc") list.sort((a, b) => b.price - a.price);
  else list.sort((a, b) => b.pop - a.pop);
  return list;
}

function renderProducts() {
  const list = visibleProducts();
  emptyMsg.hidden = list.length > 0;
  grid.innerHTML = list
    .map(
      (p) => `
    <article class="product-card reveal visible">
      <div class="product-img">${p.emoji}</div>
      <div class="product-body">
        <span class="product-tag">${p.tag}</span>
        <h3>${p.name}</h3>
        <p class="product-specs">${p.specs}</p>
        <div class="product-foot">
          <div class="price">${fmt(p.price)}<small>με ΦΠΑ</small></div>
          <button class="add-btn" data-add="${p.id}">+ Καλάθι</button>
        </div>
      </div>
    </article>`
    )
    .join("");
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-add]");
  if (btn) addToCart(Number(btn.dataset.add));
});

// Filters / search / sort
document.querySelectorAll(".chip").forEach((chip) =>
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeFilter = chip.dataset.filter;
    renderProducts();
  })
);
$("#searchInput").addEventListener("input", (e) => {
  searchTerm = e.target.value.trim().toLowerCase();
  renderProducts();
});
$("#sortSelect").addEventListener("change", (e) => {
  sortMode = e.target.value;
  renderProducts();
});

// Category cards jump to filtered products
document.querySelectorAll(".cat-card").forEach((card) =>
  card.addEventListener("click", () => {
    const chip = document.querySelector(`.chip[data-filter="${card.dataset.cat}"]`);
    if (chip) chip.click();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  })
);

// ---------- Cart ----------
function saveCart() {
  localStorage.setItem("woe-cart", JSON.stringify(cart));
}

function addToCart(id) {
  const item = cart.find((i) => i.id === id);
  if (item) item.qty++;
  else cart.push({ id, qty: 1 });
  saveCart();
  renderCart();
  const p = PRODUCTS.find((p) => p.id === id);
  showToast(`✅ «${p.name}» προστέθηκε στο καλάθι`);
}

function changeQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
  saveCart();
  renderCart();
}

function renderCart() {
  const itemsEl = $("#cartItems");
  const count = cart.reduce((s, i) => s + i.qty, 0);
  $("#cartCount").textContent = count;
  if (!cart.length) {
    itemsEl.innerHTML = `<p class="cart-empty">Το καλάθι σας είναι άδειο 🛒</p>`;
    $("#cartTotal").textContent = fmt(0);
    return;
  }
  let total = 0;
  itemsEl.innerHTML = cart
    .map((i) => {
      const p = PRODUCTS.find((p) => p.id === i.id);
      total += p.price * i.qty;
      return `
      <div class="cart-item">
        <span class="emoji">${p.emoji}</span>
        <div>
          <h4>${p.name}</h4>
          <div class="qty">
            <button data-dec="${p.id}" aria-label="Μείωση">−</button>
            <span>${i.qty}</span>
            <button data-inc="${p.id}" aria-label="Αύξηση">+</button>
          </div>
        </div>
        <span class="line-price">${fmt(p.price * i.qty)}</span>
      </div>`;
    })
    .join("");
  $("#cartTotal").textContent = fmt(total);
}

$("#cartItems").addEventListener("click", (e) => {
  const inc = e.target.closest("[data-inc]");
  const dec = e.target.closest("[data-dec]");
  if (inc) changeQty(Number(inc.dataset.inc), 1);
  if (dec) changeQty(Number(dec.dataset.dec), -1);
});

$("#clearCart").addEventListener("click", () => {
  cart = [];
  saveCart();
  renderCart();
});

$("#checkoutBtn").addEventListener("click", () => {
  if (!cart.length) return showToast("Το καλάθι σας είναι άδειο!");
  cart = [];
  saveCart();
  renderCart();
  closeCart();
  showToast("🎉 Η παραγγελία σας καταχωρήθηκε! Θα σας καλέσουμε για επιβεβαίωση.");
});

// Drawer open/close
const drawer = $("#cartDrawer");
const overlay = $("#overlay");
function openCart() { drawer.classList.add("open"); overlay.classList.add("show"); }
function closeCart() { drawer.classList.remove("open"); overlay.classList.remove("show"); $("#nav").classList.remove("open"); }
$("#cartBtn").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });

// ---------- Mobile nav ----------
$("#burger").addEventListener("click", () => {
  $("#nav").classList.toggle("open");
  overlay.classList.toggle("show");
});
document.querySelectorAll(".nav-link").forEach((l) => l.addEventListener("click", closeCart));

// Active nav highlight on scroll
const sections = [...document.querySelectorAll("section[id]")];
window.addEventListener("scroll", () => {
  const y = window.scrollY + 120;
  let current = sections[0]?.id;
  for (const s of sections) if (s.offsetTop <= y) current = s.id;
  document.querySelectorAll(".nav-link").forEach((l) =>
    l.classList.toggle("active", l.getAttribute("href") === "#" + current)
  );
});

// ---------- Battery finder ----------
$("#finderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const make = $("#fMake").value;
  const type = $("#fType").value;
  const map = { "Υβριδικό": "hybrid", "Μοτοσυκλέτα": "moto", "Συμβατικό": "car", "Start-Stop": "car" };
  const cat = map[type] || "all";
  const chip = document.querySelector(`.chip[data-filter="${cat}"]`);
  if (chip) chip.click();
  $("#searchInput").value = "";
  searchTerm = "";
  if (cat === "hybrid" && ["Toyota", "Honda", "Lexus"].includes(make)) {
    $("#searchInput").value = make;
    searchTerm = make.toLowerCase();
  }
  renderProducts();
  $("#finderNote").textContent = `Βρέθηκαν ${visibleProducts().length} μπαταρίες για ${make} (${type}). Δείτε τα αποτελέσματα παρακάτω 👇`;
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});

// ---------- Contact form ----------
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = e.target.name.value.trim();
  $("#formMsg").textContent = `Ευχαριστούμε, ${name}! Λάβαμε το μήνυμά σας και θα επικοινωνήσουμε μαζί σας σύντομα.`;
  e.target.reset();
});

// ---------- Toast ----------
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

// ---------- Scroll reveal ----------
const io = new IntersectionObserver(
  (entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add("visible")),
  { threshold: 0.12 }
);
document.querySelectorAll(".cat-card, .why-card, .review, .mini-card").forEach((el) => {
  el.classList.add("reveal");
  io.observe(el);
});

// ---------- Init ----------
$("#year").textContent = new Date().getFullYear();
renderProducts();
renderCart();
