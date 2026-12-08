/** Sipariş WhatsApp'a aktarıldıktan sonraki bilgilendirme sayfası */
(function (IBS) {
  IBS.pages.orderSuccess = function () {
    IBS.utils.setTitle('Siparişiniz WhatsApp\'a Aktarıldı');
    let order = null;
    try { order = JSON.parse(sessionStorage.getItem('ibs_last_order')); } catch { /* yok say */ }
    const esc = IBS.utils.escapeHtml;
    const { whatsapp } = IBS.config;

    if (!order) {
      return {
        html: `<section class="container empty-page"><div class="empty-state">
          <h1>Görüntülenecek sipariş yok</h1>
          <a class="btn btn--primary" href="#/koleksiyon">Koleksiyona Git</a></div></section>`,
      };
    }

    return {
      html: `
      <section class="container success">
        <div class="success__icon success__icon--whatsapp">${IBS.icons.whatsapp}</div>
        <p class="eyebrow">Teşekkürler, ${esc(order.name.split(' ')[0])}</p>
        <h1>Son adım: mesajı gönderin</h1>
        <p class="lead">Sipariş mesajınız WhatsApp'ta hazır olarak açıldı. <strong>Mesajı gönderdiğinizde</strong> siparişiniz bize ulaşır; ödeme ve kargo detaylarını <strong>${whatsapp.display}</strong> numaralı hattımızdan sizinle teyit edeceğiz.</p>

        <div class="success__details form-card">
          <div><dt>Ürün adedi</dt><dd>${order.count}</dd></div>
          <div><dt>Toplam tutar</dt><dd>${IBS.utils.formatPrice(order.total)}</dd></div>
          <div><dt>Teslimat</dt><dd>${order.delivery === 'magaza' ? 'Adarman mağazasından teslim' : 'Kargo ile'}</dd></div>
        </div>

        <details class="message-preview">
          <summary>Gönderilen mesajı göster</summary>
          <pre>${esc(order.message)}</pre>
        </details>

        <div class="success__actions">
          <a class="btn btn--whatsapp btn--lg" href="${IBS.utils.whatsappUrl(order.message)}" target="_blank" rel="noopener">${IBS.icons.whatsapp} WhatsApp'ı Tekrar Aç</a>
          <button type="button" class="btn btn--ghost btn--lg" data-clear-cart>Mesajı gönderdim, sepeti temizle</button>
        </div>
        <p class="muted small">WhatsApp açılmadıysa yukarıdaki butonu kullanın veya ${whatsapp.display} numarasına yazın.</p>
      </section>`,

      mount(root) {
        root.querySelector('[data-clear-cart]').addEventListener('click', (e) => {
          IBS.cart.clear();
          e.currentTarget.disabled = true;
          e.currentTarget.textContent = 'Sepet temizlendi';
          IBS.utils.toast('Teşekkürler! Siparişiniz için sizinle iletişime geçeceğiz.');
        });
      },
    };
  };
})(window.IBS);
