/**
 * Sepet durumu (state). Tarayıcının localStorage alanında saklanır,
 * böylece sayfa yenilense de sepet korunur.
 *
 * Bir sepet satırı: { key, productId, color, size, qty }
 * Fiyat bilgisi her zaman ürün verisinden okunur (güncel fiyat).
 */
(function (IBS) {
  const STORAGE_KEY = 'ibs_cart_v1';
  const listeners = new Set();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      // Artık var olmayan ürünleri temizle
      return Array.isArray(parsed) ? parsed.filter((l) => IBS.data.getProductById(l.productId)) : [];
    } catch {
      return [];
    }
  }

  let items = load();

  function commit() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch { /* gizli sekme vb. durumlarda sessizce devam et */ }
    listeners.forEach((fn) => fn(items));
  }

  const clampQty = (q) => Math.max(1, Math.min(IBS.config.maxQtyPerLine, q));

  IBS.cart = {
    getItems() {
      return items;
    },

    /** Sepet her değiştiğinde fn çağrılır. Aboneliği iptal eden fonksiyon döner. */
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },

    addItem({ productId, color, size, qty = 1 }) {
      const key = `${productId}|${color}|${size}`;
      const existing = items.find((l) => l.key === key);
      if (existing) {
        existing.qty = clampQty(existing.qty + qty);
      } else {
        items = [...items, { key, productId, color, size, qty: clampQty(qty) }];
      }
      commit();
    },

    updateQty(key, qty) {
      if (qty < 1) return IBS.cart.removeItem(key);
      items = items.map((l) => (l.key === key ? { ...l, qty: clampQty(qty) } : l));
      commit();
    },

    removeItem(key) {
      items = items.filter((l) => l.key !== key);
      commit();
    },

    clear() {
      items = [];
      commit();
    },

    getTotals() {
      const { freeShippingThreshold, shippingFee } = IBS.config;
      const subtotal = items.reduce((sum, l) => {
        const p = IBS.data.getProductById(l.productId);
        return sum + (p ? p.price * l.qty : 0);
      }, 0);
      const count = items.reduce((n, l) => n + l.qty, 0);
      const shipping = subtotal === 0 || subtotal >= freeShippingThreshold ? 0 : shippingFee;
      return {
        subtotal,
        shipping,
        total: subtotal + shipping,
        count,
        remainingForFreeShipping: Math.max(0, freeShippingThreshold - subtotal),
      };
    },
  };
})(window.IBS);
