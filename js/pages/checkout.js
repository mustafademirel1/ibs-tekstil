/**
 * Sipariş (WhatsApp): Müşteri bilgileri + sepet özeti → hazır mesajla WhatsApp açılır.
 * Kartla ödeme alınmaz; sipariş WhatsApp üzerinden teyit edilir.
 */
(function (IBS) {
  const ADDRESS_KEY = 'ibs_checkout_address';

  /** Sepetteki ürünler + müşteri bilgilerinden WhatsApp mesajı üretir */
  function buildOrderMessage(info) {
    const { utils, cart, data } = IBS;
    const t = cart.getTotals();
    const lines = cart.getItems().map((l, i) => {
      const p = data.getProductById(l.productId);
      return `${i + 1}) ${p.name} (Kod: ${p.id.toUpperCase()})\n   Renk: ${l.color} · Beden: ${l.size} · Adet: ${l.qty} · ${utils.formatPrice(p.price * l.qty)}`;
    });
    return [
      'Merhaba, İBS Tekstil sitesinden sipariş vermek istiyorum:',
      '',
      ...lines,
      '',
      `Ara toplam: ${utils.formatPrice(t.subtotal)}`,
      `Kargo: ${t.shipping === 0 ? 'Ücretsiz' : utils.formatPrice(t.shipping)}`,
      `Toplam: ${utils.formatPrice(t.total)}`,
      '',
      `Ad Soyad: ${info.firstName} ${info.lastName}`,
      `Telefon: ${info.phone}`,
      info.email ? `E-posta: ${info.email}` : null,
      info.delivery === 'magaza'
        ? 'Teslimat: Adarman mağazasından teslim alacağım'
        : `Teslimat adresi: ${info.address}, ${info.district} / ${info.city}${info.zip ? ` ${info.zip}` : ''}`,
      info.note ? `Not: ${info.note}` : null,
    ].filter((l) => l !== null).join('\n');
  }

  IBS.pages.checkout = function () {
    const { utils, components, cart, config } = IBS;
    utils.setTitle('WhatsApp ile Sipariş');
    if (!config.collectionLive) return IBS.pages.collection({ query: new URLSearchParams() });

    if (!cart.getItems().length) {
      return {
        html: `
        <section class="container empty-page">
          <div class="empty-state">
            <div class="empty-state__icon">${IBS.icons.bag}</div>
            <h1>Sepetiniz boş</h1>
            <p class="muted">Sipariş vermek için sepetinize ürün ekleyin ya da ürün sayfasından doğrudan WhatsApp ile sipariş verin.</p>
            <a class="btn btn--primary" href="#/koleksiyon">Koleksiyona Git</a>
          </div>
        </section>`,
      };
    }

    let saved = {};
    try { saved = JSON.parse(sessionStorage.getItem(ADDRESS_KEY)) || {}; } catch { /* yok say */ }
    const v = (name) => utils.escapeHtml(saved[name] || '');
    const cities = ['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Konya', 'Adana', 'Gaziantep', 'Kocaeli', 'Eskişehir', 'Kayseri', 'Samsun', 'Trabzon', 'Diğer'];

    const field = (id, label, attrs = '', cls = '') => `
      <div class="field ${cls}">
        <label for="${id}">${label}</label>
        <input class="input" id="${id}" name="${id}" value="${v(id)}" ${attrs} />
      </div>`;

    const html = `
      <section class="container checkout">
        <div class="checkout__main">
          <a href="#/koleksiyon" class="back-link">${IBS.icons.chevronLeft} Alışverişe dön</a>
          <h1 class="checkout__title">WhatsApp ile Sipariş</h1>

          <div class="notice notice--whatsapp" role="note">
            <span class="notice__icon">${IBS.icons.whatsapp}</span>
            <div>
              <p class="notice__strong">${config.factory.orderNotice}</p>
              <p>Bilgilerinizi doldurun; sepetinizdeki ürünlerle birlikte hazır bir mesaj <strong>${config.whatsapp.display}</strong> numaralı WhatsApp hattımızda açılır. Mesajı gönderdiğinizde siparişiniz bize ulaşır, ödeme ve kargo detayları WhatsApp üzerinden teyit edilir.</p>
            </div>
          </div>

          <form class="form-card" id="order-form">
            <fieldset>
              <legend>İletişim Bilgileri</legend>
              <div class="form-grid form-grid--2">
                ${field('firstName', 'Ad', 'required autocomplete="given-name"')}
                ${field('lastName', 'Soyad', 'required autocomplete="family-name"')}
                ${field('phone', 'Telefon', 'type="tel" required autocomplete="tel" inputmode="tel" placeholder="05xx xxx xx xx" pattern="[0-9 ()+\\-]{10,17}" title="Geçerli bir telefon numarası girin"')}
                ${field('email', 'E-posta (isteğe bağlı)', 'type="email" autocomplete="email" placeholder="ornek@mail.com"')}
              </div>
            </fieldset>

            <fieldset>
              <legend>Teslimat</legend>
              <div class="delivery-options" role="radiogroup">
                <label class="delivery-option">
                  <input type="radio" name="delivery" value="kargo" ${saved.delivery !== 'magaza' ? 'checked' : ''} />
                  <span>${IBS.icons.truck}<strong>Kargo ile gönderim</strong><small>1–3 iş günü içinde kargoda</small></span>
                </label>
                <label class="delivery-option">
                  <input type="radio" name="delivery" value="magaza" ${saved.delivery === 'magaza' ? 'checked' : ''} />
                  <span>${IBS.icons.store}<strong>Adarman mağazasından teslim al</strong><small>Merter / İstanbul</small></span>
                </label>
              </div>
              <div class="form-grid form-grid--2" data-address-fields>
                <div class="field">
                  <label for="city">İl</label>
                  <select class="input select" id="city" name="city" required>
                    <option value="">Seçiniz</option>
                    ${cities.map((c) => `<option ${saved.city === c ? 'selected' : ''}>${c}</option>`).join('')}
                  </select>
                </div>
                ${field('district', 'İlçe', 'required')}
                <div class="field span-2">
                  <label for="address">Açık Adres</label>
                  <textarea class="input" id="address" name="address" rows="3" required minlength="10" autocomplete="street-address" placeholder="Mahalle, cadde/sokak, bina ve daire no">${v('address')}</textarea>
                </div>
                ${field('zip', 'Posta Kodu (isteğe bağlı)', 'inputmode="numeric" pattern="[0-9]{5}" title="5 haneli posta kodu" placeholder="34000"')}
              </div>
              <div class="store-pickup" data-pickup-info hidden>
                <strong>${config.store.name} Mağazası</strong>
                <span>${utils.storeAddressHTML()}</span>
              </div>
            </fieldset>

            <div class="field">
              <label for="note">Sipariş Notu (isteğe bağlı)</label>
              <textarea class="input" id="note" name="note" rows="2" placeholder="Örn. teslimat saati, ek notunuz">${v('note')}</textarea>
            </div>

            <button type="submit" class="btn btn--whatsapp btn--lg btn--block form-submit">${IBS.icons.whatsapp} Siparişi WhatsApp ile Gönder</button>
            <p class="secure-note">${IBS.icons.lock} Bilgileriniz yalnızca WhatsApp mesajınıza eklenir; sitede saklanmaz veya başka bir yere gönderilmez.</p>
          </form>
        </div>

        <aside class="checkout__summary" aria-label="Sipariş özeti">
          <div class="form-card">
            <h2>Sipariş Özeti</h2>
            <ul class="cart-lines cart-lines--compact" data-summary-lines></ul>
            <div data-summary-totals></div>
          </div>
        </aside>
      </section>`;

    function mount(root) {
      const form = root.querySelector('#order-form');
      const addressFields = root.querySelector('[data-address-fields]');
      const pickupInfo = root.querySelector('[data-pickup-info]');

      function syncDelivery() {
        const pickup = form.elements.delivery.value === 'magaza';
        addressFields.hidden = pickup;
        pickupInfo.hidden = !pickup;
        // Mağazadan teslimde adres alanları zorunlu olmasın
        addressFields.querySelectorAll('input, select, textarea').forEach((el) => { el.disabled = pickup; });
      }
      form.addEventListener('change', (e) => { if (e.target.name === 'delivery') syncDelivery(); });
      syncDelivery();

      function renderSummary() {
        const items = cart.getItems();
        if (!items.length) return IBS.router.rerender();
        root.querySelector('[data-summary-lines]').innerHTML = items.map((l) => components.cartLineHTML(l, { editable: false })).join('');
        root.querySelector('[data-summary-totals]').innerHTML = components.totalsHTML(cart.getTotals());
      }

      form.addEventListener('submit', (e) => {
        e.preventDefault(); // tarayıcı zorunlu alanları zaten kontrol etti
        const info = Object.fromEntries(new FormData(form).entries());
        try { sessionStorage.setItem(ADDRESS_KEY, JSON.stringify(info)); } catch { /* yok say */ }

        const message = buildOrderMessage(info);
        const t = cart.getTotals();
        const order = {
          name: `${info.firstName} ${info.lastName}`,
          total: t.total,
          count: t.count,
          message,
          delivery: info.delivery,
        };
        try { sessionStorage.setItem('ibs_last_order', JSON.stringify(order)); } catch { /* yok say */ }

        window.open(utils.whatsappUrl(message), '_blank', 'noopener');
        location.hash = '#/siparis-tamam';
      });

      renderSummary();
      return cart.subscribe(renderSummary);
    }

    return { html, mount };
  };
})(window.IBS);
