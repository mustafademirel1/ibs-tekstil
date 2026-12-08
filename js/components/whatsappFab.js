/** Sayfanın sağ altında sabit duran WhatsApp sipariş butonu */
(function (IBS) {
  IBS.components.renderWhatsappFab = function () {
    const a = document.createElement('a');
    a.className = 'wa-fab';
    a.href = IBS.utils.whatsappUrl('Merhaba, İBS Tekstil ürünleri hakkında bilgi ve sipariş için yazıyorum.');
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', `WhatsApp ile sipariş ver: ${IBS.config.whatsapp.display}`);
    a.innerHTML = `${IBS.icons.whatsapp}<span>WhatsApp ile Sipariş</span>`;
    document.body.appendChild(a);
  };
})(window.IBS);
