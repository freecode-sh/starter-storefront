// LEAVE ALONE. Draws the shop from content.js. Wording is renamed with `words` in content.js, not here.
import { shop, categories, products } from "./content.js";
import { createCart, deliveryFor, optionSets, joinOptions, unitPrice } from "./cart.js";
import { artSvg } from "./art.js";

// Default wording. Any key can be replaced with `words: { key: "..." }` in content.js.
const words = {
  shop: "Shop", story: "Our story", help: "Help", cart: "Cart", cartTitle: "Your cart", viewCart: "View cart",
  shopTitle: "Shop the collection", search: "Search products", all: "All", featured: "Featured", from: "From",
  product: "product", products: "products", add: "Add to cart", added: "added to cart", soldOut: "Sold out", save: "Save",
  noMatch: "Nothing here yet", noMatchText: "Try a shorter search or another filter.", reset: "Clear search and filters",
  emptyCart: "Your cart is empty", emptyCartText: "Add something you like and it will wait here.", keepBrowsing: "Keep browsing",
  each: "each", remove: "Remove", subtotal: "Subtotal", delivery: "Delivery", free: "Free", total: "Total",
  deliveryNote: "Delivery is worked out at checkout.", freeDelivery: "You have free delivery", toFreeDelivery: "away from free delivery",
  checkout: "Checkout", summary: "Order summary", sendOrder: "Send order by email", back: "Back to shop",
  ...shop.words,
};

const $ = (id) => document.getElementById(id);
const root = document.documentElement;
const format = new Intl.NumberFormat(shop.locale, { style: "currency", currency: shop.currency ?? "USD", trailingZeroDisplay: "stripIfInteger" });
const money = (amount) => format.format(amount);
const cart = createCart(products);
const categoryList = categories.map((c) => (typeof c === "string" ? { name: c } : c));
const categoriesOf = (p) => [].concat(p.category ?? []);
let category = null; // null shows every product

// ---- small builders ----

function el(tag, props = {}, ...kids) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids.filter((kid) => kid != null && kid !== ""));
  return node;
}

// A product's picture: its photo when it has `image`, otherwise a drawing in its colours.
function art(product, extraClass = "") {
  const node = el("div", { className: `art ${extraClass}` });
  if (product.color) node.style.setProperty("--c", product.color);
  if (product.color2) node.style.setProperty("--c2", product.color2);
  if (product.image) {
    node.classList.add("photo");
    node.append(el("img", { src: product.image, alt: "", loading: "lazy" }));
  } else node.innerHTML = artSvg(product.art);
  return node;
}

const onSale = (p) => p.compareAt > p.price;

function badge(p) {
  if (p.soldOut) return el("span", { className: "badge out", textContent: words.soldOut });
  if (onSale(p)) return el("span", { className: "badge sale", textContent: `${words.save} ${Math.round((1 - p.price / p.compareAt) * 100)}%` });
  if (p.badge) return el("span", { className: "badge", textContent: p.badge });
  return null;
}

function price(p, amount = p.price) {
  const now = el("span", { className: onSale(p) ? "now sale" : "now", textContent: money(amount) });
  if (!onSale(p)) return el("p", { className: "price" }, now);
  return el("p", { className: "price" }, now, el("span", { className: "sr", textContent: " was " }), el("s", { textContent: money(p.compareAt + amount - p.price) }));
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
  document.querySelectorAll("[data-w]").forEach((node) => { node.textContent = words[node.dataset.w]; });
  document.querySelectorAll("[data-story]").forEach((node) => { node.hidden = !story; });
  for (const id of ["brand", "foot-name"]) $(id).textContent = shop.name;
  for (const id of ["brand-mark", "foot-mark"]) $(id).textContent = shop.name.trim().charAt(0);
  $("notice").textContent = shop.notice ?? "";
  $("notice").hidden = !shop.notice;
  $("hero-eyebrow").textContent = hero.eyebrow ?? "";
  $("hero-title").textContent = hero.title ?? shop.name;
  $("hero-text").textContent = hero.text ?? shop.tagline ?? "";
  $("hero-cta").textContent = hero.cta ?? words.shopTitle;
  $("search").placeholder = words.search;
  $("filter-label").textContent = shop.filterLabel ?? "";
  $("chips").setAttribute("aria-label", shop.filterLabel ?? words.shop);
  $("story").hidden = !story;
  if (story) {
    $("story-title").textContent = story.title;
    $("story-text").textContent = story.text ?? "";
    $("stats").replaceChildren(...(story.stats ?? []).map((s) => el("div", {}, el("dt", { textContent: s.label }), el("dd", { textContent: s.value }))));
  }
  $("perks").replaceChildren(...(shop.perks ?? []).map((perk) =>
    el("li", {}, el("strong", { textContent: perk.title }), el("span", { textContent: perk.text ?? "" }))));
  $("perks").hidden = !shop.perks?.length;
  $("foot-tagline").textContent = shop.tagline ?? "";
  $("foot-cols").replaceChildren(...(shop.footer ?? []).map((col) =>
    el("div", {}, el("h3", { textContent: col.title }), el("ul", {}, ...col.lines.map((line) => el("li", { textContent: line }))))));
  $("legal").textContent = `© ${new Date().getFullYear()} ${shop.name}. ${shop.footnote ?? ""}`;
  $("empty-art").append(art({ art: "blob" }));
  $("cart-empty-art").append(art({ art: "box" }));
}

