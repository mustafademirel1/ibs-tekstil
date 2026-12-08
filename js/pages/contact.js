/** İletişim */
(function (IBS) {
  IBS.pages.contact = function () {
    IBS.utils.setTitle('İletişim');
    const faqs = [
      { q: 'Siparişim ne zaman kargoya verilir?', a: 'Siparişler 1–3 iş günü içinde kargoya teslim edilir. Kargo takip numarası e-posta ve SMS ile iletilir.' },
      { q: 'İade ve değişim nasıl yapılır?', a: 'Teslimattan itibaren 14 gün içinde, etiketi sökülmemiş ürünleri ücretsiz olarak iade edebilir veya beden değişimi yapabilirsiniz.' },
      { q: 'Nasıl sipariş verebilirim?', a: 'Bu siteden WhatsApp yoluyla sipariş alınır. ' + IBS.config.whatsapp.display + ' numaralı WhatsApp hattımıza model, renk, beden ve adet bilgisiyle yazmanız yeterli. Ödeme ve kargo detayları WhatsApp üzerinden teyit edilir.' },
      { q: 'Ürünleri yerinde inceleyebilir miyim?', a: 'Evet. Tüm modellerimizi Merter, İstanbul\'daki Adarman mağazamızda inceleyip deneyebilirsiniz. Fabrikamızda perakende satış yapılmamaktadır.' },
      { q: 'Bedenimi nasıl seçmeliyim?', a: 'Bel bedenlerimiz 28–38, harf bedenlerimiz S–XL arasındadır. Beden tablosunu WhatsApp hattımızdan isteyebilir ya da Adarman mağazamızda deneyerek seçebilirsiniz. İki beden arasında kaldıysanız bir büyük bedeni öneririz.' },
    ];

    return {
      html: `
      <section class="container page-head">
        <p class="eyebrow">İletişim</p>
        <h1>Size nasıl yardımcı olabiliriz?</h1>
        <p class="muted">Sipariş ve sorularınız için en hızlı yol WhatsApp hattımız. Formu doldurduğunuzda mesajınız WhatsApp'ta hazır olarak açılır.</p>
      </section>

      <section class="container contact-grid">
        <form class="form-card" data-contact-form>
          <div class="form-grid form-grid--2">
            <div class="field"><label for="c-name">Ad Soyad</label><input class="input" id="c-name" required autocomplete="name" /></div>
            <div class="field"><label for="c-email">E-posta</label><input class="input" id="c-email" type="email" required autocomplete="email" /></div>
            <div class="field span-2">
              <label for="c-topic">Konu</label>
              <select class="input select" id="c-topic">
                <option>Yeni sipariş</option><option>Sipariş durumu</option><option>İade / Değişim</option><option>Beden danışmanlığı</option><option>Diğer</option>
              </select>
            </div>
            <div class="field span-2"><label for="c-msg">Mesajınız</label><textarea class="input" id="c-msg" rows="5" required minlength="10"></textarea></div>
          </div>
          <button class="btn btn--whatsapp btn--lg form-submit" type="submit">${IBS.icons.whatsapp} WhatsApp ile Gönder</button>
        </form>

        <div class="contact-info">
          <div class="contact-item contact-item--whatsapp">${IBS.icons.whatsapp}<div><strong>WhatsApp Sipariş Hattı</strong><span>${IBS.config.factory.orderNotice}</span><a class="btn btn--whatsapp btn--sm" href="${IBS.utils.whatsappUrl()}" target="_blank" rel="noopener">${IBS.icons.whatsapp} ${IBS.config.whatsapp.display}</a></div></div>
          <div class="contact-item">${IBS.icons.phone}<div><strong>Telefon</strong><span>${IBS.utils.phoneLinkHTML(undefined, 'text-link')}</span></div></div>
          <div class="contact-item">${IBS.icons.mail}<div><strong>E-posta</strong><span>${IBS.utils.emailLinkHTML(undefined, 'text-link')}</span></div></div>
          <div class="contact-item">${IBS.icons.pin}<div><strong>İBS Tekstil Fabrikası</strong><span class="muted">Örnek Mah. Tekstil Cad. No: 1, İstanbul</span><span class="muted small">25 yıllık üretim tecrübesi · Tesiste perakende satış yapılmaz.</span></div></div>
          <div class="contact-item contact-item--store">${IBS.icons.store}<div><strong>Satış Noktası: ${IBS.config.store.name} Mağazası</strong><span>${IBS.utils.storeAddressHTML()}</span><span class="contact-links"><a class="link-arrow" href="#/magaza">Mağaza bilgileri</a><a class="link-arrow" href="${IBS.utils.storeMaps().link}" target="_blank" rel="noopener">Haritada aç ↗</a></span></div></div>

          <h2 class="faq-title">Sık Sorulan Sorular</h2>
          <div class="accordion">
            ${faqs.map((f) => `<details><summary>${f.q}</summary><div class="accordion__content"><p>${f.a}</p></div></details>`).join('')}
          </div>
        </div>
      </section>`,

      mount(root) {
        root.querySelector('[data-contact-form]').addEventListener('submit', (e) => {
          e.preventDefault();
          const $ = (id) => root.querySelector(id).value.trim();
          const message = [
            'Merhaba, İBS Tekstil sitesinden yazıyorum.',
            '',
            `Ad Soyad: ${$('#c-name')}`,
            `E-posta: ${$('#c-email')}`,
            `Konu: ${$('#c-topic')}`,
            '',
            $('#c-msg'),
          ].join('\n');
          window.open(IBS.utils.whatsappUrl(message), '_blank', 'noopener');
          IBS.utils.toast('Mesajınız WhatsApp\'ta hazır; göndermeyi unutmayın.');
        });
      },
    };
  };
})(window.IBS);
