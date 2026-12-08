/** Ürün Detay: galeri, renk/beden seçimi, adet, sepete ekle, kumaş/kalıp bilgisi */
(function (IBS) {
  IBS.pages.product = function ({ params, query }) {
    const { data, components, config, utils } = IBS;
    const p = data.getProductBySlug(params[0]);
    if (!config.collectionLive) return IBS.pages.collection({ query: new URLSearchParams() });
    if (!p) return IBS.pages.notFound();
    utils.setTitle(p.name);

    const state = {
      colorIdx: Math.max(0, p.colors.findIndex((c) => c.name === query.get('renk'))),
      size: null,
      qty: 1,
      view: 0,
    };

    const chart = p.sizes === config.letterSizes || p.sizes.includes('M') ? config.sizeChart.letter : config.sizeChart.waist;

    const html = `
      <nav class="container breadcrumb" aria-label="Sayfa konumu">
        <a href="#/">Ana Sayfa</a><span>/</span><a href="#/koleksiyon">Koleksiyon</a><span>/</span><span aria-current="page">${p.name}</span>
      </nav>

      <section class="container pdp">
        <div class="gallery">
          <div class="gallery__main" data-gallery-main>
            <div class="gallery__img" data-gallery-img></div>
            <button type="button" class="gallery__nav gallery__nav--prev" data-gallery-step="-1" aria-label="Önceki görsel">${IBS.icons.chevronLeft}</button>
            <button type="button" class="gallery__nav gallery__nav--next" data-gallery-step="1" aria-label="Sonraki görsel">${IBS.icons.chevronRight}</button>
            ${components.badgeHTML(p)}
          </div>
          <div class="gallery__thumbs" data-gallery-thumbs role="group" aria-label="Ürün görselleri"></div>
        </div>

        <div class="pdp__info">
          <p class="eyebrow">${config.fitLabels[p.fit]}</p>
          <h1>${p.name}</h1>
          ${components.priceHTML(p, 'pdp__price')}
          <p class="pdp__short">${p.short}</p>

          <div class="option">
            <div class="option__label"><span>Renk: <strong data-color-name></strong></span></div>
            <div class="swatch-row" role="group" aria-label="Renk seçimi">
              ${p.colors.map((c, i) => `<button type="button" class="swatch-lg" style="--c:${c.hex}" data-color="${i}" aria-label="${c.name}" title="${c.name}"></button>`).join('')}
            </div>
          </div>

          <div class="option">
            <div class="option__label">
              <span>Beden: <strong data-size-name>Seçiniz</strong></span>
              <button type="button" class="link-btn" data-open-size-guide>Beden tablosu</button>
            </div>
            <div class="chip-row" role="group" aria-label="Beden seçimi" data-size-row>
              ${p.sizes.map((s) => {
                const oos = p.outOfStock.includes(s);
                return `<button type="button" class="chip chip--size" data-size="${s}" aria-pressed="false" ${oos ? 'disabled title="Tükendi"' : ''}>${s}</button>`;
              }).join('')}
            </div>
            <p class="field-error" data-size-error hidden>Lütfen bir beden seçin.</p>
            ${p.outOfStock.length ? `<p class="muted small">Üstü çizili bedenler geçici olarak tükendi.</p>` : ''}
          </div>

          <div class="buy-row">
            <div class="qty" role="group" aria-label="Adet">
              <button type="button" data-qty="-1" aria-label="Azalt">−</button>
              <span data-qty-value aria-live="polite">1</span>
              <button type="button" data-qty="1" aria-label="Artır">+</button>
            </div>
            <button type="button" class="btn btn--whatsapp btn--lg" data-whatsapp-order>${IBS.icons.whatsapp} WhatsApp ile Sipariş Ver</button>
          </div>
          <div class="secondary-actions">
            <button type="button" class="btn btn--ghost btn--lg" data-add-to-cart title="Birden fazla model sipariş etmek için listeye ekleyin">${IBS.icons.bag} Sepete Ekle</button>
            <a class="btn btn--ghost btn--lg" href="#/magaza">${IBS.icons.store} ${config.store.cta}</a>
          </div>
          <p class="order-hint">${IBS.icons.whatsapp}<span>${config.factory.orderNotice} Seçtiğiniz model, renk, beden ve adet mesaja otomatik eklenir. Birden fazla model için sepete ekleyip tek mesajla gönderebilirsiniz.</span></p>

          <ul class="perks">
            <li>${IBS.icons.whatsapp}<span>WhatsApp sipariş hattı: <a class="text-link" href="${utils.whatsappUrl()}" target="_blank" rel="noopener">${config.whatsapp.display}</a></span></li>
            <li>${IBS.icons.truck}<span><strong>1–3 iş günü</strong> içinde kargoda · 1.500 TL üzeri ücretsiz</span></li>
            <li>${IBS.icons.store}<span>Yerinde incelemek için <a class="text-link" href="#/magaza">Adarman Mağazası</a>, Merter / İstanbul</span></li>
          </ul>

          <div class="accordion">
            <details open>
              <summary>Ürün Açıklaması</summary>
              <div class="accordion__content"><p>${p.description}</p><p class="muted small" style="margin-top:10px">${p.model}</p></div>
            </details>
            <details>
              <summary>Kumaş</summary>
              <div class="accordion__content">
                <dl class="spec">
                  <dt>İçerik</dt><dd>${p.fabric.composition}</dd>
                  <dt>Kumaş</dt><dd>${p.fabric.weight}</dd>
                  <dt>Üretim</dt><dd>${p.fabric.origin}</dd>
                </dl>
              </div>
            </details>
            <details>
              <summary>Kalıp</summary>
              <div class="accordion__content"><p>${p.fitInfo}</p></div>
            </details>
            <details data-size-guide>
              <summary>Beden Tablosu</summary>
              <div class="accordion__content">
                <table class="size-table">
                  <thead><tr><th>Beden</th><th>Bel (cm)</th><th>Basen (cm)</th><th>İç boy (cm)</th></tr></thead>
                  <tbody>${chart.map((r) => `<tr><td>${r.size}</td><td>${r.waist}</td><td>${r.hip}</td><td>${r.inseam}</td></tr>`).join('')}</tbody>
                </table>
              </div>
            </details>
            <details>
              <summary>Bakım</summary>
              <div class="accordion__content"><ul class="bullet">${p.care.map((c) => `<li>${c}</li>`).join('')}</ul></div>
            </details>
          </div>
        </div>
      </section>

      <section class="section section--tight">
        <div class="container">
          <div class="section__head"><h2>Bunları da beğenebilirsiniz</h2></div>
          <div class="product-grid">${data.getRelated(p).map((r) => components.productCard(r)).join('')}</div>
        </div>
      </section>`;

    function mount(root) {
      const imgEl = root.querySelector('[data-gallery-img]');
      const thumbsEl = root.querySelector('[data-gallery-thumbs]');
      const sizeError = root.querySelector('[data-size-error]');

      // Fotoğraf varsa fotoğraflar, yoksa çizimler (bkz. components/productMedia.js)
      const views = () => components.productViews(p, p.colors[state.colorIdx]);

      function renderGallery() {
        const c = p.colors[state.colorIdx];
        const list = views();
        if (state.view >= list.length) state.view = 0;
        const v = list[state.view];
        imgEl.innerHTML = components.productMediaHTML(p, c, { index: v.index, label: `${p.name}, ${c.name} — ${v.label}` });
        thumbsEl.innerHTML = list.map((t, i) => `
          <button type="button" class="thumb" data-view="${i}" aria-label="${t.label}" aria-current="${i === state.view}">
            ${components.productMediaHTML(p, c, { index: t.index })}
          </button>`).join('');
      }

      function renderOptions() {
        root.querySelector('[data-color-name]').textContent = p.colors[state.colorIdx].name;
        root.querySelectorAll('[data-color]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.color) === state.colorIdx)));
        root.querySelector('[data-size-name]').textContent = state.size || 'Seçiniz';
        root.querySelectorAll('[data-size]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.size === state.size)));
        root.querySelector('[data-qty-value]').textContent = state.qty;
      }

      root.addEventListener('click', (e) => {
        const t = e.target.closest('button');
        if (!t) return;

        if (t.dataset.color !== undefined) {
          state.colorIdx = Number(t.dataset.color);
          try { history.replaceState(null, '', `#/urun/${p.slug}?renk=${encodeURIComponent(p.colors[state.colorIdx].name)}`); } catch { /* file:// kısıtlaması */ }
          renderGallery();
        } else if (t.dataset.view !== undefined) {
          state.view = Number(t.dataset.view);
          renderGallery();
        } else if (t.dataset.galleryStep) {
          const n = views().length;
          state.view = (state.view + Number(t.dataset.galleryStep) + n) % n;
          renderGallery();
        } else if (t.dataset.size) {
          state.size = t.dataset.size;
          sizeError.hidden = true;
        } else if (t.dataset.qty) {
          state.qty = Math.max(1, Math.min(config.maxQtyPerLine, state.qty + Number(t.dataset.qty)));
        } else if (t.hasAttribute('data-open-size-guide')) {
          const guide = root.querySelector('[data-size-guide]');
          guide.open = true;
          guide.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        } else if (t.hasAttribute('data-add-to-cart') || t.hasAttribute('data-whatsapp-order')) {
          if (!state.size) {
            sizeError.hidden = false;
            const row = root.querySelector('[data-size-row]');
            row.classList.remove('shake'); void row.offsetWidth; row.classList.add('shake');
            return;
          }
          if (t.hasAttribute('data-whatsapp-order')) {
            const msg = utils.productOrderMessage(p, { color: p.colors[state.colorIdx].name, size: state.size, qty: state.qty });
            window.open(utils.whatsappUrl(msg), '_blank', 'noopener');
            return;
          }
          IBS.cart.addItem({ productId: p.id, color: p.colors[state.colorIdx].name, size: state.size, qty: state.qty });
          utils.toast(`${p.name} sepete eklendi.`);
          components.openCart();
          return;
        } else {
          return;
        }
        renderOptions();
      });

      renderGallery();
      renderOptions();
    }

    return { html, mount };
  };
})(window.IBS);
