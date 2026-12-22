function artSvg(title, subtitle, background, accent, shape) {
  const icon = shape === "bag"
    ? `<path d="M155 120h90l12 155H143z" fill="${accent}" opacity=".9"/><path d="M175 125c0-48 50-48 50 0" fill="none" stroke="#20201d" stroke-width="8"/>`
    : shape === "watch"
    ? `<rect x="188" y="70" width="24" height="210" rx="12" fill="#b99a5f"/><circle cx="200" cy="175" r="62" fill="${accent}" stroke="#20201d" stroke-width="8"/>`
    : shape === "shoe"
    ? `<path d="M95 205c55-5 93-54 125-25 26 24 90 25 116 55 12 14 3 35-18 35H112c-36 0-44-42-17-65z" fill="${accent}"/><path d="M110 238h210" stroke="#20201d" stroke-width="6"/>`
    : shape === "home"
    ? `<path d="M110 185l90-95 90 95v92H110z" fill="${accent}"/><rect x="178" y="205" width="44" height="72" fill="#f4efe4"/><path d="M110 185h180" stroke="#20201d" stroke-width="8"/>`
    : `<circle cx="200" cy="175" r="105" fill="${accent}" opacity=".9"/><path d="M135 250c5-94 25-150 65-150s60 56 65 150" fill="none" stroke="#20201d" stroke-width="8"/>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="${background}"/><text x="28" y="42" fill="#20201d" font-family="Arial" font-size="18" font-weight="700">${title}</text><text x="28" y="67" fill="#77736b" font-family="Arial" font-size="12">${subtitle}</text>${icon}</svg>`)}`;
}

const categories = [
  { name: "Women", image: artSvg("WOMEN", "The everyday edit", "#d9cbb8", "#8f6f57", "fashion") },
  { name: "Men", image: artSvg("MEN", "Modern essentials", "#b7bdad", "#596553", "fashion") },
  { name: "Accessories", image: artSvg("ACCESSORIES", "The finishing touch", "#d8c3a2", "#b77b42", "bag") },
  { name: "Home", image: artSvg("HOME", "Soft living", "#cbd1c8", "#7e927e", "home") }
];

const products = [
  { id: 1, name: "Classic Linen Shirt", type: "Women · Ivory", price: 2499, badge: "Bestseller", image: artSvg("LINEN", "Ivory shirt", "#ded6c8", "#a99a82", "fashion") },
  { id: 2, name: "Structured Leather Tote", type: "Accessories · Tan", price: 4299, badge: "New", image: artSvg("TOTE", "Tan leather", "#d7c2a6", "#a96f43", "bag") },
  { id: 3, name: "Relaxed Cotton Jacket", type: "Men · Sage", price: 3799, badge: "", image: artSvg("JACKET", "Sage cotton", "#c4cbbd", "#697663", "fashion") },
  { id: 4, name: "Minimal Gold Watch", type: "Accessories · Gold", price: 5999, badge: "Limited", image: artSvg("WATCH", "Gold collection", "#ded4bb", "#c3a66a", "watch") },
  { id: 5, name: "Soft Knit Cardigan", type: "Women · Oat", price: 2999, badge: "New", image: artSvg("KNIT", "Oat cardigan", "#ddd5c7", "#c0ae91", "fashion") },
  { id: 6, name: "Everyday Sneakers", type: "Men · White", price: 3499, badge: "", image: artSvg("SNEAKER", "White everyday", "#d9d9d2", "#f7f5ed", "shoe") }
];

let cart = JSON.parse(localStorage.getItem("rsb-cart") || "[]");

const categoryGrid = document.getElementById("categoryGrid");
categoryGrid.innerHTML = categories.map(category => `
  <article class="category-card" tabindex="0">
    <img src="${category.image}" alt="${category.name} collection" loading="lazy">
    <div>${category.name}<span>↗</span></div>
  </article>
