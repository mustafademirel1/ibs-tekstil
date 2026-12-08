/**
 * Fabrika tanıtım bölümü + satış uyarısı + Adarman mağazası yönlendirmesi.
 * Ana sayfada (compact) ve Hakkımızda sayfasında kullanılır.
 * Görsel ve metinler js/config.js → factory alanından gelir.
 */
(function (IBS) {
  /** Satış uyarısı + Adarman bilgisi (fabrika bölümü ve mağaza sayfası ortak kullanır) */
  IBS.components.salesNoticeHTML = function ({ showButton = true } = {}) {
    const { factory, store } = IBS.config;
    return `
      <div class="notice notice--warning" role="note">
        <span class="notice__icon">${IBS.icons.alert}</span>
        <div>
          <strong class="notice__title">Önemli Bilgilendirme</strong>
          <p>${factory.notice}</p>
        </div>
      </div>
      <div class="notice notice--store" role="note">
        <span class="notice__icon">${IBS.icons.store}</span>
        <div>
          <p class="notice__strong">${factory.storeNotice.replace('ADARMAN', '<mark>ADARMAN</mark>')}</p>
          ${showButton ? `<a class="btn btn--primary" href="#/magaza">${store.cta} ${IBS.icons.arrowRight}</a>` : ''}
        </div>
      </div>
      <div class="notice notice--whatsapp" role="note">
        <span class="notice__icon">${IBS.icons.whatsapp}</span>
        <div>
          <p class="notice__strong">${factory.orderNotice}</p>
          <p>Model, renk ve beden bilgisiyle <strong>${IBS.config.whatsapp.display}</strong> numarasına yazabilirsiniz.</p>
          <a class="btn btn--whatsapp" href="${IBS.utils.whatsappUrl('Merhaba, İBS Tekstil ürünleri hakkında bilgi ve sipariş için yazıyorum.')}" target="_blank" rel="noopener">${IBS.icons.whatsapp} WhatsApp ile Sipariş Ver</a>
        </div>
      </div>`;
  };

  IBS.components.factoryHTML = function ({ compact = false } = {}) {
    const { factory } = IBS.config;
    return `
      <div class="factory${compact ? ' factory--compact' : ''}">
        <figure class="factory__figure">
          <div class="factory__img">
            <img src="${factory.image}" alt="${factory.imageAlt}" loading="lazy"
              onerror="this.parentElement.classList.add('is-missing'); this.remove();" />
            <div class="factory__fallback" aria-hidden="true">
              ${IBS.icons.factory}
              <span>Görsel bekleniyor: ${factory.image}</span>
            </div>
          </div>
          <figcaption class="factory__caption">
            <span class="factory__caption-icon">${IBS.icons.factory}</span>
            <span><strong>${factory.title}</strong><small>25 yıllık üretim tecrübesi · Tesiste perakende satış yapılmaz</small></span>
          </figcaption>
        </figure>
        <div class="factory__info">
          <p class="eyebrow">Üretim</p>
          <h2>Kendi tesisimizde üretiyoruz</h2>
          <p class="muted">Tüm modellerimiz kesimden dikime, ütüden paketlemeye kadar İBS Tekstil üretim tesisinde hazırlanır.</p>
          ${IBS.components.salesNoticeHTML()}
        </div>
      </div>`;
  };
})(window.IBS);
