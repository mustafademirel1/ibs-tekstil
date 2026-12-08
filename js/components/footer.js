/** Alt bilgi */
(function (IBS) {
  IBS.components.renderFooter = function (el) {
    el.className = 'site-footer';
    el.innerHTML = `
      <div class="container footer-grid">
        <div class="footer-brand">
          <a href="#/" class="logo logo--light">İBS<span>TEKSTİL</span></a>
          <p>Tek odak: mükemmel oturan pantolon. Türkiye'de, kendi tesisimizde üretildi.</p>
          <p class="footer-notice">${IBS.icons.alert}<span>İBS Tekstil, 25 yıllık tecrübeye sahip bir üretim/fabrika kuruluşudur. <strong>Bu siteden WhatsApp yoluyla sipariş alınır.</strong> Mağaza alışverişleri ve incelemeler <strong>Adarman</strong> mağazamızdadır.</span></p>
          <form class="newsletter" data-newsletter>
            <label for="nl-email" class="small">Yeni koleksiyonlardan ilk siz haberdar olun</label>
            <div class="newsletter__row">
              <input id="nl-email" class="input input--dark" type="email" placeholder="E-posta adresiniz" required />
              <button class="btn btn--light" type="submit">Abone Ol</button>
            </div>
          </form>
        </div>
        <div>
          <h4>Koleksiyon</h4>
          <ul>
            ${IBS.config.collectionLive
              ? `<li><a href="#/koleksiyon">Tüm Pantolonlar</a></li>
            <li><a href="#/koleksiyon?kalip=slim">Slim Fit</a></li>
            <li><a href="#/koleksiyon?kalip=regular">Regular Fit</a></li>
            <li><a href="#/koleksiyon?kalip=wide">Geniş Paça</a></li>`
              : `<li><a href="#/koleksiyon">Yeni Sezon <span class="soon-badge">Çok yakında</span></a></li>
            <li><a href="${IBS.utils.whatsappUrl('Merhaba, yeni sezon koleksiyonunuz hakkında bilgi almak istiyorum.')}" target="_blank" rel="noopener">WhatsApp ile Bilgi Al</a></li>
            <li><a href="#/magaza">Mağazada İnceleyin</a></li>`}
          </ul>
        </div>
        <div>
          <h4>Kurumsal</h4>
          <ul>
            <li><a href="#/hakkimizda">Hakkımızda</a></li>
            <li><a href="#/iletisim">İletişim</a></li>
            <li><a href="#/iletisim">İade ve Değişim</a></li>
            <li><a href="#/iletisim">Kargo Bilgileri</a></li>
          </ul>
        </div>
        <div>
          <h4>Satış Noktası</h4>
          <ul>
            <li><a href="#/magaza"><strong>${IBS.config.store.name} Mağazası</strong></a></li>
            <li>${IBS.utils.storeAddressHTML()}</li>
            <li><a href="${IBS.utils.storeMaps().link}" target="_blank" rel="noopener">Haritada göster ↗</a></li>
            <li>${IBS.icons.whatsapp} <a href="${IBS.utils.whatsappUrl()}" target="_blank" rel="noopener">WhatsApp ile sipariş</a></li>
            <li>${IBS.icons.phone} ${IBS.utils.phoneLinkHTML()}</li>
            <li>${IBS.icons.mail} ${IBS.utils.emailLinkHTML()}</li>
            <li><a class="link-arrow" href="#/magaza">Mağaza Bilgileri</a></li>
          </ul>
        </div>
      </div>
      <div class="container footer-bottom">
        <span>© ${new Date().getFullYear()} İBS Tekstil. Tüm hakları saklıdır.</span>
        <a class="footer-pay" href="${IBS.utils.whatsappUrl()}" target="_blank" rel="noopener">WhatsApp sipariş hattı: ${IBS.config.whatsapp.display}</a>
      </div>`;

    el.querySelector('[data-newsletter]').addEventListener('submit', (e) => {
      e.preventDefault();
      e.target.reset();
      IBS.utils.toast('Teşekkürler! Bültenimize abone oldunuz.');
    });
  };
})(window.IBS);
