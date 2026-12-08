import { shop, categories, products } from "./content.js";
import { createCart, deliveryFor } from "./cart.js";
import { artSvg } from "./art.js";

const $ = (id) => document.getElementById(id);
const format = new Intl.NumberFormat(shop.locale, { style: "currency", currency: shop.currency, trailingZeroDisplay: "stripIfInteger" });
const money = (amount) => format.format(amount);
const cart = createCart(products);
const ALL = "All";
let category = ALL;

// ---- small builders ----

function el(tag, props = {}, ...kids) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids.filter((kid) => kid != null && kid !== ""));
  return node;
}

// The generated picture for a product. Works for any object with id, hue and art.
function art(product, extraClass = "") {
  const node = el("div", { className: `art ${extraClass}` });
  node.style.setProperty("--hue", product.hue ?? 150);
  node.innerHTML = artSvg(product.art, product.id);
  return node;
}

const onSale = (p) => p.compareAt > p.price;

function badge(p) {
  if (p.soldOut) return el("span", { className: "badge out", textContent: "Sold out" });
  if (onSale(p)) return el("span", { className: "badge sale", textContent: `Save ${Math.round((1 - p.price / p.compareAt) * 100)}%` });
  if (p.badge) return el("span", { className: "badge", textContent: p.badge });
  return null;
}

function price(p) {
  const now = el("span", { className: onSale(p) ? "now sale" : "now", textContent: money(p.price) });
  if (!onSale(p)) return el("p", { className: "price" }, now);
  return el("p", { className: "price" }, now, el("span", { className: "sr", textContent: " was " }), el("s", { textContent: money(p.compareAt) }));
}

// A minus / number / plus control. onChange gets the new quantity.
function stepper(qty, label, onChange, min = 0) {
  const button = (text, name, next) => {
    const b = el("button", { type: "button", textContent: text, disabled: next < min });
    b.setAttribute("aria-label", `${name} ${label}`);
    b.onclick = () => onChange(next);
    return b;
  };
  return el("div", { className: "qty" }, button("−", "Decrease quantity of", qty - 1),
    el("span", { textContent: String(qty), ariaLive: "polite" }), button("+", "Increase quantity of", qty + 1));
}

// Redrawing a control drops keyboard focus. This redraws, then puts focus back on the same button.
function keepFocus(container, redraw) {
  const active = document.activeElement;
  const label = container.contains(active) ? active.getAttribute("aria-label") : null;
  redraw();
  if (!label) return;
  const same = [...container.querySelectorAll("button:not(:disabled)")].find((b) => b.getAttribute("aria-label") === label);
  (same ?? container.querySelector("button:not(:disabled)"))?.focus();
}

const lineLabel = (line) => (line.option ? `${line.product.name}, ${line.option}` : line.product.name);

// ---- page sections ----

function renderShopText() {
  const { hero = {}, story } = shop;
  document.title = shop.tagline ? `${shop.name} | ${shop.tagline}` : shop.name;
  for (const id of ["brand", "foot-name"]) $(id).textContent = shop.name;
  for (const id of ["brand-mark", "foot-mark"]) $(id).textContent = shop.name.trim().charAt(0);
  $("notice").textContent = shop.notice ?? "";
  $("notice").hidden = !shop.notice;
  $("hero-eyebrow").textContent = hero.eyebrow ?? "";
  $("hero-title").textContent = hero.title ?? shop.name;
  $("hero-text").textContent = hero.text ?? shop.tagline ?? "";
  $("hero-cta").textContent = hero.cta ?? "Shop now";
  $("story").hidden = !story;
  if (story) {
    $("story-title").textContent = story.title;
    $("story-text").textContent = story.text ?? "";
    $("stats").replaceChildren(...(story.stats ?? []).map((s) => el("div", {}, el("dt", { textContent: s.label }), el("dd", { textContent: s.value }))));
  }
  $("perks").replaceChildren(...(shop.perks ?? []).map((perk) =>
    el("li", {}, el("strong", { textContent: perk.title }), el("span", { textContent: perk.text ?? "" }))));
  $("foot-tagline").textContent = shop.tagline ?? "";
  $("foot-cols").replaceChildren(...(shop.footer ?? []).map((col) =>
    el("div", {}, el("h3", { textContent: col.title }), el("ul", {}, ...col.lines.map((line) => el("li", { textContent: line }))))));
  $("legal").textContent = `© ${new Date().getFullYear()} ${shop.name}.`;
  $("empty-art").append(art({ id: "none", hue: 150, art: "shapes" }));
  $("cart-empty-art").append(art({ id: "cart", hue: 150, art: "box" }));
}

