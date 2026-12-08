/** Küçük yardımcı fonksiyonlar */
(function (IBS) {
  const priceFormatter = new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    minimumFractionDigits: 2,
  });

  IBS.utils = {
    formatPrice(value) {
      return priceFormatter.format(value);
    },

    /** Kullanıcı girdisini HTML'e basmadan önce güvenli hale getirir. */
    escapeHtml(str = '') {
      return String(str).replace(/[&<>"']/g, (c) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
      }[c]));
    },

    /** [köşeli parantezli] yer tutucu değerleri görsel olarak işaretler. */
    ph(value) {
      const safe = IBS.utils.escapeHtml(value);
      return /^\[.*\]$/.test(value) ? `<span class="ph" title="Doldurulacak alan">${safe}</span>` : safe;
    },

    /** Tıklanabilir telefon (tel:+90...) ve e-posta (mailto:) bağlantıları */
    phoneLinkHTML(phone = IBS.config.store.phone, cls = '') {
      if (/^\[.*\]$/.test(phone)) return IBS.utils.ph(phone);
      const digits = phone.replace(/\D/g, '').replace(/^0/, '');
      return `<a class="${cls}" href="tel:+90${digits}">${IBS.utils.escapeHtml(phone)}</a>`;
    },
    emailLinkHTML(email = IBS.config.store.email, cls = '') {
      if (/^\[.*\]$/.test(email)) return IBS.utils.ph(email);
      const safe = IBS.utils.escapeHtml(email);
      return `<a class="${cls}" href="mailto:${safe}">${safe}</a>`;
    },

    /** WhatsApp sohbet bağlantısı; mesaj metni hazır olarak açılır. */
    whatsappUrl(message = '') {
      const base = `https://wa.me/${IBS.config.whatsapp.number}`;
      return message ? `${base}?text=${encodeURIComponent(message)}` : base;
    },

    /** Sitenin tam adresi (yayınlandığında ürün bağlantısı mesaja eklenir; yerel dosyada eklenmez). */
    pageUrl(hash) {
      if (location.protocol === 'file:') return '';
      return `${location.origin}${location.pathname}${hash}`;
    },

    /** Tek ürün için WhatsApp sipariş mesajı */
    productOrderMessage(p, { color, size, qty }) {
      const url = IBS.utils.pageUrl(`#/urun/${p.slug}?renk=${encodeURIComponent(color)}`);
      return [
        'Merhaba, İBS Tekstil sitesinden sipariş vermek istiyorum:',
        '',
        `• Model: ${p.name} (Kod: ${p.id.toUpperCase()})`,
        `• Renk: ${color}`,
        `• Beden: ${size}`,
        `• Adet: ${qty}`,
        `• Birim fiyat: ${IBS.utils.formatPrice(p.price)}`,
      ].concat(url ? [`• Ürün: ${url}`] : []).join('\n');
    },

    /** Mağaza adresinin tam metni: "Adres, Kat" (+ il/ilçe girildiyse) */
    storeAddressHTML({ withCity = true } = {}) {
      const s = IBS.config.store;
      const ph = IBS.utils.ph;
      const line1 = `${ph(s.address)}${s.floor ? `, ${ph(s.floor)}` : ''}`;
      return withCity && s.city ? `${line1}<br />${ph(s.city)}` : line1;
    },

    /** Harita bağlantıları. Kat bilgisi aramayı bozmasın diye sorguya eklenmez. */
    storeMaps() {
      const s = IBS.config.store;
      const isPlaceholder = (v) => /^\[.*\]$/.test(v || '');
      const query = [s.address, isPlaceholder(s.city) ? '' : s.city].filter(Boolean).join(', ');
      const q = encodeURIComponent(query);
      return {
        link: s.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${q}`,
        embed: `https://www.google.com/maps?q=${q}&output=embed`,
      };
    },

    setTitle(title) {
      document.title = title ? `${title} — ${IBS.config.brand}` : `${IBS.config.brand} | 25 Yıllık Pantolon Üretimi · Adarman Mağazası Merter / İstanbul`;
    },

    /** Ekranın altında kısa bilgi mesajı gösterir. */
    toast(message) {
      const root = document.getElementById('toast-root');
      const el = document.createElement('div');
      el.className = 'toast';
      el.textContent = message;
      root.appendChild(el);
      requestAnimationFrame(() => el.classList.add('is-visible'));
      setTimeout(() => {
        el.classList.remove('is-visible');
        setTimeout(() => el.remove(), 300);
      }, 2600);
    },

    /** Kart numarası kontrolü (Luhn algoritması) */
    luhnCheck(number) {
      const digits = number.replace(/\D/g, '');
      if (digits.length < 13) return false;
      let sum = 0;
      let double = false;
      for (let i = digits.length - 1; i >= 0; i--) {
        let d = Number(digits[i]);
        if (double) { d *= 2; if (d > 9) d -= 9; }
        sum += d;
        double = !double;
      }
      return sum % 10 === 0;
    },
  };
})(window.IBS);
