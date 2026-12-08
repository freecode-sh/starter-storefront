// Cart logic with no DOM code. Lines are { key, id, option, qty }.
// Prices come from the products array you pass in, so they are never stored.
const STORAGE_KEY = "storefront-cart";
const MAX_QTY = 99; // most of one line a shopper can hold

export function createCart(products, storage = globalThis.localStorage) {
  const byId = new Map(products.map((p) => [p.id, p]));
  const canBuy = (id) => byId.has(id) && !byId.get(id).soldOut;
  const clamp = (qty) => Math.min(MAX_QTY, Math.max(0, Math.floor(Number(qty)) || 0));
  let items = load();
  const listeners = new Set();

  function load() {
    try {
      const saved = JSON.parse(storage.getItem(STORAGE_KEY));
      if (!Array.isArray(saved)) return [];
      return saved.map((i) => ({ ...i, qty: clamp(i.qty) })).filter((i) => canBuy(i.id) && i.qty > 0);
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

  return {
    onChange(fn) {
      listeners.add(fn);
    },
    // Returns true when the product was added.
    add(id, option = "", qty = 1) {
      if (!canBuy(id) || clamp(qty) === 0) return false;
      const key = `${id}|${option}`;
      const line = items.find((i) => i.key === key);
      if (line) line.qty = clamp(line.qty + clamp(qty));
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
    // Lines with the product attached and a line total.
    lines() {
      return items.map((i) => ({ ...i, product: byId.get(i.id), total: byId.get(i.id).price * i.qty }));
    },
    count: () => items.reduce((n, i) => n + i.qty, 0),
    subtotal: () => items.reduce((sum, i) => sum + byId.get(i.id).price * i.qty, 0),
  };
}

// Delivery rule: a flat fee, free once the subtotal reaches freeOver.
// Returns { cost, remaining } where remaining is how much more unlocks free delivery.
export function deliveryFor(subtotal, { flat = 0, freeOver = Infinity } = {}) {
  const free = subtotal === 0 || subtotal >= freeOver;
  return { cost: free ? 0 : flat, remaining: Math.max(0, freeOver - subtotal) };
}