// Hero pictures: up to three ids from shop.featured. The first is the big one.
function renderFeatured() {
  const picks = (shop.featured ?? []).map((id) => products.find((p) => p.id === id)).filter(Boolean).slice(0, 3);
  if (!picks.length && products[0]) picks.push(products[0]);
  $("featured").dataset.count = picks.length;
  $("featured").replaceChildren(...picks.map((p, i) => {
    const tile = el("button", { className: "feature", type: "button" }, art(p),
      el("span", { className: "feature-card" },
        i === 0 ? el("span", { className: "eyebrow", textContent: words.featured }) : "",
        el("strong", { textContent: p.name }),
        el("span", { className: "muted", textContent: `${words.from} ${money(p.price)}` })));
    tile.setAttribute("aria-label", `${words.featured}: ${p.name}`);
    tile.onclick = () => openProduct(p);
    return tile;
  }));
}

function renderChips() {
  const chips = [{ name: words.all, value: null }, ...categoryList.map((c) => ({ ...c, value: c.name }))];
  $("chips").replaceChildren(...chips.map(({ name, value, color }) => {
    const dot = color ? el("span", { className: "dot" }) : "";
    if (dot) dot.style.background = color;
    const chip = el("button", { className: "chip", type: "button" }, dot, name);
    chip.setAttribute("aria-pressed", String(value === category));
    chip.onclick = () => { category = value; renderChips(); renderGrid(); };
    return chip;
  }));
  $("chips").parentElement.hidden = categoryList.length === 0;
}

function matches(p, query) {
  const inCategory = category === null || categoriesOf(p).includes(category);
  return inCategory && (!query || `${p.name} ${p.description} ${categoriesOf(p).join(" ")}`.toLowerCase().includes(query));
}

function card(p) {
  const open = el("button", { className: "card-open", type: "button" }, art(p),
    el("span", { className: "card-body" },
      el("span", { className: "eyebrow", textContent: categoriesOf(p).join(" · ") }),
      el("strong", { className: "card-name", textContent: p.name }),
      price(p)));
  open.setAttribute("aria-label", `${p.name}, ${money(p.price)}${p.soldOut ? `, ${words.soldOut}` : ""}`);
  open.onclick = () => openProduct(p);
  const item = el("article", { className: p.soldOut ? "card is-out" : "card" }, open, badge(p));
  if (!p.soldOut) item.append(quickAdd(p));
  return item;
}

// The round + button on a card. Adds straight away, or opens the product when there is a size or option to pick.
function quickAdd(p) {
  const button = el("button", { className: "quick", type: "button", textContent: "+" });
  button.setAttribute("aria-label", `${words.add}: ${p.name}`);
  button.onclick = () => {
    if (optionSets(p).length) return openProduct(p);
    if (!cart.add(p.id)) return;
    button.classList.add("is-done");
    button.textContent = "✓";
    setTimeout(() => { button.classList.remove("is-done"); button.textContent = "+"; }, 1200);
    toast(`${p.name} ${words.added}`);
  };
  return button;
}

function renderGrid() {
  const typed = $("search").value.trim();
  const shown = products.filter((p) => matches(p, typed.toLowerCase()));
  $("grid").replaceChildren(...shown.map(card));
  $("grid").hidden = shown.length === 0;
  $("empty").hidden = shown.length > 0;
  $("empty-title").textContent = typed ? `${words.noMatch}: “${typed}”` : words.noMatch;
  $("result-count").textContent = `${shown.length} ${shown.length === 1 ? words.product : words.products}`;
}

function resetFilters() {
  category = null;
  $("search").value = "";
  renderChips();
  renderGrid();
  $("search").focus();
}

// ---- product dialog ----

// One group of choices (sizes, scents, colours). Values listed in `out` are shown but cannot be picked.
function optionSet(set, index, onPick) {
  const firstOpen = set.values.find((value) => !set.out?.includes(value));
  return el("fieldset", { className: "opts" }, el("legend", { textContent: set.label }), ...set.values.map((value) => {
    const input = el("input", { type: "radio", name: `option-${index}`, value, checked: value === firstOpen, disabled: Boolean(set.out?.includes(value)), className: "sr" });
    input.onchange = onPick;
    const extra = set.add?.[value] ? ` +${money(set.add[value])}` : "";
    return el("label", { className: "opt" }, input, el("span", { textContent: value + extra }));
  }));
}

