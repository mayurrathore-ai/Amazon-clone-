const $ = id => document.getElementById(id);
const inr = n => "₹" + n.toLocaleString("en-IN");
let cart = load();
let category = "All", query = "", slideIdx = 0;

function load(){ try { return JSON.parse(localStorage.getItem("cart")) || []; } catch { return []; } }
function save(){ try { localStorage.setItem("cart", JSON.stringify(cart)); } catch {} }

/* ---------- Products ---------- */
function renderCategories(){
  [...new Set(PRODUCTS.map(p => p.cat))].forEach(c => {
    $("category").insertAdjacentHTML("beforeend", `<option>${c}</option>`);
  });
}
function stars(r){ const f = Math.round(r); return "★".repeat(f) + "☆".repeat(5 - f); }
function renderProducts(){
  const q = query.toLowerCase();
  const list = PRODUCTS.filter(p => (category === "All" || p.cat === category) && p.name.toLowerCase().includes(q));
  $("resultsTitle").textContent = q || category !== "All" ? `${list.length} result(s)` : "Featured products";
  $("grid").innerHTML = list.length ? list.map(p => `
    <article class="card">
      <div class="img">${p.emoji}</div>
      <h3>${p.name}</h3>
      <div class="stars">${stars(p.rating)} <small>${p.reviews.toLocaleString("en-IN")}</small></div>
      <div class="price">${inr(p.price)}<s>${inr(p.old)}</s></div>
      <button class="btn" data-add="${p.id}">Add to cart</button>
    </article>`).join("") : `<p class="empty">No products match your search. Try a different word or category.</p>`;
}

/* ---------- Cart ---------- */
function renderCart(){
  const count = cart.reduce((s, i) => s + i.qty, 0);
  $("cartCount").textContent = count;
  let total = 0;
  $("cartItems").innerHTML = cart.length ? cart.map(i => {
    const p = PRODUCTS.find(x => x.id === i.id); total += p.price * i.qty;
    return `<div class="item"><span class="em">${p.emoji}</span>
      <div class="info">${p.name}<br><b>${inr(p.price)}</b>
        <div class="qty"><button data-dec="${p.id}" aria-label="Decrease">−</button>${i.qty}<button data-inc="${p.id}" aria-label="Increase">+</button></div>
      </div></div>`;
  }).join("") : `<p class="empty">Your cart is empty. Add something from the store.</p>`;
  $("subtotal").textContent = inr(total);
  save();
}
function change(id, d){
  const item = cart.find(i => i.id === id);
  if (!item) cart.push({id, qty:1});
  else { item.qty += d; if (item.qty <= 0) cart = cart.filter(i => i.id !== id); }
  renderCart();
}
function toggleCart(open){ $("drawer").classList.toggle("open", open); $("overlay").classList.toggle("show", open); }
function toast(msg){ const t = $("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), 1800); }

/* ---------- Hero slider ---------- */
function showSlide(i){
  slideIdx = (i + BANNERS.length) % BANNERS.length;
  const b = BANNERS[slideIdx];
  $("slide").style.background = b.bg;
  $("slide").innerHTML = `<span class="emoji">${b.emoji}</span><div><h1>${b.title}</h1><p>${b.text}</p><button class="btn" data-shop="${b.cat}">Shop ${b.cat}</button></div>`;
}

/* ---------- Events ---------- */
document.addEventListener("click", e => {
  const t = e.target;
  if (t.dataset.add){ change(+t.dataset.add, 1); toast("Added to cart"); }
  if (t.dataset.inc) change(+t.dataset.inc, 1);
  if (t.dataset.dec) change(+t.dataset.dec, -1);
  if (t.dataset.shop){ category = $("category").value = t.dataset.shop; renderProducts(); $("grid").scrollIntoView({behavior:"smooth"}); }
});
$("searchForm").addEventListener("submit", e => { e.preventDefault(); query = $("searchInput").value.trim(); category = $("category").value; renderProducts(); });
$("logo").addEventListener("click", e => { e.preventDefault(); query = ""; category = "All"; $("searchInput").value = ""; $("category").value = "All"; renderProducts(); });
$("openCart").onclick = () => toggleCart(true);
$("closeCart").onclick = $("overlay").onclick = () => toggleCart(false);
$("clearCart").onclick = () => { cart = []; renderCart(); };
$("checkout").onclick = () => {
  if (!cart.length) return toast("Your cart is empty");
  cart = []; renderCart(); toggleCart(false); toast("Order placed! (demo)");
};
$("prev").onclick = () => showSlide(slideIdx - 1);
$("next").onclick = () => showSlide(slideIdx + 1);
$("toTop").onclick = e => { e.preventDefault(); window.scrollTo({top:0,behavior:"smooth"}); };
document.addEventListener("keydown", e => { if (e.key === "Escape") toggleCart(false); });

renderCategories(); renderProducts(); renderCart(); showSlide(0);
setInterval(() => showSlide(slideIdx + 1), 5000);
