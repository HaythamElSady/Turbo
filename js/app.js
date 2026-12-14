/* Turbo store app — you normally don't need to edit this file.
   Settings: js/config.js · Products: js/products.js · Words/translations: js/i18n.js */
(function () {
  "use strict";

  const S = window.STORE, PRODUCTS = window.PRODUCTS, CATS = window.CATEGORIES, TEXT = window.TEXT;
  const $ = (sel, el = document) => el.querySelector(sel);
  const app = $("#app");

  /* ---------- Storage ---------- */
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem("turbo_" + k)) ?? d; } catch { return d; } },
    set: (k, v) => localStorage.setItem("turbo_" + k, JSON.stringify(v))
  };

  /* ---------- Language ---------- */
  function initialLang() {
    const saved = store.get("lang", null);
    if (saved === "ar" || saved === "en") return saved;
    if (S.defaultLanguage === "ar" || S.defaultLanguage === "en") return S.defaultLanguage;
    return (navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en";
  }
  let lang = initialLang();
  const t = (key, vars = {}) => (TEXT[lang][key] ?? TEXT.en[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
  const L = (v) => (v && typeof v === "object" ? v[lang] ?? v.en : v);         // pick language from {en, ar}
  const pName = (p) => (lang === "ar" && p.nameAr) || p.name;
  const pDesc = (p) => (lang === "ar" && p.descriptionAr) || p.description;
  const cName = (c) => (lang === "ar" && c.nameAr) || c.name;
  const carName = (b) => (lang === "ar" && S.carBrandsAr && S.carBrandsAr[b]) || b;

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    $("#langBtn").textContent = lang === "ar" ? "EN" : "ع";
    $("#langBtn").setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التحويل للعربية");
    document.title = L(S.name);
  }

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
    wa: '<path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2.3-2.3l.8-1-1-2z"/>',
    fb: '<path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z"/>'
  };
  const icon = (n, cls = "") => `<svg viewBox="0 0 24 24" aria-hidden="true" class="${cls}">${ICONS[n] || ICONS.star}</svg>`;

  const GRADS = {
    engine: ["#ff5a1f", "#7a1f0a"], brakes: ["#ef4444", "#5b0f12"], filters: ["#0ea5e9", "#0b3550"],
    oils: ["#f59e0b", "#5a3505"], electrical: ["#22c55e", "#0b3a1f"], suspension: ["#8b5cf6", "#2e1b5c"],
    lighting: ["#facc15", "#5a4703"], tires: ["#64748b", "#1e2530"], accessories: ["#ec4899", "#4d1030"]
  };

  /* ---------- Helpers ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = (n) => Number(n).toLocaleString("en-US");
  const money = (n) => `${num(n)} <small>${esc(L(S.currency))}</small>`;
  const moneyText = (n) => `${num(n)} ${L(S.currency)}`;
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const catOf = (p) => CATS.find((c) => c.id === p.category) || { icon: "star", name: "" };
  const cityLabel = (en) => { const c = S.cities.find((x) => x.en === en); return c ? L(c) : en; };

  function thumb(p) {
    const g = GRADS[p.category] || ["#475569", "#1e293b"];
    const bg = `background: radial-gradient(circle at 30% 25%, ${g[0]}, ${g[1]} 75%)`;
    const inner = p.image
      ? `<img src="${esc(p.image)}" alt="${esc(pName(p))}" loading="lazy">`
      : `<div class="art">${icon(catOf(p).icon)}</div>`;
    return `<div class="thumb" style="${bg}">${inner}</div>`;
  }

  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 1800);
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
    toast(t("added"));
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
        <a href="#/p/${esc(p.id)}" aria-label="${esc(pName(p))}">
          ${thumb(p)}
          ${out ? `<span class="tag out">${t("outOfStock")}</span>` : off ? `<span class="tag">-${off}%</span>` : ""}
        </a>
        <div class="body">
          <span class="brand">${esc(p.brand)}</span>
          <a href="#/p/${esc(p.id)}" class="name">${esc(pName(p))}</a>
          <div class="row">
            <div class="price">${p.oldPrice ? `<span class="old">${moneyText(p.oldPrice)}</span>` : ""}${money(p.price)}</div>
            <button class="add" data-add="${esc(p.id)}" ${out ? "disabled" : ""} aria-label="${esc(t("addAria", { name: pName(p) }))}">${icon("plus")}</button>
          </div>
        </div>
      </article>`;
  }

  function filtered() {
    const q = filters.q.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (filters.cat !== "all" && p.category !== filters.cat) return false;
      if (filters.car !== "all" && !p.fits.includes(filters.car) && !p.fits.includes("All")) return false;
      if (!q) return true;
      const c = catOf(p);
      const hay = [p.name, p.nameAr, p.brand, p.description, p.descriptionAr, c.name, c.nameAr, ...p.fits, ...p.fits.map((f) => S.carBrandsAr?.[f])];
      return hay.join(" ").toLowerCase().includes(q);
    });
  }

  function gridHTML() {
    const list = filtered();
    if (!list.length) return `<div class="empty"><div class="big">${icon("search")}</div><h3>${t("noResultsT")}</h3><p>${t("noResultsP")}</p></div>`;
    return `<div class="grid">${list.map(productCard).join("")}</div>`;
  }

  function resultsTitle() {
    const c = CATS.find((x) => x.id === filters.cat);
    return `${c ? cName(c) : t("allProducts")}${filters.car !== "all" ? " · " + carName(filters.car) : ""} (${filtered().length})`;
  }

  function footer() {
    return `
      <footer class="footer">
        <img src="images/logo.png" alt="${esc(L(S.name))}">
        <p class="tag-line">${esc(L(S.tagline))}</p>
        <div class="social">
          ${S.facebook ? `<a class="fb" href="${esc(S.facebook)}" target="_blank" rel="noopener">${icon("fb")} ${t("followFb")}</a>` : ""}
          ${S.whatsapp ? `<a class="wa" href="https://wa.me/${esc(S.whatsapp)}" target="_blank" rel="noopener">${icon("wa")} ${t("chatWa")}</a>` : ""}
        </div>
      </footer>`;
  }

  function renderHome(focusSearch) {
    const deals = PRODUCTS.filter((p) => p.oldPrice && p.stock > 0);
    const plain = filters.cat === "all" && filters.car === "all" && !filters.q;
    app.innerHTML = `
      <div class="view">
        ${focusSearch ? "" : `
        <section class="hero">
          <h1>${t("heroTitle")}</h1>
          <p>${t("heroSub")}</p>
          <div class="perks">
            <span class="pill">${icon("cash")} ${t("perkCod")}</span>
            <span class="pill">${icon("truck")} ${t("perkFast")}</span>
            <span class="pill">${icon("shield")} ${t("perkGenuine")}</span>
          </div>
        </section>`}

        <div class="searchbox">
          ${icon("search")}
          <input id="q" type="search" placeholder="${esc(t("searchPh"))}" value="${esc(filters.q)}" autocomplete="off" aria-label="${esc(t("tabSearch"))}">
        </div>

        <div class="section-title"><h2>${t("categories")}</h2>${filters.cat !== "all" ? `<button data-cat="all">${t("showAll")}</button>` : ""}</div>
        <div class="cats">
          ${CATS.map((c) => `<button class="cat ${filters.cat === c.id ? "active" : ""}" data-cat="${c.id}"><span class="ic">${icon(c.icon)}</span>${esc(cName(c))}</button>`).join("")}
        </div>

        <div class="section-title"><h2>${t("shopByCar")}</h2></div>
        <div class="chips">
          ${["all", ...S.carBrands].map((b) => `<button class="chip ${filters.car === b ? "active" : ""}" data-car="${esc(b)}">${b === "all" ? t("allCars") : esc(carName(b))}</button>`).join("")}
        </div>

        ${!focusSearch && deals.length && plain ? `
          <div class="section-title"><h2>${t("hotDeals")}</h2></div>
          <div class="grid">${deals.slice(0, 4).map(productCard).join("")}</div>` : ""}

        <div class="section-title"><h2 id="resultsTitle">${resultsTitle()}</h2></div>
        <div id="results">${gridHTML()}</div>
        ${focusSearch ? "" : footer()}
      </div>`;

    const q = $("#q");
    q.addEventListener("input", () => {
      filters.q = q.value;
      $("#results").innerHTML = gridHTML();
      $("#resultsTitle").textContent = resultsTitle();
    });
    if (focusSearch) q.focus();
  }

  function renderProduct(id) {
    const p = byId(id);
    if (!p) return renderNotFound();
    let qty = 1;
    const stockCls = p.stock <= 0 ? "stock-out" : p.stock < 10 ? "stock-low" : "stock-ok";
    const stockTxt = p.stock <= 0 ? t("outOfStock") : p.stock < 10 ? t("onlyLeft", { n: p.stock }) : t("inStock");
    const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
    app.innerHTML = `
      <div class="view">
        <button class="back" data-back>${icon("back", "flip")} ${t("back")}</button>
        <div class="pdp">
          ${thumb(p)}
          <div>
            <span class="kicker">${esc(p.brand)} · ${esc(cName(catOf(p)))}</span>
            <h1>${esc(pName(p))}</h1>
            <div class="price">${p.oldPrice ? `<span class="old">${moneyText(p.oldPrice)}</span>` : ""}${money(p.price)}</div>
            <div class="meta">
              <div><span>${t("availability")}</span><b class="${stockCls}">${stockTxt}</b></div>
              <div><span>${t("payment")}</span><b>${t("cod")}</b></div>
            </div>
            <p class="desc">${esc(pDesc(p))}</p>
            <div style="margin:14px 0 18px">
              <span class="label" style="display:inline">${t("fits")}</span>
              <div class="fits">${p.fits.map((f) => `<span class="pill">${f === "All" ? t("universal") : esc(carName(f))}</span>`).join("")}</div>
            </div>
            <div class="buybar">
              <div class="qty"><button data-q="-1" aria-label="-">−</button><span id="qv">1</span><button data-q="1" aria-label="+">+</button></div>
              <button class="btn" id="addBtn" ${p.stock <= 0 ? "disabled" : ""}>${icon("cart")} ${t("addToCart")}</button>
            </div>
          </div>
        </div>
        ${related.length ? `<div class="section-title"><h2>${t("related")}</h2></div><div class="grid">${related.map(productCard).join("")}</div>` : ""}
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
      app.innerHTML = `<div class="view"><h1 class="page-title">${t("cartTitle")}</h1>
        <div class="empty"><div class="big">${icon("cart")}</div><h3>${t("cartEmptyT")}</h3><p>${t("cartEmptyP")}</p>
        <a href="#/" class="btn" style="max-width:260px;margin:16px auto 0">${t("startShopping")}</a></div></div>`;
      return;
    }
    const tot = totals();
    const left = S.freeDeliveryOver - tot.subtotal;
    app.innerHTML = `
      <div class="view">
        <h1 class="page-title">${t("cartTitle")}</h1>
        ${lines.map(({ p, qty }) => `
          <div class="line">
            <a href="#/p/${esc(p.id)}">${thumb(p)}</a>
            <div>
              <div class="name">${esc(pName(p))}</div>
              <div class="unit">${moneyText(p.price)} ${t("each")}</div>
              <button class="remove" data-remove="${esc(p.id)}">${t("remove")}</button>
            </div>
            <div class="right">
              <b>${moneyText(p.price * qty)}</b>
              <div class="qty"><button data-dec="${esc(p.id)}" aria-label="-">−</button><span>${qty}</span><button data-inc="${esc(p.id)}" aria-label="+">+</button></div>
            </div>
          </div>`).join("")}
        <div class="summary">
          <div class="r"><span>${t("subtotal")}</span><span>${moneyText(tot.subtotal)}</span></div>
          <div class="r"><span>${t("delivery")}</span><span>${tot.delivery ? moneyText(tot.delivery) : `<b style="color:var(--ok)">${t("free")}</b>`}</span></div>
          ${S.freeDeliveryOver > 0 && left > 0 ? `<div class="free-hint">${t("freeMore", { amount: moneyText(left) })}
            <div class="free-bar"><i style="width:${Math.min(100, (tot.subtotal / S.freeDeliveryOver) * 100)}%"></i></div></div>` : ""}
          <div class="r total"><span>${t("total")}</span><span>${moneyText(tot.total)}</span></div>
        </div>
        <p class="note">${t("payNote")}</p>
        <a href="#/checkout" class="btn">${t("checkout")}</a>
      </div>`;
  }

  function renderCheckout() {
    if (!cartLines().length) { location.hash = "#/cart"; return; }
    const saved = store.get("customer", {});
    const tot = totals();
    // keep anything the customer already typed (e.g. when switching language)
    const draft = Object.assign({}, saved, renderCheckout.draft || {});
    const field = (id, label, input, err) => `<div class="field"><label for="${id}">${label}</label>${input}${err ? `<div class="err">${err}</div>` : ""}</div>`;
    app.innerHTML = `
      <div class="view" style="max-width:620px;margin:0 auto">
        <button class="back" data-back>${icon("back", "flip")} ${t("backToCart")}</button>
        <h1 class="page-title">${t("deliveryDetails")}</h1>
        <form class="form" id="checkout" novalidate>
          ${field("name", t("fName"), `<input id="name" name="name" autocomplete="name" value="${esc(draft.name)}" required>`, t("eName"))}
          ${field("phone", t("fPhone"), `<input id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx" value="${esc(draft.phone)}" required>`, t("ePhone"))}
          <div class="two">
            ${field("city", t("fCity"), `<select id="city" name="city" required><option value="">${t("choose")}</option>${S.cities.map((c) => `<option value="${esc(c.en)}" ${draft.city === c.en ? "selected" : ""}>${esc(L(c))}</option>`).join("")}</select>`, t("eCity"))}
            ${field("area", t("fArea"), `<input id="area" name="area" value="${esc(draft.area)}" placeholder="${esc(t("phArea"))}">`)}
          </div>
          ${field("address", t("fAddress"), `<textarea id="address" name="address" rows="2" autocomplete="street-address" placeholder="${esc(t("phAddress"))}" required>${esc(draft.address)}</textarea>`, t("eAddress"))}
          ${field("car", t("fCar"), `<input id="car" name="car" value="${esc(draft.car)}" placeholder="${esc(t("phCar"))}">`)}
          ${field("notes", t("fNotes"), `<textarea id="notes" name="notes" rows="2" placeholder="${esc(t("phNotes"))}">${esc(draft.notes)}</textarea>`)}

          <div><span class="label">${t("payMethod")}</span>
            <div class="pay-option"><span class="ic">${icon("cash")}</span><div><b>${t("cod")}</b><small>${t("codSub")}</small></div></div>
          </div>

          <div class="summary" style="margin:0">
            <div class="r"><span>${t("items", { n: cartCount() })}</span><span>${moneyText(tot.subtotal)}</span></div>
            <div class="r"><span>${t("delivery")}</span><span>${tot.delivery ? moneyText(tot.delivery) : t("free")}</span></div>
            <div class="r total"><span>${t("totalCod")}</span><span>${moneyText(tot.total)}</span></div>
          </div>
          <button class="btn" type="submit">${t("placeOrder")}</button>
        </form>
      </div>`;
    const f = $("#checkout");
    f.addEventListener("input", () => (renderCheckout.draft = Object.fromEntries(new FormData(f).entries())));
    f.addEventListener("submit", placeOrder);
  }

  function placeOrder(e) {
    e.preventDefault();
    const f = e.target;
    const data = Object.fromEntries(new FormData(f).entries());
    for (const k in data) data[k] = data[k].trim();
    let ok = true;
    const check = (name, valid) => { f[name].closest(".field").classList.toggle("invalid", !valid); if (!valid) ok = false; };
    check("name", data.name.length >= 2);
    check("phone", /^\+?[0-9٠-٩\s-]{8,15}$/.test(data.phone));
    check("city", !!data.city);
    check("address", data.address.length >= 5);
    if (!ok) { f.querySelector(".invalid input, .invalid select, .invalid textarea").focus(); return; }

    const { notes, ...customer } = data;
    store.set("customer", customer);
    renderCheckout.draft = null;

    const tot = totals();
    const order = {
      no: "TRB-" + Date.now().toString(36).toUpperCase().slice(-6),
      date: new Date().toISOString(),
      lang,
      items: cartLines().map(({ p, qty }) => ({ id: p.id, name: p.name, nameAr: p.nameAr, price: p.price, qty })),
      ...tot, customer: data
    };
    const orders = store.get("orders", []);
    orders.unshift(order);
    store.set("orders", orders);
    cart = {}; saveCart();

    location.hash = "#/done/" + order.no;
    window.open(waLink(order), "_blank");
  }

  const itemName = (i) => (lang === "ar" && i.nameAr) || i.name;

  function orderMessage(o) {
    const c = o.customer;
    return [
      `🛒 *${t("mNew")} ${o.no}* — ${L(S.name)}`,
      ``,
      ...o.items.map((i) => `• ${i.qty} × ${itemName(i)} = ${moneyText(i.price * i.qty)}`),
      ``,
      `${t("subtotal")}: ${moneyText(o.subtotal)}`,
      `${t("mDelivery")}: ${o.delivery ? moneyText(o.delivery) : t("free")}`,
      `*${t("mTotal")}: ${moneyText(o.total)}*`,
      ``,
      `👤 ${c.name}`,
      `📞 ${c.phone}`,
      `📍 ${cityLabel(c.city)}${c.area ? "، " + c.area : ""} — ${c.address}`,
      c.car ? `🚗 ${c.car}` : "",
      c.notes ? `📝 ${c.notes}` : ""
    ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
  }
  const waLink = (o) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(orderMessage(o))}`;

  function renderDone(no) {
    const o = store.get("orders", []).find((x) => x.no === no);
    if (!o) return renderNotFound();
    app.innerHTML = `
      <div class="view success">
        <div class="check">${icon("check")}</div>
        <h1>${t("orderPlaced")}</h1>
        <p>${t("thanks", { name: esc(o.customer.name.split(" ")[0]), phone: `<bdi>${esc(o.customer.phone)}</bdi>` })}<br>
           ${t("payOnArrival", { amount: `<b style="color:var(--text)">${moneyText(o.total)}</b>` })}</p>
        <div class="order-no">${esc(o.no)}</div>
        <div class="stack">
          <a class="btn wa" href="${waLink(o)}" target="_blank" rel="noopener">${icon("wa")} ${t("sendWa")}</a>
          <p class="note" style="margin:0">${t("waHint")}</p>
          <a class="btn ghost" href="#/">${t("continueShopping")}</a>
        </div>
      </div>`;
  }

  function renderOrders() {
    const orders = store.get("orders", []);
    const fmt = (d) => new Date(d).toLocaleString(lang === "ar" ? "ar-EG" : "en-GB", { dateStyle: "medium", timeStyle: "short" });
    app.innerHTML = `<div class="view"><h1 class="page-title">${t("myOrders")}</h1>
      ${orders.length ? orders.map((o) => `
        <div class="order">
          <div class="top"><b>${esc(o.no)}</b><span class="status">${t("cod")}</span></div>
          <div class="items">${o.items.map((i) => `${i.qty} × ${esc(itemName(i))}`).join("<br>")}</div>
          <div class="bottom"><span>${fmt(o.date)}</span><b>${moneyText(o.total)}</b></div>
          <a class="wa-link" href="${waLink(o)}" target="_blank" rel="noopener">${t("askWa")}</a>
        </div>`).join("") : `
        <div class="empty"><div class="big">${icon("receipt")}</div><h3>${t("noOrdersT")}</h3><p>${t("noOrdersP")}</p>
        <a href="#/" class="btn" style="max-width:260px;margin:16px auto 0">${t("startShopping")}</a></div>`}
    </div>`;
  }

  function renderNotFound() {
    app.innerHTML = `<div class="view empty"><div class="big">${icon("search")}</div><h3>${t("notFound")}</h3><a href="#/" class="btn" style="max-width:260px;margin:16px auto 0">${t("goHome")}</a></div>`;
  }

  /* ---------- Router ---------- */
  function route(keepScroll) {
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
    if (keepScroll !== true && page !== "search") window.scrollTo(0, 0);
  }

  /* ---------- Global clicks ---------- */
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-add],[data-cat],[data-car],[data-inc],[data-dec],[data-remove],[data-back]");
    if (!el) return;
    const d = el.dataset;
    if (d.add) { e.preventDefault(); addToCart(d.add); }
    else if (d.cat) { filters.cat = filters.cat === d.cat ? "all" : d.cat; rerender(); }
    else if (d.car) { filters.car = d.car; rerender(); }
    else if (d.inc) { setQty(d.inc, cart[d.inc] + 1); renderCart(); }
    else if (d.dec) { setQty(d.dec, cart[d.dec] - 1); renderCart(); }
    else if (d.remove) { setQty(d.remove, 0); renderCart(); }
    else if ("back" in d) { history.length > 1 ? history.back() : (location.hash = "#/"); }
  });
  function rerender() {
    const y = window.scrollY;
    route(true);
    window.scrollTo(0, y);
  }

  $("#langBtn").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    store.set("lang", lang);
    applyLang();
    rerender();
  });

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
  window.addEventListener("hashchange", () => route());
  applyLang();
  saveCart();
  route();
})();
