// LEAVE ALONE. Cart logic with no DOM code. Lines are { key, id, option, qty }.
// Prices come from the products array you pass in, so they are never stored. Works with no server.
const STORAGE_KEY = "storefront-cart";
const MAX_QTY = 99; // most of one line a shopper can hold
const JOIN = " / "; // joins the picks when a product has more than one set of options

// A product's option sets as a list, whether it has none, one or several.
export const optionSets = (product) => [].concat(product.options ?? []);
export const joinOptions = (picks) => picks.filter(Boolean).join(JOIN);

// Price of one unit with its option: the product price plus any `add` for the chosen values.
export function unitPrice(product, option = "") {
  const picks = option.split(JOIN);
  return optionSets(product).reduce((sum, set, i) => sum + (set.add?.[picks[i]] ?? 0), product.price);
}

export function createCart(products, storage = globalThis.localStorage) {
  const byId = new Map(products.map((p) => [p.id, p]));
  const clamp = (qty) => Math.min(MAX_QTY, Math.max(0, Math.floor(Number(qty)) || 0));
  // True when the product exists, is in stock, and the option names a value still on sale in every set.
  function canBuy(id, option = "") {
    const product = byId.get(id);
    if (!product || product.soldOut) return false;
    const sets = optionSets(product);
    const picks = option ? option.split(JOIN) : [];
    return picks.length === sets.length && sets.every((set, i) => set.values.includes(picks[i]) && !set.out?.includes(picks[i]));
  }
  let items = load();
  const listeners = new Set();

  function load() {
    try {
      const saved = JSON.parse(storage.getItem(STORAGE_KEY));
      if (!Array.isArray(saved)) return [];
      return saved.map((i) => ({ ...i, option: String(i.option ?? ""), qty: clamp(i.qty) })).filter((i) => canBuy(i.id, i.option) && i.qty > 0);
    } catch {
      return [];
    }
  }

  function commit() {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
    listeners.forEach((fn) => fn());
  }

  const priceOf = (i) => unitPrice(byId.get(i.id), i.option);

  return {
    onChange(fn) {
      listeners.add(fn);
    },
    // Returns true when the product was added.
    add(id, option = "", qty = 1) {
      if (!canBuy(id, option) || clamp(qty) === 0) return false;
      const key = `${id}|${option}`;
      const found = items.find((i) => i.key === key);
      if (found) found.qty = clamp(found.qty + clamp(qty));
      else items.push({ key, id, option, qty: clamp(qty) });
      commit();
      return true;
    },
    setQty(key, qty) {
      items = items.map((i) => (i.key === key ? { ...i, qty: clamp(qty) } : i)).filter((i) => i.qty > 0);
      commit();
    },
    remove(key) {
      items = items.filter((i) => i.key !== key);
      commit();
    },
    clear() {
      items = [];
      commit();
    },
    // Lines with the product, unit price and line total attached.
    lines() {
      return items.map((i) => ({ ...i, product: byId.get(i.id), price: priceOf(i), total: priceOf(i) * i.qty }));
    },
    count: () => items.reduce((n, i) => n + i.qty, 0),
    subtotal: () => items.reduce((sum, i) => sum + priceOf(i) * i.qty, 0),
  };
}

// Delivery rule: a flat fee, free once the subtotal reaches freeOver.
// Returns { cost, remaining } where remaining is how much more unlocks free delivery.
export function deliveryFor(subtotal, { flat = 0, freeOver = Infinity } = {}) {
  const free = subtotal === 0 || subtotal >= freeOver;
  return { cost: free ? 0 : flat, remaining: Math.max(0, freeOver - subtotal) };
}
