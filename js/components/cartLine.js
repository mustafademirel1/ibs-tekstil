/** Sepet satırı ve toplam tutar blokları (sepet çekmecesi + ödeme özeti ortak kullanır). */
(function (IBS) {
  const { formatPrice } = IBS.utils;

  IBS.components.cartLineHTML = function (line, { editable = true } = {}) {
    const p = IBS.data.getProductById(line.productId);
    if (!p) return '';
    const color = p.colors.find((c) => c.name === line.color) || p.colors[0];
    const url = `#/urun/${p.slug}?renk=${encodeURIComponent(color.name)}`;
    const max = IBS.config.maxQtyPerLine;

    return `
      <li class="cart-line">
        <a class="cart-line__img" href="${url}" tabindex="-1">
          ${IBS.components.productMediaHTML(p, color, { label: p.name })}
          ${editable ? '' : `<span class="cart-line__qty-badge">${line.qty}</span>`}
        </a>
        <div class="cart-line__info">
          <div class="cart-line__top">
            <a class="cart-line__name" href="${url}">${p.name}</a>
            <span class="cart-line__price">${formatPrice(p.price * line.qty)}</span>
          </div>
          <p class="muted small">${color.name} · Beden ${line.size}</p>
          ${editable ? `
          <div class="cart-line__actions">
            <div class="qty qty--sm" role="group" aria-label="Adet">
              <button type="button" data-qty-dec="${line.key}" aria-label="Azalt">−</button>
              <span aria-live="polite">${line.qty}</span>
              <button type="button" data-qty-inc="${line.key}" aria-label="Artır" ${line.qty >= max ? 'disabled' : ''}>+</button>
            </div>
            <button type="button" class="link-btn" data-remove="${line.key}">Kaldır</button>
          </div>` : `<p class="muted small">Birim: ${formatPrice(p.price)}</p>`}
        </div>
      </li>`;
  };

  IBS.components.totalsHTML = function (t) {
    return `
      <dl class="totals">
        <div><dt>Ara toplam</dt><dd>${formatPrice(t.subtotal)}</dd></div>
        <div><dt>Kargo</dt><dd>${t.shipping === 0 ? '<span class="text-success">Ücretsiz</span>' : formatPrice(t.shipping)}</dd></div>
        <div class="totals__grand"><dt>Toplam <span class="muted small">(KDV dahil)</span></dt><dd>${formatPrice(t.total)}</dd></div>
      </dl>`;
  };

  IBS.components.shippingProgressHTML = function (t) {
    const threshold = IBS.config.freeShippingThreshold;
    const pct = Math.min(100, (t.subtotal / threshold) * 100);
    const msg = t.remainingForFreeShipping > 0
      ? `Ücretsiz kargo için <strong>${formatPrice(t.remainingForFreeShipping)}</strong> daha ekleyin.`
      : 'Tebrikler! Siparişiniz <strong>ücretsiz kargo</strong> kapsamında.';
    return `
      <div class="ship-progress">
        <p class="small">${msg}</p>
        <div class="ship-progress__bar"><span style="width:${pct}%"></span></div>
      </div>`;
  };
})(window.IBS);
