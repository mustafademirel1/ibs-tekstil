/** Koleksiyon: ürün listeleme + beden / renk / kalıp filtreleri + sıralama */
(function (IBS) {
  const SORTS = {
    featured: { label: 'Önerilen', fn: (a, b) => Number(b.featured) - Number(a.featured) },
    'price-asc': { label: 'Fiyat: Artan', fn: (a, b) => a.price - b.price },
    'price-desc': { label: 'Fiyat: Azalan', fn: (a, b) => b.price - a.price },
    name: { label: 'İsim (A–Z)', fn: (a, b) => a.name.localeCompare(b.name, 'tr') },
  };

  /** Koleksiyon yayında değilken gösterilen "Çok Yakında" sayfası */
  function comingSoonPage() {
    const { config, utils, icons } = IBS;
    const { store, whatsapp } = config;
    const waMsg = 'Merhaba, İBS Tekstil yeni sezon koleksiyonu hakkında bilgi almak istiyorum.';
    const categories = ['Chino', 'Kumaş Pantolon', 'Geniş Paça', 'Pileli', 'Keten', 'Jogger'];

    return {
      html: `
      <section class="coming-soon">
        <div class="container coming-soon__inner">
          <div class="coming-soon__text">
            <p class="eyebrow"><span class="pulse-dot" aria-hidden="true"></span>Koleksiyon · Yeni Sezon</p>
            <h1>Yeni Sezon Koleksiyonumuz Çok Yakında Yayında</h1>
            <p class="lead">25 yıllık üretim tecrübemizle hazırladığımız yeni modellerimizin çekimleri sürüyor. Koleksiyon yayına girene kadar model, renk ve fiyat bilgisi için bize WhatsApp veya iletişim kanallarımızdan ulaşabilirsiniz.</p>
            <div class="coming-soon__actions">
              <a class="btn btn--whatsapp btn--lg" href="${utils.whatsappUrl(waMsg)}" target="_blank" rel="noopener">${icons.whatsapp} WhatsApp ile Bilgi Al</a>
              <a class="btn btn--ghost btn--lg" href="#/iletisim">${icons.mail} İletişime Geç</a>
            </div>
            <p class="coming-soon__note">${icons.store}<span>Mevcut ürünlerimizi şimdiden <a class="text-link" href="#/magaza">${store.name} mağazamızda</a> (Merter / İstanbul) yerinde inceleyebilirsiniz.</span></p>
          </div>

          <div class="coming-soon__visual" aria-hidden="true">
            <div class="cs-card">
              <span class="cs-card__label">İBS Tekstil</span>
              <strong class="cs-card__title">Yeni<br />Sezon</strong>
              <span class="cs-card__year">${new Date().getFullYear()}</span>
              <div class="cs-card__tags">${categories.map((c) => `<span>${c}</span>`).join('')}</div>
              <span class="cs-card__soon">Çok yakında</span>
            </div>
          </div>
        </div>
      </section>

      ${IBS.components.previewHTML()}

      <section class="section section--alt">
        <div class="container">
          <div class="section__head"><div><p class="eyebrow">Şimdiden ulaşın</p><h2>Koleksiyon yayına girene kadar</h2></div></div>
          <div class="info-cards">
            <div class="info-card info-card--wa">
              <span class="info-card__icon">${icons.whatsapp}</span>
              <h3>WhatsApp</h3>
              <p class="muted">Model ve fiyat bilgisi alın; siparişinizi WhatsApp üzerinden verin.</p>
              <a class="text-link" href="${utils.whatsappUrl(waMsg)}" target="_blank" rel="noopener">${whatsapp.display}</a>
            </div>
            <div class="info-card">
              <span class="info-card__icon">${icons.store}</span>
              <h3>${store.name} Mağazası</h3>
              <p class="muted">${utils.storeAddressHTML()}</p>
              <a class="text-link" href="#/magaza">Mağaza bilgileri ve çalışma saatleri</a>
            </div>
            <div class="info-card">
              <span class="info-card__icon">${icons.phone}</span>
              <h3>Telefon &amp; E-posta</h3>
              <p class="muted">${utils.phoneLinkHTML(store.phone, 'text-link')}<br />${utils.emailLinkHTML(store.email, 'text-link')}</p>
              <a class="text-link" href="#/iletisim">İletişim sayfası</a>
            </div>
          </div>
        </div>
      </section>`,
    };
  }

  IBS.pages.collection = function ({ query }) {
    IBS.utils.setTitle('Koleksiyon');
    if (!IBS.config.collectionLive) return comingSoonPage();
    const { config, data, components } = IBS;

    // Filtre durumu — adres çubuğundan (?kalip=slim&renk=Siyah&beden=32) başlatılabilir
    const state = {
      sizes: new Set(query.getAll('beden')),
      colors: new Set(query.getAll('renk')),
      fits: new Set(query.getAll('kalip')),
      sort: 'featured',
    };

    const chip = (group, value, label = value) =>
      `<button type="button" class="chip" data-filter="${group}" data-value="${value}" aria-pressed="false">${label}</button>`;

    const html = `
      <section class="container page-head">
        <p class="eyebrow">Koleksiyon</p>
        <h1>Tüm Pantolonlar</h1>
        <p class="muted">Bedeninize, renginize ve tarzınıza uygun modeli kolayca bulun.</p>
      </section>

      <div class="container collection">
        <aside class="filters" id="filters" aria-label="Filtreler">
          <div class="filters__head">
            <h2>Filtrele</h2>
            <button type="button" class="icon-btn" data-close-filters aria-label="Filtreleri kapat">${IBS.icons.close}</button>
          </div>
          <div class="filter-group">
            <h3>Bel Bedeni</h3>
            <div class="chip-row">${config.waistSizes.map((s) => chip('sizes', s)).join('')}</div>
          </div>
          <div class="filter-group">
            <h3>Harf Beden</h3>
            <div class="chip-row">${config.letterSizes.map((s) => chip('sizes', s)).join('')}</div>
          </div>
          <div class="filter-group">
            <h3>Renk</h3>
            <div class="color-filter">
              ${data.getAllColors().map((c) => `
                <button type="button" class="color-opt" data-filter="colors" data-value="${c.name}" aria-pressed="false">
                  <span class="dot" style="--c:${c.hex}"></span>${c.name}
                </button>`).join('')}
            </div>
          </div>
          <div class="filter-group">
            <h3>Kalıp</h3>
            <div class="chip-row">${Object.entries(config.fitLabels).map(([k, v]) => chip('fits', k, v)).join('')}</div>
          </div>
          <div class="filters__actions">
            <button type="button" class="btn btn--ghost btn--block" data-clear-filters>Filtreleri Temizle</button>
            <button type="button" class="btn btn--primary btn--block filters__apply" data-close-filters data-apply-label>Sonuçları Göster</button>
          </div>
        </aside>
        <div class="filters-backdrop" data-close-filters></div>

        <div class="collection__main">
          <div class="toolbar">
            <button type="button" class="btn btn--ghost btn--sm filters-toggle" data-open-filters>${IBS.icons.filter} Filtrele <span data-filter-count></span></button>
            <p class="muted small" data-result-count aria-live="polite"></p>
            <label class="sort">
              <span class="small muted">Sırala</span>
              <select class="select" data-sort>
                ${Object.entries(SORTS).map(([k, s]) => `<option value="${k}">${s.label}</option>`).join('')}
              </select>
            </label>
          </div>
          <div class="active-filters" data-active-filters></div>
          <div class="product-grid product-grid--3" data-grid></div>
        </div>
      </div>`;

    function mount(root) {
      const grid = root.querySelector('[data-grid]');
      const filtersEl = root.querySelector('#filters');

      function filtered() {
        return data.products
          .filter((p) => !state.sizes.size || p.sizes.some((s) => state.sizes.has(s) && !p.outOfStock.includes(s)))
          .filter((p) => !state.colors.size || p.colors.some((c) => state.colors.has(c.name)))
          .filter((p) => !state.fits.size || state.fits.has(p.fit))
          .sort(SORTS[state.sort].fn);
      }

      function update() {
        const list = filtered();
        const preferredColor = (p) => p.colors.find((c) => state.colors.has(c.name))?.name;

        grid.innerHTML = list.length
          ? list.map((p) => components.productCard(p, { colorName: preferredColor(p) })).join('')
          : `<div class="empty-state empty-state--wide">
               <h3>Bu filtrelere uygun ürün bulunamadı</h3>
               <p class="muted">Filtrelerden birkaçını kaldırmayı deneyin.</p>
               <button type="button" class="btn btn--primary" data-clear-filters>Filtreleri Temizle</button>
             </div>`;

        root.querySelector('[data-result-count]').textContent = `${list.length} ürün`;
        root.querySelector('[data-apply-label]').textContent = `${list.length} Sonucu Göster`;

        root.querySelectorAll('[data-filter]').forEach((b) => {
          b.setAttribute('aria-pressed', String(state[b.dataset.filter].has(b.dataset.value)));
        });

        const active = [
          ...[...state.sizes].map((v) => ({ g: 'sizes', v, label: `Beden: ${v}` })),
          ...[...state.colors].map((v) => ({ g: 'colors', v, label: v })),
          ...[...state.fits].map((v) => ({ g: 'fits', v, label: config.fitLabels[v] })),
        ];
        root.querySelector('[data-filter-count]').textContent = active.length ? `(${active.length})` : '';
        root.querySelector('[data-active-filters]').innerHTML = active.length
          ? active.map((a) => `<button type="button" class="tag" data-remove-filter="${a.g}" data-value="${a.v}" aria-label="${a.label} filtresini kaldır">${a.label} <span aria-hidden="true">×</span></button>`).join('') +
            '<button type="button" class="link-btn" data-clear-filters>Tümünü temizle</button>'
          : '';
      }

      const openFilters = () => { filtersEl.classList.add('is-open'); document.body.classList.add('no-scroll'); };
      const closeFilters = () => { filtersEl.classList.remove('is-open'); document.body.classList.remove('no-scroll'); };

      root.addEventListener('click', (e) => {
        const t = e.target.closest('[data-filter], [data-remove-filter], [data-clear-filters], [data-open-filters], [data-close-filters]');
        if (!t) return;
        if (t.dataset.filter) {
          const set = state[t.dataset.filter];
          set.has(t.dataset.value) ? set.delete(t.dataset.value) : set.add(t.dataset.value);
        } else if (t.dataset.removeFilter) {
          state[t.dataset.removeFilter].delete(t.dataset.value);
        } else if (t.hasAttribute('data-clear-filters')) {
          state.sizes.clear(); state.colors.clear(); state.fits.clear();
        } else if (t.hasAttribute('data-open-filters')) {
          return openFilters();
        } else if (t.hasAttribute('data-close-filters')) {
          return closeFilters();
        }
        update();
      });

      const sortEl = root.querySelector('[data-sort]');
      sortEl.addEventListener('change', () => { state.sort = sortEl.value; update(); });

      update();
      return () => document.body.classList.remove('no-scroll'); // sayfadan çıkarken temizlik
    }

    return { html, mount };
  };
})(window.IBS);