function openProduct(p) {
  let qty = 1;
  const sets = optionSets(p);
  const chosen = () => joinOptions(sets.map((_, i) => $("p-opts").querySelector(`input[name="option-${i}"]:checked`)?.value));
  const draw = () => {
    const each = unitPrice(p, chosen());
    keepFocus($("p-qty"), () => $("p-qty").replaceChildren(stepper(qty, p.name, (next) => { qty = next; draw(); }, 1)));
    $("p-price").replaceChildren(price(p, each));
    $("p-add").textContent = p.soldOut ? words.soldOut : `${words.add} · ${money(each * qty)}`;
  };
  $("p-art").replaceWith(Object.assign(art(p), { id: "p-art" }));
  $("p-art").append(badge(p) ?? "");
  $("p-category").textContent = categoriesOf(p).join(" · ");
  $("p-name").textContent = p.name;
  $("p-desc").textContent = p.description ?? "";
  $("p-details").replaceChildren(...(p.details ?? []).map((text) => el("li", { textContent: text })));
  $("p-opts").replaceChildren(...sets.map((set, i) => optionSet(set, i, draw)));
  $("p-qty").hidden = Boolean(p.soldOut);
  $("p-add").disabled = Boolean(p.soldOut);
  $("p-add").onclick = () => {
    if (!cart.add(p.id, chosen(), qty)) return;
    $("product").close();
    $("cart").showModal();
  };
  draw();
  $("product").showModal();
}

// ---- cart drawer and checkout ----

function lineRow(line, editable) {
  const text = el("div", { className: "line-text" }, el("strong", { textContent: line.product.name }),
    el("span", { className: "muted small", textContent: [line.option, editable ? `${money(line.price)} ${words.each}` : `× ${line.qty}`].filter(Boolean).join(" · ") }));
  const row = el("li", { className: "line" }, art(line.product, "thumb"), text, el("strong", { className: "line-total", textContent: money(line.total) }));
  if (!editable) return row;
  const remove = el("button", { className: "link small", type: "button", textContent: words.remove });
  remove.setAttribute("aria-label", `${words.remove} ${lineLabel(line)}`);
  remove.onclick = () => cart.remove(line.key);
  text.append(el("div", { className: "line-tools" }, stepper(line.qty, lineLabel(line), (next) => cart.setQty(line.key, next)), remove));
  return row;
}

function renderDeliveryMeter(subtotal) {
  const rule = shop.delivery;
  $("ship").hidden = !rule?.freeOver || subtotal === 0;
  if ($("ship").hidden) return;
  const { remaining } = deliveryFor(subtotal, rule);
  $("ship-text").textContent = remaining ? `${money(remaining)} ${words.toFreeDelivery}` : words.freeDelivery;
  $("ship-bar").style.width = `${Math.min(100, (subtotal / rule.freeOver) * 100)}%`;
}

function renderCart() {
  const lines = cart.lines();
  const count = cart.count();
  $("count").textContent = count;
  $("count").classList.toggle("is-empty", count === 0);
  $("open-cart").setAttribute("aria-label", `${words.cart}: ${count}`);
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

// The order as plain text, for the "Send order by email" button.
function orderText(lines, subtotal, cost) {
  const rows = lines.map((line) => `${line.qty} x ${lineLabel(line)}: ${money(line.total)}`);
  if (shop.delivery) rows.push(`${words.delivery}: ${cost ? money(cost) : words.free}`);
  return [...rows, `${words.total}: ${money(subtotal + cost)}`].join("\n");
}

function showCheckout() {
  const subtotal = cart.subtotal();
  const lines = cart.lines();
  const { cost } = deliveryFor(subtotal, shop.delivery);
  const { note, email } = shop.checkout ?? {};
  $("co-lines").replaceChildren(...lines.map((line) => lineRow(line, false)));
  $("co-subtotal").textContent = money(subtotal);
  $("co-delivery-row").hidden = !shop.delivery;
  $("co-delivery").textContent = cost ? money(cost) : words.free;
  $("co-total").textContent = money(subtotal + cost);
  $("co-note").textContent = note ?? "";
  $("co-note").hidden = !note;
  $("co-send").hidden = !email;
  if (email) $("co-send").href = `mailto:${email}?subject=${encodeURIComponent(`${shop.name}: ${words.summary}`)}&body=${encodeURIComponent(orderText(lines, subtotal, cost))}`;
  $("cart").close();
  // Opening the summary does not submit an order. See README for the confirmation flow.
  $("checkout-dialog").showModal();
}

// ---- start ----

// The look comes from content.js. theme.css then says which hero layout and picture backdrop that look uses.
if (shop.look) root.dataset.look = shop.look;
if (shop.accent) root.style.setProperty("--accent", shop.accent);
for (const name of ["hero", "tile"]) root.dataset[name] = getComputedStyle(root).getPropertyValue(`--${name}`).trim();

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
