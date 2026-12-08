import { shop, categories, products } from "./content.js";
import { createCart } from "./cart.js";

const $ = (id) => document.getElementById(id);
const money = new Intl.NumberFormat(shop.locale, { style: "currency", currency: shop.currency });
const cart = createCart(products);
let category = "All";

function el(tag, props = {}, ...kids) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids);
  return node;
}

function art(product, cls = "art") {
  const node = el("div", { className: cls, textContent: product.emoji });
  node.style.setProperty("--art", product.color);
  node.setAttribute("aria-hidden", "true");
  return node;
}

function renderChips() {
  $("chips").replaceChildren(
    ...["All", ...categories].map((name) => {
      const chip = el("button", { className: "chip", type: "button", textContent: name });
      chip.setAttribute("aria-pressed", String(name === category));
      chip.onclick = () => { category = name; renderChips(); renderGrid(); };
      return chip;
    }),
  );
}

function renderGrid() {
  const q = $("search").value.trim().toLowerCase();
  const shown = products.filter((p) =>
    (category === "All" || p.category === category) &&
    (!q || `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(q)));
  $("empty").hidden = shown.length > 0;
  $("grid").replaceChildren(...shown.map((p) => {
    const open = el("button", { className: "card-open", type: "button" }, art(p),
      el("div", { className: "card-body" }, el("h3", { textContent: p.name }), el("p", { textContent: money.format(p.price) })));
    open.setAttribute("aria-label", `${p.name}, ${money.format(p.price)}. View details`);
    open.onclick = () => openProduct(p);
    const add = el("button", { className: "primary add", type: "button", textContent: "Add to cart" });
    add.onclick = () => cart.add(p.id, p.options?.values[0] ?? "");
    return el("article", { className: "card" }, open, add);
  }));
}

function openProduct(p) {
  $("p-art").replaceWith(Object.assign(art(p, "art big"), { id: "p-art" }));
  $("p-name").textContent = p.name;
  $("p-price").textContent = money.format(p.price);
  $("p-desc").textContent = p.description;
  $("p-opt-wrap").hidden = !p.options;
  if (p.options) {
    $("p-opt-label").textContent = p.options.label;
    $("p-opt").replaceChildren(...p.options.values.map((v) => el("option", { value: v, textContent: v })));
  }
  $("p-add").onclick = () => { cart.add(p.id, p.options ? $("p-opt").value : ""); $("product").close(); $("cart").showModal(); };
  $("product").showModal();
}

function lineRow(line, editable) {
  const label = line.option ? `${line.product.name} (${line.option})` : line.product.name;
  const left = el("div", {}, el("strong", { textContent: label }),
    el("div", { className: "meta", textContent: `${money.format(line.product.price)} each` }));
  if (!editable) {
    left.append(el("div", { className: "meta", textContent: `Quantity ${line.qty}` }));
    return el("li", {}, left, el("strong", { textContent: money.format(line.total) }));
  }
  const btn = (text, name, fn) => {
    const b = el("button", { type: "button", textContent: text });
    b.setAttribute("aria-label", `${name} ${label}`);
    b.onclick = fn;
    return b;
  };
  const remove = el("button", { className: "link", type: "button", textContent: "Remove" });
  remove.setAttribute("aria-label", `Remove ${label} from cart`);
  remove.onclick = () => cart.remove(line.key);
  const qty = el("div", { className: "qty" }, btn("-", "Decrease quantity of", () => cart.setQty(line.key, line.qty - 1)),
    el("span", { textContent: String(line.qty) }), btn("+", "Increase quantity of", () => cart.setQty(line.key, line.qty + 1)), remove);
  return el("li", {}, left, el("strong", { textContent: money.format(line.total) }), qty);
}

function renderCart() {
  const lines = cart.lines();
  $("count").textContent = cart.count();
  $("open-cart").setAttribute("aria-label", `Open cart, ${cart.count()} items`);
  $("lines").replaceChildren(...lines.map((l) => lineRow(l, true)));
  $("cart-empty").hidden = lines.length > 0;
  $("cart-foot").hidden = lines.length === 0;
  $("subtotal").textContent = money.format(cart.subtotal());
}

function showCheckout() {
  $("co-lines").replaceChildren(...cart.lines().map((l) => lineRow(l, false)));
  $("co-total").textContent = money.format(cart.subtotal());
  $("cart").close();
  $("checkout-dialog").showModal();
}

// Close a dialog when its backdrop is clicked.
document.querySelectorAll("dialog").forEach((d) =>
  d.addEventListener("click", (e) => { if (e.target === d) d.close(); }));

document.title = shop.name;
$("brand").textContent = shop.name;
$("shop-name").textContent = shop.name;
$("tagline").textContent = shop.tagline;
$("search").addEventListener("input", renderGrid);
$("open-cart").onclick = () => $("cart").showModal();
$("checkout").onclick = showCheckout;
cart.onChange(renderCart);
renderChips();
renderGrid();
renderCart();