// Hero pictures: the first id in shop.featured is the big tile, the second the small one.
function renderFeatured() {
  const picks = (shop.featured ?? []).map((id) => products.find((p) => p.id === id)).filter(Boolean);
  const [main = products[0], side] = picks;
  if (!main) return;
  const tile = el("button", { className: "feature", type: "button" }, art(main),
    el("span", { className: "feature-card" },
      el("span", { className: "eyebrow", textContent: "Featured" }),
      el("strong", { textContent: main.name }),
      el("span", { className: "muted", textContent: `From ${money(main.price)}` })));
  tile.setAttribute("aria-label", `Featured: ${main.name}. View details`);
  tile.onclick = () => openProduct(main);
  $("featured").replaceChildren(tile, side ? art(side, "feature-side") : "");
}

function renderChips() {
  $("chips").replaceChildren(...[ALL, ...categories].map((name) => {
    const chip = el("button", { className: "chip", type: "button", textContent: name });
    chip.setAttribute("aria-pressed", String(name === category));
    chip.onclick = () => { category = name; renderChips(); renderGrid(); };
    return chip;
  }));
}

function matches(p, query) {
  const inCategory = category === ALL || p.category === category;
  return inCategory && (!query || `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(query));
}

function card(p) {
  const open = el("button", { className: "card-open", type: "button" }, art(p),
    el("span", { className: "card-body" },
      el("span", { className: "eyebrow", textContent: p.category }),
      el("strong", { className: "card-name", textContent: p.name }),
      price(p)));
  open.setAttribute("aria-label", `${p.name}, ${money(p.price)}${p.soldOut ? ", sold out" : ""}. View details`);
  open.onclick = () => openProduct(p);
  const item = el("article", { className: p.soldOut ? "card is-out" : "card" }, open, badge(p));
  if (!p.soldOut) item.append(quickAdd(p));
  return item;
}

// The round + button on a card. Adds the first option straight away.
function quickAdd(p) {
  const option = p.options?.values[0] ?? "";
  const button = el("button", { className: "quick", type: "button", textContent: "+" });
  button.setAttribute("aria-label", `Add ${p.name} to cart`);
  button.onclick = () => {
    if (!cart.add(p.id, option)) return;
    button.classList.add("is-done");
    button.textContent = "\u2713";
    setTimeout(() => { button.classList.remove("is-done"); button.textContent = "+"; }, 1200);
    toast(`${option ? `${p.name}, ${option}` : p.name} added to cart`);
  };
  return button;
}

function renderGrid() {
  const query = $("search").value.trim().toLowerCase();
  const shown = products.filter((p) => matches(p, query));
  $("grid").replaceChildren(...shown.map(card));
  $("grid").hidden = shown.length === 0;
  $("empty").hidden = shown.length > 0;
  $("empty-title").textContent = query ? `Nothing matches “${$("search").value.trim()}”` : "Nothing here yet";
  $("result-count").textContent = `${shown.length} ${shown.length === 1 ? "product" : "products"}`;
}

function resetFilters() {
  category = ALL;
  $("search").value = "";
  renderChips();
  renderGrid();
  $("search").focus();
}

// ---- product dialog ----

function openProduct(p) {
  let qty = 1;
  const chosen = () => $("p-opts").querySelector("input:checked")?.value ?? "";
  const drawQty = () => {
    keepFocus($("p-qty"), () => $("p-qty").replaceChildren(stepper(qty, p.name, (next) => { qty = next; drawQty(); }, 1)));
    $("p-add").textContent = p.soldOut ? "Sold out" : `Add to cart · ${money(p.price * qty)}`;
  };
  $("p-art").replaceWith(Object.assign(art(p), { id: "p-art" }));
  $("p-art").append(badge(p) ?? "");
  $("p-category").textContent = p.category;
  $("p-name").textContent = p.name;
  $("p-price").replaceChildren(price(p));
  $("p-desc").textContent = p.description;
  $("p-details").replaceChildren(...(p.details ?? []).map((text) => el("li", { textContent: text })));
  $("p-opts").hidden = !p.options;
  $("p-opts").replaceChildren(...(p.options ? [el("legend", { textContent: p.options.label }), ...p.options.values.map((value, i) =>
    el("label", { className: "opt" }, el("input", { type: "radio", name: "option", value, checked: i === 0, className: "sr" }), el("span", { textContent: value })))] : []));
  $("p-qty").hidden = Boolean(p.soldOut);
  $("p-add").disabled = Boolean(p.soldOut);
  $("p-add").onclick = () => {
    if (!cart.add(p.id, chosen(), qty)) return;
    $("product").close();
    $("cart").showModal();
  };
  drawQty();
  $("product").showModal();
}

// ---- cart drawer and checkout ----

function lineRow(line, editable) {
  const text = el("div", { className: "line-text" }, el("strong", { textContent: line.product.name }),
    el("span", { className: "muted small", textContent: [line.option, editable ? `${money(line.product.price)} each` : `Qty ${line.qty}`].filter(Boolean).join(" · ") }));
  const row = el("li", { className: "line" }, art(line.product, "thumb"), text, el("strong", { className: "line-total", textContent: money(line.total) }));
  if (!editable) return row;
  const remove = el("button", { className: "link small", type: "button", textContent: "Remove" });
  remove.setAttribute("aria-label", `Remove ${lineLabel(line)} from cart`);
  remove.onclick = () => cart.remove(line.key);
  text.append(el("div", { className: "line-tools" }, stepper(line.qty, lineLabel(line), (next) => cart.setQty(line.key, next)), remove));
  return row;
}

function renderDeliveryMeter(subtotal) {
  const rule = shop.delivery;
  $("ship").hidden = !rule?.freeOver || subtotal === 0;
  if ($("ship").hidden) return;
  const { remaining } = deliveryFor(subtotal, rule);
  $("ship-text").textContent = remaining ? `${money(remaining)} away from free delivery` : "You have free delivery";
  $("ship-bar").style.width = `${Math.min(100, (subtotal / rule.freeOver) * 100)}%`;
}

function renderCart() {
  const lines = cart.lines();
  const count = cart.count();
  $("count").textContent = count;
  $("count").classList.toggle("is-empty", count === 0);
  $("open-cart").setAttribute("aria-label", `Open cart, ${count} ${count === 1 ? "item" : "items"}`);
  keepFocus($("cart"), () => $("lines").replaceChildren(...lines.map((line) => lineRow(line, true))));
  $("cart-empty").hidden = lines.length > 0;
  $("cart-foot").hidden = lines.length === 0;
  $("subtotal").textContent = money(cart.subtotal());
  renderDeliveryMeter(cart.subtotal());
}

// Replay the little bounce on the cart button.
function bumpCart() {
  $("open-cart").classList.remove("bump");
  void $("open-cart").offsetWidth;
  $("open-cart").classList.add("bump");
}

let toastTimer;
function toast(message) {
  $("toast-text").textContent = message;
  $("toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $("toast").hidden = true; }, 3200);
}

function showCheckout() {
  const subtotal = cart.subtotal();
  const { cost } = deliveryFor(subtotal, shop.delivery);
  $("co-lines").replaceChildren(...cart.lines().map((line) => lineRow(line, false)));
  $("co-subtotal").textContent = money(subtotal);
  $("co-delivery-row").hidden = !shop.delivery;
  $("co-delivery").textContent = cost ? money(cost) : "Free";
  $("co-total").textContent = money(subtotal + cost);
  $("cart").close();
  // To take real payments, send cart.lines() to your server here (see README).
  $("checkout-dialog").showModal();
}

// ---- start ----

// Close a dialog when its backdrop is clicked.
document.querySelectorAll("dialog").forEach((dialog) =>
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); }));

$("search").addEventListener("input", renderGrid);
$("reset").onclick = resetFilters;
$("open-cart").onclick = () => $("cart").showModal();
$("toast-cart").onclick = () => { $("toast").hidden = true; $("cart").showModal(); };
$("checkout").onclick = showCheckout;
cart.onChange(() => { renderCart(); bumpCart(); });
renderShopText();
renderFeatured();
renderChips();
renderGrid();
renderCart();
