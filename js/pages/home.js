/** Ana Sayfa */
(function (IBS) {
  IBS.pages.home = function () {
    IBS.utils.setTitle();
    const { productCard, productMediaHTML } = IBS.components;
    const { getProductById, getFeatured } = IBS.data;
    const { config, utils, icons } = IBS;
    const live = config.collectionLive;
    const waInfo = utils.whatsappUrl('Merhaba, İBS Tekstil ürünleri hakkında bilgi almak istiyorum.');

    const usps = [
      { icon: icons.ruler, title: 'Usta Kalıp', text: '25 yıllık kalıp tecrübesi' },
      { icon: icons.shield, title: 'Kaliteli Kumaş', text: 'Seçilmiş, dayanıklı kumaşlar' },
      { icon: icons.whatsapp, title: 'WhatsApp ile Sipariş', text: config.whatsapp.display },
      { icon: icons.store, title: 'Adarman Mağazası', text: 'Merter / İstanbul' },
    ];

    const steps = [
      { n: '01', t: 'Kalıp', d: 'Her model, ustalarımızın 25 yıllık deneyimiyle hazırlanan kalıplarla başlar ve farklı vücut tiplerinde prova edilir.' },
      { n: '02', t: 'Kumaş Seçimi', d: 'Dayanıklılık, döküm ve konfor testlerinden geçen kumaşlarla çalışırız.' },
      { n: '03', t: 'Kesim & Dikim', d: 'Kesimden dikime tüm üretim, kendi tesisimizde usta ekibimiz tarafından yapılır.' },
      { n: '04', t: 'Kalite Kontrol', d: 'Her pantolon ölçü, dikiş ve ütü kontrolünden geçtikten sonra paketlenir.' },
    ];

    // Hero sağ alan: koleksiyon yayındaysa ürün görselleri, değilse marka kutuları
    const heroVisual = live
      ? [
          { p: getProductById('p01'), color: 0, cls: 'hero__tile--tall', tint: '#ece7df' },
          { p: getProductById('p03'), color: 0, cls: '', tint: '#e5e7ea' },
          { p: getProductById('p06'), color: 1, cls: '', tint: '#e9e3da' },
        ].filter((t) => t.p).map(({ p, color, cls, tint }) => `
          <a class="hero__tile ${cls}" style="--tint:${tint}" href="#/urun/${p.slug}?renk=${encodeURIComponent(p.colors[color].name)}">
            ${productMediaHTML(p, p.colors[color], { label: p.name })}
            <span class="hero__tile-label">${p.name}</span>
          </a>`).join('')
      : `
          <div class="hero__tile hero__tile--tall brand-tile brand-tile--dark">
            <span class="brand-tile__eyebrow">Tecrübe</span>
            <strong class="brand-tile__big">25</strong>
            <span class="brand-tile__text">yıllık tekstil ve<br />pantolon üretim tecrübesi</span>
            <span class="brand-tile__foot">İBS TEKSTİL</span>
          </div>
          <a class="hero__tile brand-tile" href="#/hakkimizda" style="--tint:#ece7df">
            <span class="brand-tile__icon">${icons.ruler}</span>
            <strong>Usta kalıp</strong>
            <span class="brand-tile__text">Kalıp ustalığı ve kumaş bilgisiyle zamansız çizgiler.</span>
          </a>
          <a class="hero__tile brand-tile" href="#/magaza" style="--tint:#e5e7ea">
            <span class="brand-tile__icon">${icons.store}</span>
            <strong>Adarman Mağazası</strong>
            <span class="brand-tile__text">Merter / İstanbul<br />Hafta içi 08:00 – 19:00</span>
          </a>`;

    const productsSection = live
      ? `
      <section class="section">
        <div class="container">
          <div class="section__head">
            <div><p class="eyebrow">Öne Çıkanlar</p><h2>Sezonun favorileri</h2></div>
            <a class="link-arrow" href="#/koleksiyon">Tümünü gör</a>
          </div>
          <div class="product-grid">${getFeatured(4).map((p) => productCard(p)).join('')}</div>
        </div>
      </section>`
      : `
      <section class="section">
        <div class="container">
          <a class="soon-banner" href="#/koleksiyon">
            <div>
              <p class="eyebrow"><span class="pulse-dot" aria-hidden="true"></span>Yeni Sezon</p>
              <h2>Yeni Sezon Koleksiyonumuz Çok Yakında Yayında</h2>
              <p>Yeni modellerimizin çekimleri sürüyor. Bilgi almak için WhatsApp hattımızdan bize yazabilirsiniz.</p>
            </div>
            <span class="btn btn--light btn--lg">Koleksiyon Sayfası ${icons.arrowRight}</span>
          </a>
        </div>
      </section>`;

    return {
      html: `
      <section class="hero">
        <div class="container hero__inner">
          <div class="hero__text">
            <p class="eyebrow">Pantolon üretiminde uzman · Merter / İstanbul</p>
            <h1>Usta kalıp, gerçek kalite: 25 yıllık İBS Tekstil farkıyla tanışın.</h1>
            <p class="lead">Türkiye'de, kendi tesisimizde üretilen, kalıbı özenle çalışılmış pantolonlar. Tek ürün, tek odak: mükemmel oturuş.</p>
            <div class="hero__actions">
              <a class="btn btn--primary btn--lg" href="#/magaza">${config.store.cta} ${icons.arrowRight}</a>
              <a class="btn btn--whatsapp btn--lg" href="${waInfo}" target="_blank" rel="noopener">${icons.whatsapp} WhatsApp ile Bilgi Al</a>
            </div>
            <dl class="hero__stats">
              <div><dt>25</dt><dd>Yıllık tecrübe</dd></div>
              <div><dt>%100</dt><dd>Yerli üretim</dd></div>
              <div><dt>Merter</dt><dd>Adarman Mağazası</dd></div>
            </dl>
          </div>
          <div class="hero__visual${live ? '' : ' hero__visual--brand'}">${heroVisual}</div>
        </div>
      </section>

      <section class="usp" aria-label="Neden İBS Tekstil">
        <div class="container usp__grid">
          ${usps.map((u) => `
            <div class="usp__item">
              <span class="usp__icon">${u.icon}</span>
              <div><strong>${u.title}</strong><span class="muted small">${u.text}</span></div>
            </div>`).join('')}
        </div>
      </section>

      ${productsSection}

      <section class="section section--alt">
        <div class="container">
          <div class="section__head">
            <div><p class="eyebrow">Üretim Sürecimiz</p><h2>Bir pantolonun yolculuğu</h2></div>
            <a class="link-arrow" href="#/hakkimizda">Hakkımızda</a>
          </div>
          <div class="values-grid">
            ${steps.map((s) => `<div class="value"><span class="value__n">${s.n}</span><h3>${s.t}</h3><p class="muted">${s.d}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container story">
          <div>
            <p class="eyebrow">İBS Tekstil</p>
            <h2>Az ama doğru.</h2>
          </div>
          <div class="story__text">
            <p class="lead">Yüzlerce ürün yerine tek bir ürüne odaklanıyoruz: pantolon. 25 yıllık kalıp ustalığımız ve kumaş bilgimizle güven veren, dayanıklı ve zamansız modeller üretiyoruz.</p>
            <a class="btn btn--ghost" href="#/hakkimizda">Daha fazla bilgi</a>
          </div>
        </div>
      </section>

      <section class="section section--alt" aria-label="Üretim tesisi ve satış noktası">
        <div class="container">${IBS.components.factoryHTML({ compact: true })}</div>
      </section>

      <section class="section">
        <div class="container visit">
          <div class="visit__text">
            <p class="eyebrow">Satış Noktası</p>
            <h2>Adarman Mağazası'nda görüşelim</h2>
            <p class="lead">${utils.storeAddressHTML()}</p>
            <ul class="visit__hours">
              ${config.store.hours.map(([d, h]) => `<li><span>${d}</span><strong>${h}</strong></li>`).join('')}
            </ul>
          </div>
          <div class="visit__actions">
            <a class="btn btn--primary btn--lg" href="${utils.storeMaps().link}" target="_blank" rel="noopener">${icons.pin} Yol Tarifi Al</a>
            <a class="btn btn--whatsapp btn--lg" href="${waInfo}" target="_blank" rel="noopener">${icons.whatsapp} ${config.whatsapp.display}</a>
            <a class="btn btn--ghost btn--lg" href="#/magaza">Mağaza Bilgileri</a>
          </div>
        </div>
      </section>`,
    };
  };
})(window.IBS);
