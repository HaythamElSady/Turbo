/* Turbo store app — you normally don't need to edit this file.
   Store settings live in js/config.js and products in js/products.js. */
(function () {
  "use strict";

  const S = window.STORE, PRODUCTS = window.PRODUCTS, CATS = window.CATEGORIES;
  const $ = (sel, el = document) => el.querySelector(sel);
  const app = $("#app");

  /* ---------- Icons ---------- */
  const ICONS = {
    engine: '<path d="M4 9h3l2-2h5l1 2h3v3h2v4h-2v2h-4l-2 2H8l-1-2H4z"/><path d="M2 11v4"/>',
    brake: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M12 4a8 8 0 0 1 8 8"/><path d="M5 7a8 8 0 0 0 0 10" stroke-width="3"/>',
    filter: '<path d="M4 5h16l-6 8v6l-4 2v-8z"/>',
    oil: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/>',
    battery: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M7 7V5M17 7V5M7 13h3M15.5 11.5v3M14 13h3"/>',
    shock: '<path d="M12 2v4M12 18v4"/><rect x="9" y="6" width="6" height="12" rx="1"/><path d="M9 9h6M9 12h6M9 15h6"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
    tire: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 10v4M18 10v4"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    check: '<path d="M5 12l5 5L20 7"/>',
    cart: '<path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    wa: '<path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2.3-2.3l.8-1-1-2z"/>'
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ICONS.star}</svg>`;

  const GRADS = {
    engine: ["#ff5a1f", "#7a1f0a"], brakes: ["#ef4444", "#5b0f12"], filters: ["#0ea5e9", "#0b3550"],
    oils: ["#f59e0b", "#5a3505"], electrical: ["#22c55e", "#0b3a1f"], suspension: ["#8b5cf6", "#2e1b5c"],
    lighting: ["#facc15", "#5a4703"], tires: ["#64748b", "#1e2530"], accessories: ["#ec4899", "#4d1030"]
  };

  /* ---------- Helpers ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => `${Number(n).toLocaleString("en-US")} <small>${esc(S.currency)}</small>`;
  const moneyText = (n) => `${Number(n).toLocaleString("en-US")} ${S.currency}`;
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const catOf = (p) => CATS.find((c) => c.id === p.category) || { icon: "star", name: "" };
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem("turbo_" + k)) ?? d; } catch { return d; } },
    set: (k, v) => localStorage.setItem("turbo_" + k, JSON.stringify(v))
  };

  function thumb(p) {
    const g = GRADS[p.category] || ["#475569", "#1e293b"];
    const bg = `background: radial-gradient(circle at 30% 25%, ${g[0]}, ${g[1]} 75%)`;
    const inner = p.image
      ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">`
      : `<div class="art">${icon(catOf(p).icon)}</div>`;
    return `<div class="thumb" style="${bg}">${inner}</div>`;
  }

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 1800);
  }

  /* ---------- Cart ---------- */
  let cart = store.get("cart", {}); // { productId: qty }
  const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const cartLines = () => Object.entries(cart).map(([id, qty]) => ({ p: byId(id), qty })).filter((l) => l.p);
  function totals() {
    const subtotal = cartLines().reduce((s, l) => s + l.p.price * l.qty, 0);
    const free = S.freeDeliveryOver > 0 && subtotal >= S.freeDeliveryOver;
    const delivery = subtotal === 0 || free ? 0 : S.deliveryFee;
    return { subtotal, delivery, total: subtotal + delivery, free };
  }
  function saveCart() {
    store.set("cart", cart);
    const n = cartCount();
    for (const b of [$("#cartBadge"), $("#tabBadge")]) { b.hidden = n === 0; b.textContent = n; }
  }
  function addToCart(id, qty = 1) {
    const p = byId(id);
    if (!p || p.stock <= 0) return;
    cart[id] = Math.min((cart[id] || 0) + qty, p.stock);
    saveCart();
    toast("Added to cart ✓");
  }
  function setQty(id, qty) {
    const p = byId(id);
    if (qty <= 0) delete cart[id];
    else cart[id] = Math.min(qty, p ? p.stock : qty);
    saveCart();
  }

  /* ---------- Views ---------- */
  let filters = { cat: "all", car: "all", q: "" };

  function productCard(p) {
    const out = p.stock <= 0;
    const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    return `
      <article class="card">
        <a href="#/p/${esc(p.id)}" aria-label="${esc(p.name)}">
          ${thumb(p)}
          ${out ? '<span class="tag out">Out of stock</span>' : off ? `<span class="tag">-${off}%</span>` : ""}
        </a>
        <div class="body">
          <span class="brand">${esc(p.brand)}</span>
          <a href="#/p/${esc(p.id)}" class="name">${esc(p.name)}</a>
          <div class="row">
            <div class="price">${p.oldPrice ? `<span class="old">${moneyText(p.oldPrice)}</span>` : ""}${money(p.price)}</div>
            <button class="add" data-add="${esc(p.id)}" ${out ? "disabled" : ""} aria-label="Add ${esc(p.name)} to cart">${icon("plus")}</button>
          </div>
        </div>
      </article>`;
  }

  function filtered() {
    const q = filters.q.trim().toLowerCase();
    return PRODUCTS.filter((p) =>
      (filters.cat === "all" || p.category === filters.cat) &&
      (filters.car === "all" || p.fits.includes(filters.car) || p.fits.includes("All")) &&
      (!q || [p.name, p.brand, p.description, catOf(p).name, ...p.fits].join(" ").toLowerCase().includes(q))
    );
  }

  function gridHTML() {
    const list = filtered();
    if (!list.length) return `<div class="empty"><div class="big">${icon("search")}</div><h3>No parts found</h3><p>Try another search, category or car brand.</p></div>`;
    return `<div class="grid">${list.map(productCard).join("")}</div>`;
  }

  function renderHome(focusSearch) {
    const deals = PRODUCTS.filter((p) => p.oldPrice && p.stock > 0);
    app.innerHTML = `
      <div class="view">
        ${focusSearch ? "" : `
        <section class="hero">
          <div class="hero-art">${icon("tire")}</div>
          <h1>Everything your car needs.</h1>
          <p>${esc(S.tagline)}</p>
          <div class="perks">
            <span class="pill">${icon("cash")} Pay on delivery</span>
            <span class="pill">${icon("truck")} Fast delivery</span>
            <span class="pill">${icon("shield")} Genuine parts</span>
          </div>
        </section>`}

        <div class="searchbox">
          ${icon("search")}
          <input id="q" type="search" placeholder="Search parts, brands, cars…" value="${esc(filters.q)}" autocomplete="off" aria-label="Search">
        </div>

        <div class="section-title"><h2>Categories</h2>${filters.cat !== "all" ? '<button data-cat="all">Show all</button>' : ""}</div>
        <div class="cats">
          ${CATS.map((c) => `<button class="cat ${filters.cat === c.id ? "active" : ""}" data-cat="${c.id}"><span class="ic">${icon(c.icon)}</span>${esc(c.name)}</button>`).join("")}
        </div>

        <div class="section-title"><h2>Shop by car</h2></div>
        <div class="chips">
          ${["all", ...S.carBrands].map((b) => `<button class="chip ${filters.car === b ? "active" : ""}" data-car="${esc(b)}">${b === "all" ? "All cars" : esc(b)}</button>`).join("")}
        </div>

        ${!focusSearch && deals.length && filters.cat === "all" && filters.car === "all" && !filters.q ? `
          <div class="section-title"><h2>🔥 Hot deals</h2></div>
          <div class="grid">${deals.slice(0, 4).map(productCard).join("")}</div>` : ""}

        <div class="section-title"><h2 id="resultsTitle">${resultsTitle()}</h2></div>
        <div id="results">${gridHTML()}</div>
      </div>`;

    const q = $("#q");
    q.addEventListener("input", () => {
      filters.q = q.value;
      $("#results").innerHTML = gridHTML();
      $("#resultsTitle").textContent = resultsTitle();
    });
    if (focusSearch) q.focus();
  }

  function resultsTitle() {
    const c = CATS.find((x) => x.id === filters.cat);
    const n = filtered().length;
    return `${c ? c.name : "All products"}${filters.car !== "all" ? " · " + filters.car : ""} (${n})`;
  }

  function renderProduct(id) {
    const p = byId(id);
    if (!p) return renderNotFound();
    let qty = 1;
    const stockCls = p.stock <= 0 ? "stock-out" : p.stock < 10 ? "stock-low" : "stock-ok";
    const stockTxt = p.stock <= 0 ? "Out of stock" : p.stock < 10 ? `Only ${p.stock} left` : "In stock";
    const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
    app.innerHTML = `
      <div class="view">
        <button class="back" data-back>${icon("back")} Back</button>
        <div class="pdp">
          ${thumb(p)}
          <div>
            <span class="brand" style="color:var(--muted);font-weight:700;font-size:.8rem;letter-spacing:.6px;text-transform:uppercase">${esc(p.brand)} · ${esc(catOf(p).name)}</span>
            <h1>${esc(p.name)}</h1>
            <div class="price">${p.oldPrice ? `<span class="old">${moneyText(p.oldPrice)}</span>` : ""}${money(p.price)}</div>
            <div class="meta">
              <div><span>Availability</span><b class="${stockCls}">${stockTxt}</b></div>
              <div><span>Payment</span><b>Cash on delivery</b></div>
            </div>
            <p class="desc">${esc(p.description)}</p>
            <div style="margin:14px 0 18px">
              <span style="color:var(--muted);font-size:.85rem">Fits:</span>
              <div class="fits">${p.fits.map((f) => `<span class="pill">${f === "All" ? "All cars (universal)" : esc(f)}</span>`).join("")}</div>
            </div>
            <div class="buybar">
              <div class="qty"><button data-q="-1" aria-label="Less">−</button><span id="qv">1</span><button data-q="1" aria-label="More">+</button></div>
              <button class="btn" id="addBtn" ${p.stock <= 0 ? "disabled" : ""}>${icon("cart")} Add to cart</button>
            </div>
          </div>
        </div>
        ${related.length ? `<div class="section-title"><h2>You may also need</h2></div><div class="grid">${related.map(productCard).join("")}</div>` : ""}
      </div>`;
    app.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => {
      qty = Math.max(1, Math.min(p.stock || 1, qty + Number(b.dataset.q)));
      $("#qv").textContent = qty;
    }));
    $("#addBtn").addEventListener("click", () => addToCart(p.id, qty));
  }

  function renderCart() {
    const lines = cartLines();
    if (!lines.length) {
      app.innerHTML = `<div class="view"><h1 class="page-title">Your cart</h1>
        <div class="empty"><div class="big">${icon("cart")}</div><h3>Your cart is empty</h3><p>Find the right parts for your car.</p>
        <a href="#/" class="btn" style="max-width:260px;margin:16px auto 0">Start shopping</a></div></div>`;
      return;
    }
    const t = totals();
    const left = S.freeDeliveryOver - t.subtotal;
    app.innerHTML = `
      <div class="view">
        <h1 class="page-title">Your cart</h1>
        ${lines.map(({ p, qty }) => `
          <div class="line">
            <a href="#/p/${esc(p.id)}">${thumb(p)}</a>
            <div>
              <div class="name">${esc(p.name)}</div>
              <div class="unit">${moneyText(p.price)} each</div>
              <button class="remove" data-remove="${esc(p.id)}">Remove</button>
            </div>
            <div class="right">
              <b>${moneyText(p.price * qty)}</b>
              <div class="qty"><button data-dec="${esc(p.id)}" aria-label="Less">−</button><span>${qty}</span><button data-inc="${esc(p.id)}" aria-label="More">+</button></div>
            </div>
          </div>`).join("")}
        <div class="summary">
          <div class="r"><span>Subtotal</span><span>${moneyText(t.subtotal)}</span></div>
          <div class="r"><span>Delivery</span><span>${t.delivery ? moneyText(t.delivery) : '<b style="color:var(--ok)">FREE</b>'}</span></div>
          ${S.freeDeliveryOver > 0 && left > 0 ? `<div style="font-size:.8rem;color:var(--muted);margin-top:6px">Add ${moneyText(left)} more for free delivery
            <div class="free-bar"><i style="width:${Math.min(100, (t.subtotal / S.freeDeliveryOver) * 100)}%"></i></div></div>` : ""}
          <div class="r total"><span>Total</span><span>${moneyText(t.total)}</span></div>
        </div>
        <p class="note">💵 You pay in cash when your order arrives.</p>
        <a href="#/checkout" class="btn">Checkout</a>
      </div>`;
  }

  function renderCheckout() {
    if (!cartLines().length) { location.hash = "#/cart"; return; }
    const saved = store.get("customer", {});
    const t = totals();
    app.innerHTML = `
      <div class="view" style="max-width:620px;margin:0 auto">
        <button class="back" data-back>${icon("back")} Back to cart</button>
        <h1 class="page-title">Delivery details</h1>
        <form class="form" id="checkout" novalidate>
          <div class="field"><label for="name">Full name</label><input id="name" name="name" autocomplete="name" value="${esc(saved.name)}" required><div class="err">Please enter your name</div></div>
          <div class="field"><label for="phone">Mobile number</label><input id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx" value="${esc(saved.phone)}" required><div class="err">Please enter a valid phone number</div></div>
          <div class="two">
            <div class="field"><label for="city">City</label><select id="city" name="city" required><option value="">Choose…</option>${S.cities.map((c) => `<option ${saved.city === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select><div class="err">Choose a city</div></div>
            <div class="field"><label for="area">Area</label><input id="area" name="area" value="${esc(saved.area)}" placeholder="e.g. Nasr City"></div>
          </div>
          <div class="field"><label for="address">Address</label><textarea id="address" name="address" rows="2" autocomplete="street-address" placeholder="Street, building, floor, apartment" required>${esc(saved.address)}</textarea><div class="err">Please enter your address</div></div>
          <div class="field"><label for="car">Your car (optional)</label><input id="car" name="car" value="${esc(saved.car)}" placeholder="e.g. Hyundai Elantra 2018"></div>
          <div class="field"><label for="notes">Notes (optional)</label><textarea id="notes" name="notes" rows="2" placeholder="Anything we should know?"></textarea></div>

          <div><label style="font-size:.85rem;font-weight:600;color:#cfd5df;display:block;margin-bottom:6px">Payment method</label>
            <div class="pay-option"><span class="ic">${icon("cash")}</span><div><b>Cash on delivery</b><small>Pay when you receive your order</small></div></div>
          </div>

          <div class="summary" style="margin:0">
            <div class="r"><span>Items (${cartCount()})</span><span>${moneyText(t.subtotal)}</span></div>
            <div class="r"><span>Delivery</span><span>${t.delivery ? moneyText(t.delivery) : "FREE"}</span></div>
            <div class="r total"><span>Total to pay on delivery</span><span>${moneyText(t.total)}</span></div>
          </div>
          <button class="btn" type="submit">Place order</button>
        </form>
      </div>`;
    $("#checkout").addEventListener("submit", placeOrder);
  }

  function placeOrder(e) {
    e.preventDefault();
    const f = e.target;
    const data = Object.fromEntries(new FormData(f).entries());
    for (const k in data) data[k] = data[k].trim();
    let ok = true;
    const check = (name, valid) => { f[name].closest(".field").classList.toggle("invalid", !valid); if (!valid) ok = false; };
    check("name", data.name.length >= 2);
    check("phone", /^\+?[0-9\s-]{8,15}$/.test(data.phone));
    check("city", !!data.city);
    check("address", data.address.length >= 5);
    if (!ok) { f.querySelector(".invalid input, .invalid select, .invalid textarea").focus(); return; }

    const { notes, ...customer } = data;
    store.set("customer", customer);

    const t = totals();
    const order = {
      no: "TRB-" + Date.now().toString(36).toUpperCase().slice(-6),
      date: new Date().toISOString(),
      items: cartLines().map(({ p, qty }) => ({ id: p.id, name: p.name, price: p.price, qty })),
      ...t, customer: data
    };
    const orders = store.get("orders", []);
    orders.unshift(order);
    store.set("orders", orders);
    cart = {}; saveCart();

    location.hash = "#/done/" + order.no;
    sendWhatsApp(order);
  }

  function orderMessage(o) {
    const c = o.customer;
    return [
      `🛒 *New order ${o.no}* — ${S.name}`,
      ``,
      ...o.items.map((i) => `• ${i.qty} × ${i.name} = ${moneyText(i.price * i.qty)}`),
      ``,
      `Subtotal: ${moneyText(o.subtotal)}`,
      `Delivery: ${o.delivery ? moneyText(o.delivery) : "FREE"}`,
      `*Total (cash on delivery): ${moneyText(o.total)}*`,
      ``,
      `👤 ${c.name}`,
      `📞 ${c.phone}`,
      `📍 ${c.city}${c.area ? ", " + c.area : ""} — ${c.address}`,
      c.car ? `🚗 ${c.car}` : "",
      c.notes ? `📝 ${c.notes}` : ""
    ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
  }
  function waLink(o) { return `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(orderMessage(o))}`; }
  function sendWhatsApp(o) { window.open(waLink(o), "_blank"); }

  function renderDone(no) {
    const o = store.get("orders", []).find((x) => x.no === no);
    if (!o) return renderNotFound();
    app.innerHTML = `
      <div class="view success">
        <div class="check">${icon("check")}</div>
        <h1>Order placed!</h1>
        <p>Thank you, ${esc(o.customer.name.split(" ")[0])}. We'll call you on ${esc(o.customer.phone)} to confirm.<br>Pay <b style="color:var(--text)">${moneyText(o.total)}</b> in cash when it arrives.</p>
        <div class="order-no">${esc(o.no)}</div>
        <div class="stack">
          <a class="btn wa" href="${waLink(o)}" target="_blank" rel="noopener">${icon("wa")} Send order on WhatsApp</a>
          <p class="note" style="margin:0">If WhatsApp didn't open, tap the button above to send us your order.</p>
          <a class="btn ghost" href="#/">Continue shopping</a>
        </div>
      </div>`;
  }

  function renderOrders() {
    const orders = store.get("orders", []);
    app.innerHTML = `<div class="view"><h1 class="page-title">My orders</h1>
      ${orders.length ? orders.map((o) => `
        <div class="order">
          <div class="top"><b>${esc(o.no)}</b><span class="status">Cash on delivery</span></div>
          <div class="items">${o.items.map((i) => `${i.qty} × ${esc(i.name)}`).join("<br>")}</div>
          <div class="bottom"><span>${new Date(o.date).toLocaleString()}</span><b>${moneyText(o.total)}</b></div>
          <a href="${waLink(o)}" target="_blank" rel="noopener" style="display:inline-block;margin-top:10px;color:#25d366;font-weight:600;font-size:.85rem">Ask about this order on WhatsApp →</a>
        </div>`).join("") : `
        <div class="empty"><div class="big">${icon("receipt")}</div><h3>No orders yet</h3><p>Your orders will appear here.</p>
        <a href="#/" class="btn" style="max-width:260px;margin:16px auto 0">Start shopping</a></div>`}
    </div>`;
  }

  function renderNotFound() {
    app.innerHTML = `<div class="view empty"><div class="big">${icon("search")}</div><h3>Page not found</h3><a href="#/" class="btn" style="max-width:260px;margin:16px auto 0">Go home</a></div>`;
  }

  /* ---------- Router ---------- */
  function route() {
    const [, page, arg] = (location.hash || "#/").split("/");
    const tab = { "": "home", search: "search", cart: "cart", checkout: "cart", orders: "orders", done: "orders" }[page] || "home";
    document.querySelectorAll(".tabbar a").forEach((a) => a.classList.toggle("active", a.dataset.tab === tab));
    switch (page) {
      case "": case undefined: renderHome(false); break;
      case "search": renderHome(true); break;
      case "p": renderProduct(decodeURIComponent(arg || "")); break;
      case "cart": renderCart(); break;
      case "checkout": renderCheckout(); break;
      case "done": renderDone(arg); break;
      case "orders": renderOrders(); break;
      default: renderNotFound();
    }
    if (page !== "search") window.scrollTo(0, 0);
  }

  /* ---------- Global clicks ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-add],[data-cat],[data-car],[data-inc],[data-dec],[data-remove],[data-back]");
    if (!t) return;
    const d = t.dataset;
    if (d.add) { e.preventDefault(); addToCart(d.add); }
    else if (d.cat) { filters.cat = filters.cat === d.cat ? "all" : d.cat; rerenderHome(); }
    else if (d.car) { filters.car = d.car; rerenderHome(); }
    else if (d.inc) { setQty(d.inc, cart[d.inc] + 1); renderCart(); }
    else if (d.dec) { setQty(d.dec, cart[d.dec] - 1); renderCart(); }
    else if (d.remove) { setQty(d.remove, 0); renderCart(); }
    else if ("back" in d) { history.length > 1 ? history.back() : (location.hash = "#/"); }
  });
  function rerenderHome() {
    const y = window.scrollY;
    renderHome(location.hash === "#/search");
    window.scrollTo(0, y);
  }

  /* ---------- PWA install ---------- */
  let deferredPrompt;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    $("#installBtn").hidden = false;
  });
  $("#installBtn").addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    $("#installBtn").hidden = true;
  });
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  /* ---------- Start ---------- */
  $("#storeName").textContent = S.name;
  document.title = `${S.name} — Car Parts & Accessories`;
  window.addEventListener("hashchange", route);
  saveCart();
  route();
})();
