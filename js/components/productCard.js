/** Ürün kartı: vitrin ve koleksiyon listelerinde kullanılır. */
(function (IBS) {
  const { formatPrice } = IBS.utils;

  function cardMedia(p, colorIdx) {
    const c = p.colors[colorIdx];
    const { productMediaHTML } = IBS.components;
    return (
      productMediaHTML(p, c, { index: 0, className: 'pants-svg--front', label: `${p.name}, ${c.name}` }) +
      productMediaHTML(p, c, { index: 1, className: 'pants-svg--back' })
    );
  }

  const productUrl = (p, colorName) => `#/urun/${p.slug}?renk=${encodeURIComponent(colorName)}`;

  IBS.components.priceHTML = function (p, extraClass = '') {
    return p.oldPrice
      ? `<span class="price ${extraClass}"><del>${formatPrice(p.oldPrice)}</del> <span class="price--sale">${formatPrice(p.price)}</span></span>`
      : `<span class="price ${extraClass}">${formatPrice(p.price)}</span>`;
  };

  IBS.components.badgeHTML = function (p) {
    if (!p.badge) return '';
    return `<span class="badge${p.oldPrice ? ' badge--sale' : ''}">${p.badge}</span>`;
  };

  /** @param {object} p ürün  @param {{colorName?: string}} opts öncelikli gösterilecek renk */
  IBS.components.productCard = function (p, { colorName } = {}) {
    const idx = Math.max(0, p.colors.findIndex((c) => c.name === colorName));
    const c = p.colors[idx];
    return `
      <article class="product-card" data-product-id="${p.id}">
        <a class="product-card__media" href="${productUrl(p, c.name)}" data-card-link>
          <div class="product-card__img" data-card-media>${cardMedia(p, idx)}</div>
          ${IBS.components.badgeHTML(p)}
        </a>
        <div class="product-card__body">
          <div class="product-card__top">
            <h3 class="product-card__name"><a href="${productUrl(p, c.name)}" data-card-link>${p.name}</a></h3>
            ${IBS.components.priceHTML(p)}
          </div>
          <p class="muted small">${IBS.config.fitLabels[p.fit]} · ${p.colors.length} renk</p>
          <div class="card-swatches" role="group" aria-label="${p.name} renkleri">
            ${p.colors.map((col, i) => `
              <button type="button" class="swatch" style="--c:${col.hex}" data-card-swatch="${i}"
                aria-label="${col.name}" title="${col.name}" aria-pressed="${i === idx}"></button>`).join('')}
          </div>
        </div>
      </article>`;
  };

  /** Kart üzerindeki renk noktalarına tıklanınca görseli değiştirir (tek seferlik global dinleyici). */
  IBS.components.bindCardSwatches = function () {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-card-swatch]');
      if (!btn) return;
      const card = btn.closest('.product-card');
      const p = IBS.data.getProductById(card.dataset.productId);
      const idx = Number(btn.dataset.cardSwatch);
      card.querySelector('[data-card-media]').innerHTML = cardMedia(p, idx);
      card.querySelectorAll('[data-card-link]').forEach((a) => (a.href = productUrl(p, p.colors[idx].name)));
      card.querySelectorAll('[data-card-swatch]').forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
    });
  };
})(window.IBS);
