// Cart logic with no DOM code. Lines are { key, id, option, qty }.
// Prices come from the products array you pass in, so they are never stored.
const STORAGE_KEY = "storefront-cart";

export function createCart(products, storage = globalThis.localStorage) {
  const byId = new Map(products.map((p) => [p.id, p]));
  let items = load();
  const listeners = new Set();

  function load() {
    try {
      const saved = JSON.parse(storage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? saved.filter((i) => byId.has(i.id) && i.qty > 0) : [];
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
    add(id, option = "", qty = 1) {
      if (!byId.has(id)) return;
      const key = `${id}|${option}`;
      const line = items.find((i) => i.key === key);
      if (line) line.qty += qty;
      else items.push({ key, id, option, qty });
      commit();
    },
    setQty(key, qty) {
      items = items.map((i) => (i.key === key ? { ...i, qty } : i)).filter((i) => i.qty > 0);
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
