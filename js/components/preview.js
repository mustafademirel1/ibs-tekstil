/** Yeni sezondan ilk bakış: koleksiyon açılmadan önce gösterilen fotoğraflı model tanıtımı */
(function (IBS) {
  IBS.components.previewHTML = function () {
    const { config, utils, icons } = IBS;
    const pv = config.preview;
    if (!pv || !pv.photos || !pv.photos.length) return '';
    const wa = utils.whatsappUrl(`Merhaba, sitenizde gördüğüm "${pv.title}" modeli hakkında bilgi almak istiyorum.`);
    const [main, ...rest] = pv.photos;
    const img = (p, cls) => `<figure class="${cls}"><img src="${p.src}" alt="${utils.escapeHtml(p.alt)}" loading="lazy" /></figure>`;
    return `
      <section class="section preview" aria-label="Yeni sezondan ilk bakış">
        <div class="container">
          <div class="section__head">
            <div><p class="eyebrow"><span class="pulse-dot" aria-hidden="true"></span>Yeni Sezon</p><h2>Yeni sezondan ilk bakış</h2></div>
          </div>
          <div class="preview__grid">
            ${img(main, 'preview__main')}
            <div class="preview__side">${rest.map((p) => img(p, 'preview__thumb')).join('')}</div>
            <div class="preview__info">
              <h3>${utils.escapeHtml(pv.title)}</h3>
              <p class="muted">${utils.escapeHtml(pv.text)}</p>
              <p class="small muted">Fiyat ve stok bilgisi için WhatsApp hattımızdan bize yazın veya Adarman mağazamızda yerinde inceleyin.</p>
              <div class="preview__actions">
                <a class="btn btn--whatsapp btn--lg" href="${wa}" target="_blank" rel="noopener">${icons.whatsapp} WhatsApp ile Bilgi Al</a>
                <a class="btn btn--ghost btn--lg" href="#/magaza">${config.store.cta}</a>
              </div>
            </div>
          </div>
        </div>
      </section>`;
  };
})(window.IBS);