`).join("");

const productGrid = document.getElementById("productGrid");
function renderProducts(list = products) {
  productGrid.innerHTML = list.map(product => `
    <article class="product-card" data-name="${product.name.toLowerCase()}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="badge">${product.badge}</span>` : ""}
        <button class="wishlist" aria-label="Add ${product.name} to wishlist">♡</button>
        <button class="add-btn" data-id="${product.id}">Add to bag</button>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.type}</p>
        <strong>Rs. ${product.price.toLocaleString("en-IN")}</strong>
      </div>
    </article>
  `).join("");
}
renderProducts();

function formatPrice(value) {
  return `Rs. ${value.toLocaleString("en-IN")}`;
}

function saveCart() {
  localStorage.setItem("rsb-cart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("drawerCount").textContent = `(${count})`;
  document.getElementById("cartSubtotal").textContent = formatPrice(subtotal);
  const cartItems = document.getElementById("cartItems");
  if (!cart.length) {
    cartItems.innerHTML = `<p class="empty-cart">Your bag is empty</p>`;
    return;
  }
  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h4>${item.name}</h4>
        <p>${item.type}</p>
        <div class="qty">
          <button data-action="minus" data-id="${item.id}" aria-label="Decrease quantity">−</button>
          <span>${item.qty}</span>
          <button data-action="plus" data-id="${item.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div>
        <strong>${formatPrice(item.price * item.qty)}</strong>
        <button class="remove-item" data-action="remove" data-id="${item.id}" aria-label="Remove ${item.name}">×</button>
      </div>
    </div>
  `).join("");
}
renderCart();

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

const drawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
function openCart() {
  drawer.classList.add("open");
  overlay.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}
function closeCart() {
  drawer.classList.remove("open");
  overlay.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

document.addEventListener("click", event => {
  const addButton = event.target.closest(".add-btn");
  if (addButton) {
    const product = products.find(item => item.id === Number(addButton.dataset.id));
    const existing = cart.find(item => item.id === product.id);
    if (existing) existing.qty += 1;
    else cart.push({ ...product, qty: 1 });
    saveCart();
    showToast(`${product.name} added to your bag`);
  }

  const qtyButton = event.target.closest("[data-action]");
  if (qtyButton) {
    const id = Number(qtyButton.dataset.id);
    const item = cart.find(product => product.id === id);
    if (!item) return;
    if (qtyButton.dataset.action === "plus") item.qty += 1;
    if (qtyButton.dataset.action === "minus") item.qty -= 1;
    if (qtyButton.dataset.action === "remove" || item.qty <= 0) cart = cart.filter(product => product.id !== id);
    saveCart();
  }

  const wishlist = event.target.closest(".wishlist");
  if (wishlist) {
    wishlist.classList.toggle("liked");
    wishlist.textContent = wishlist.classList.contains("liked") ? "♥" : "♡";
  }
});

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

const searchPanel = document.getElementById("searchPanel");
document.getElementById("searchBtn").addEventListener("click", () => {
  searchPanel.classList.add("open");
  document.getElementById("searchInput").focus();
});
document.getElementById("closeSearch").addEventListener("click", () => searchPanel.classList.remove("open"));
document.getElementById("searchInput").addEventListener("input", event => {
  const term = event.target.value.trim().toLowerCase();
  renderProducts(term ? products.filter(product => `${product.name} ${product.type}`.toLowerCase().includes(term)) : products);
});

document.getElementById("menuBtn").addEventListener("click", () => {
  document.querySelector("nav").classList.toggle("open");
});

document.getElementById("nextProducts").addEventListener("click", () => {
  document.getElementById("featured").scrollIntoView({ behavior: "smooth" });
  renderProducts([...products.slice(2), ...products.slice(0, 2)]);
});
document.getElementById("prevProducts").addEventListener("click", () => renderProducts(products));

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) showToast("Your bag is empty");
  else showToast("Checkout is ready to connect");
});
