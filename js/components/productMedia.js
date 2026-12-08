/**
 * Ürün görseli seçici: ürün verisinde fotoğraf varsa <img>, yoksa çizim (SVG) döner.
 * Fotoğraflar js/data/products.js içindeki `images` alanından okunur:
 *
 *   images: {
 *     'Lacivert': ['images/products/atlas-lacivert-1.jpg', 'images/products/atlas-lacivert-2.jpg'],
 *     default:    ['images/products/atlas-1.jpg'],   // renge özel fotoğraf yoksa kullanılır
 *   }
 *
 * İlk fotoğraf kartlarda ana görsel, ikincisi fareyle üzerine gelince görünen görsel olur.
 */
(function (IBS) {
  const SVG_VIEWS = ['front', 'back', 'detail'];

  /** Bir ürünün seçili renkteki fotoğraf listesi (yoksa boş dizi) */
  IBS.components.productPhotos = function (p, colorName) {
    const imgs = p.images || {};
    if (Array.isArray(imgs)) return imgs; // images: ['...jpg'] biçimi de desteklenir
    return (colorName && imgs[colorName]) || imgs.default || [];
  };

  /**
   * @param {object} p ürün  @param {object} color {name, hex}
   * @param {{index?: number, className?: string, label?: string}} opts
   * Fotoğraf yoksa index → 0: ön, 1: arka, 2: detay çizimi.
   */
  IBS.components.productMediaHTML = function (p, color, { index = 0, className = '', label = '' } = {}) {
    const photos = IBS.components.productPhotos(p, color.name);
    if (photos.length) {
      const src = photos[index];
      if (!src) return '';
      const alt = label ? IBS.utils.escapeHtml(label) : '';
      return `<img class="product-photo ${className}" src="${src}" alt="${alt}" loading="lazy" decoding="async" onerror="this.hidden=true; console.warn('Görsel bulunamadı (yol veya büyük/küçük harf hatası olabilir): ' + this.getAttribute('src'));" />`;
    }
    return IBS.components.pantsSVG({
      color: color.hex, fit: p.fit, style: p.style, view: SVG_VIEWS[index] || 'front', className, label,
    });
  };

  /** Galeri için görsel listesi: fotoğraflar veya 3 çizim görünümü */
  IBS.components.productViews = function (p, color) {
    const photos = IBS.components.productPhotos(p, color.name);
    if (photos.length) return photos.map((_, i) => ({ index: i, label: `Fotoğraf ${i + 1}` }));
    return [
      { index: 0, label: 'Ön görünüm' },
      { index: 1, label: 'Arka görünüm' },
      { index: 2, label: 'Bel detayı' },
    ];
  };
})(window.IBS);
