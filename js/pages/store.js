/** Satış Noktası: Adarman Mağazası (bilgiler js/config.js → store alanından gelir) */
(function (IBS) {
  IBS.pages.store = function () {
    IBS.utils.setTitle('Adarman Mağazası');
    const { store } = IBS.config;
    const { ph } = IBS.utils;
    const phoneDigits = store.phone.replace(/\D/g, '');
    const isPlaceholder = (v) => /^\[.*\]$/.test(v);
    const maps = IBS.utils.storeMaps();

    return {
      html: `
      <section class="container page-head">
        <p class="eyebrow">Satış Noktası</p>
        <h1>${store.name} Mağazası</h1>
        <p class="lead">İBS Tekstil ürünlerini yerinde yakından inceleyebileceğiniz ve satın alabileceğiniz satış noktamız. Uzaktan sipariş için WhatsApp hattımızı da kullanabilirsiniz.</p>
      </section>

      <section class="container store-notices">
        ${IBS.components.salesNoticeHTML({ showButton: false })}
      </section>

      <section class="container store-grid">
        <div class="form-card store-card">
          <h2>Mağaza Bilgileri</h2>
          <dl class="store-info">
            <div class="store-info__row">
              <dt>${IBS.icons.pin}<span>Adres</span></dt>
              <dd>
                <strong class="store-address__name">${store.name}</strong><br />
                ${IBS.utils.storeAddressHTML()}
                ${store.floor ? `<span class="store-floor">${IBS.icons.store} Mağazamız binanın <strong>${store.floor.replace('Kat:', '').trim()}. katındadır</strong>.</span>` : ''}
              </dd>
            </div>
            <div class="store-info__row">
              <dt>${IBS.icons.phone}<span>Telefon</span></dt>
              <dd>${IBS.utils.phoneLinkHTML(store.phone, 'text-link')}</dd>
            </div>
            <div class="store-info__row">
              <dt>${IBS.icons.mail}<span>E-posta</span></dt>
              <dd>${IBS.utils.emailLinkHTML(store.email, 'text-link')}</dd>
            </div>
            <div class="store-info__row">
              <dt>${IBS.icons.clock}<span>Çalışma Saatleri</span></dt>
              <dd>
                <table class="hours">
                  ${store.hours.map(([day, time]) => `<tr><th scope="row">${day}</th><td>${ph(time)}</td></tr>`).join('')}
                </table>
              </dd>
            </div>
          </dl>
          <div class="store-actions">
            <a class="btn btn--whatsapp" href="${IBS.utils.whatsappUrl('Merhaba, Adarman mağazası ve İBS Tekstil ürünleri hakkında bilgi almak istiyorum.')}" target="_blank" rel="noopener">${IBS.icons.whatsapp} WhatsApp ile Sipariş / Bilgi</a>
            <a class="btn btn--primary" href="${maps.link}" target="_blank" rel="noopener">${IBS.icons.pin} Haritada Aç / Yol Tarifi</a>
            <button class="btn btn--ghost" type="button" data-copy-address>Adresi Kopyala</button>
            ${isPlaceholder(store.phone)
              ? `<button class="btn btn--ghost" type="button" disabled title="Telefon numarası eklenecek">${IBS.icons.phone} Mağazayı Ara</button>`
              : `<a class="btn btn--ghost" href="tel:+90${phoneDigits.replace(/^0/, '')}">${IBS.icons.phone} Mağazayı Ara</a>`}
            <a class="btn btn--ghost" href="mailto:${store.email}">${IBS.icons.mail} E-posta Gönder</a>
          </div>
        </div>

        <div class="map-card">
          <div class="map-placeholder" aria-hidden="true">
            <div class="map-placeholder__grid"></div>
            <div class="map-placeholder__pin">${IBS.icons.store}</div>
          </div>
          <iframe class="map-card__frame" src="${maps.embed}" title="${store.name} Mağazası konumu — harita"
            loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          <div class="map-card__label">
            <strong>${store.name} Mağazası</strong>
            <span>${IBS.utils.storeAddressHTML({ withCity: false })}</span>
          </div>
        </div>
      </section>

      <section class="section section--alt">
        <div class="container">
          <div class="section__head"><h2>Mağazada sizi neler bekliyor?</h2></div>
          <div class="values-grid">
            <div class="value"><span class="value__n">01</span><h3>Tüm koleksiyon</h3><p class="muted">Sitemizde gördüğünüz tüm modelleri ve renkleri yerinde inceleyin.</p></div>
            <div class="value"><span class="value__n">02</span><h3>WhatsApp ile sipariş</h3><p class="muted">Mağazaya gelemiyorsanız beğendiğiniz modeli WhatsApp hattımızdan kolayca sipariş edebilirsiniz.</p></div>
            <div class="value"><span class="value__n">03</span><h3>Merter'in merkezinde</h3><p class="muted">M. Nesih Mah. Kasım Sok.'taki mağazamıza kolayca ulaşabilirsiniz.</p></div>
            <div class="value"><span class="value__n">04</span><h3>Üreticiden doğrudan</h3><p class="muted">Ürünlerimiz kendi fabrikamızda üretilir ve aracısız olarak mağazamıza gelir.</p></div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container cta">
          <h2>${IBS.config.collectionLive ? 'Mağazaya gelmeden önce modellere göz atın' : 'Gelmeden önce bilgi almak ister misiniz?'}</h2>
          ${IBS.config.collectionLive
            ? '<a class="btn btn--ghost btn--lg" href="#/koleksiyon">Koleksiyonu Görüntüle</a>'
            : `<a class="btn btn--whatsapp btn--lg" href="${IBS.utils.whatsappUrl('Merhaba, Adarman mağazası ve ürünleriniz hakkında bilgi almak istiyorum.')}" target="_blank" rel="noopener">${IBS.icons.whatsapp} WhatsApp ile Bilgi Al</a>`}
        </div>
      </section>`,

      mount(root) {
        root.querySelector('[data-copy-address]').addEventListener('click', async () => {
          const text = [`${store.name} Mağazası`, `${store.address}${store.floor ? `, ${store.floor}` : ''}`,
            isPlaceholder(store.city) ? '' : store.city].filter(Boolean).join('\n');
          try {
            await navigator.clipboard.writeText(text);
            IBS.utils.toast('Adres panoya kopyalandı.');
          } catch {
            IBS.utils.toast(text.replace(/\n/g, ', '));
          }
        });
      },
    };
  };
})(window.IBS);
