/**
 * ÜRÜN VERİLERİ
 * ----------------------------------------------------------------------------
 * Şu an koleksiyon yayında değil (js/config.js → collectionLive: false).
 * Aşağıdaki ürünler ÖRNEKTİR: isim, fiyat, renk ve açıklamaları gerçek ürünlerinizle
 * değiştirin; fazla olanları silin, yenilerini aynı yapıda ekleyin.
 *
 * FOTOĞRAF EKLEME (3 adım)
 *   1) Fotoğrafları images/products/ klasörüne koyun.
 *      Önerilen ad: <slug>-<renk>-<sıra>.jpg  →  atlas-slim-fit-chino-lacivert-1.jpg
 *      Önerilen boyut: dikey 4:5 oran, en az 1200×1500 piksel, açık/düz fon.
 *   2) İlgili ürünün `images` alanına renk adıyla yazın (renk adı `colors` ile birebir aynı olmalı):
 *        images: {
 *          'Lacivert': ['images/products/atlas-slim-fit-chino-lacivert-1.jpg',   // 1. = ana görsel
 *                       'images/products/atlas-slim-fit-chino-lacivert-2.jpg'],  // 2. = üzerine gelince
 *          default:    ['images/products/atlas-slim-fit-chino-1.jpg'],           // renge özel yoksa
 *        },
 *      Fotoğrafı olmayan ürün/renkte otomatik çizim gösterilir; site bozulmaz.
 *   3) js/config.js → collectionLive: true yapın.
 *
 * ALANLAR
 *   id / slug  : benzersiz kod ve adres (slug: küçük harf, Türkçe karaktersiz, tireli)
 *   price      : TL, KDV dahil (oldPrice: indirim öncesi fiyat, yoksa null)
 *   fit        : 'slim' | 'regular' | 'wide'   (kalıp — filtrelerde kullanılır)
 *   style      : 'chino' | 'cargo' | 'jogger' | 'pleated' | 'denim' | 'linen' | 'tailored'
 *                (yalnızca fotoğraf yokken çizimin detaylarını belirler)
 *   sizes      : bel bedeni ('28'–'38') veya harf beden ('S'–'XL'); outOfStock: tükenen bedenler
 *   colors     : [{ name, hex }]  — hex renk filtresindeki renk noktası içindir
 *   badge      : kart üzerindeki etiket ('Yeni', 'Çok Satan'...) ya da null; featured: ana sayfada göster
 *   fabric / fitInfo / care / model : ürün sayfasındaki Kumaş, Kalıp, Bakım bilgileri
 */
(function (IBS) {
  const C = {
    lacivert: { name: 'Lacivert', hex: '#1f2a44' },
    bej: { name: 'Bej', hex: '#c8b495' },
    haki: { name: 'Haki', hex: '#6f6a4a' },
    siyah: { name: 'Siyah', hex: '#1b1b1b' },
    antrasit: { name: 'Antrasit', hex: '#3a3d42' },
    tas: { name: 'Taş', hex: '#a89f91' },
    ekru: { name: 'Ekru', hex: '#e9e2d0' },
    toprak: { name: 'Toprak', hex: '#8a5a3b' },
    zeytin: { name: 'Zeytin', hex: '#4f5a3a' },
    griMelanj: { name: 'Gri Melanj', hex: '#9a9ca0' },
    kahve: { name: 'Kahve', hex: '#5b4636' },
    indigo: { name: 'Koyu İndigo', hex: '#23344f' },
    acikMavi: { name: 'Açık Mavi', hex: '#7d9cc0' },
    beyaz: { name: 'Beyaz', hex: '#f3f1ec' },
    adacayi: { name: 'Adaçayı', hex: '#9aa58c' },
  };

  const WAIST = ['28', '30', '32', '34', '36', '38'];
  const LETTER = ['S', 'M', 'L', 'XL'];

  const products = [
    {
      id: 'p01',
      slug: 'atlas-slim-fit-chino',
      name: 'Atlas Slim Fit Chino',
      price: 1299.9,
      oldPrice: null,
      fit: 'slim',
      style: 'chino',
      sizes: WAIST,
      outOfStock: ['38'],
      colors: [C.lacivert, C.bej, C.haki, C.siyah],
      images: {}, // Fotoğraflar gelince: { 'Renk Adı': ['images/products/dosya-1.jpg', 'images/products/dosya-2.jpg'] }
      badge: 'Çok Satan',
      featured: true,
      short: 'Gün boyu konfor sunan, hafif esnek gabardin chino.',
      description:
        'Ofisten hafta sonuna uzanan bir gardırobun temel taşı. Hafif esneyen gabardin kumaşı sayesinde gün boyu formunu korur; temiz ön görünümü ve ince paçasıyla hem gömlekle hem tişörtle uyum sağlar.',
      fabric: { composition: '%98 Pamuk, %2 Elastan', weight: '280 g/m² gabardin', origin: 'Türkiye' },
      fitInfo: 'Belden itibaren vücuda yakın, paçaya doğru daralan kesim. Normal bel, paça genişliği 16 cm.',
      care: ['30°C hassas programda yıkayın', 'Ters çevirerek orta ısıda ütüleyin', 'Kurutma makinesi kullanmayın'],
      model: 'Manken 1,85 m boyunda ve 32 beden giymektedir.',
    },
    {
      id: 'p02',
      slug: 'nova-regular-fit-kumas-pantolon',
      name: 'Nova Regular Fit Kumaş Pantolon',
      price: 1549.9,
      oldPrice: null,
      fit: 'regular',
      style: 'tailored',
      sizes: WAIST,
      outOfStock: [],
      colors: [C.antrasit, C.lacivert, C.tas],
      images: {}, // Fotoğraflar gelince: { 'Renk Adı': ['images/products/dosya-1.jpg', 'images/products/dosya-2.jpg'] }
      badge: null,
      featured: true,
      short: 'Ütü izini uzun süre koruyan, dökümlü klasik kumaş pantolon.',
      description:
        'Takım ceketlerle ya da tek başına giyilebilecek dökümlü bir kumaş pantolon. Kırışmaya dirençli dokusu sayesinde seyahatte ve uzun iş günlerinde ilk günkü görünümünü korur.',
      fabric: { composition: '%65 Polyester, %33 Viskon, %2 Elastan', weight: '240 g/m² dokuma', origin: 'Türkiye' },
      fitInfo: 'Kalçada rahat, düz inen paça. Normal bel, paça genişliği 18 cm. Ön ütü izi kalıcıdır.',
      care: ['30°C hassas programda yıkayın', 'Düşük ısıda ütüleyin', 'Kuru temizleme yapılabilir'],
      model: 'Manken 1,83 m boyunda ve 32 beden giymektedir.',
    },
    {
      id: 'p03',
      slug: 'mira-genis-paca-pantolon',
      name: 'Mira Geniş Paça Pantolon',
      price: 1699.9,
      oldPrice: null,
      fit: 'wide',
      style: 'linen',
      sizes: LETTER,
      outOfStock: [],
      colors: [C.ekru, C.siyah, C.toprak],
      images: {}, // Fotoğraflar gelince: { 'Renk Adı': ['images/products/dosya-1.jpg', 'images/products/dosya-2.jpg'] }
      badge: 'Yeni',
      featured: true,
      short: 'Keten karışımlı, nefes alan, rahat geniş paça kesim.',
      description:
        'Sıcak günler için tasarlanmış, akışkan dökümlü geniş paça pantolon. Keten-pamuk karışımı kumaşı nefes alır, beli lastikli iç bandı ise gün boyu rahatlık sağlar.',
      fabric: { composition: '%55 Keten, %45 Pamuk', weight: '210 g/m² dokuma', origin: 'Türkiye' },
      fitInfo: 'Yüksek bel, kalçadan itibaren bol ve düz inen geniş paça. Paça genişliği 26 cm.',
      care: ['30°C hassas programda yıkayın', 'Nemliyken ütüleyin', 'Sermeden kurutun'],
      model: 'Manken 1,84 m boyunda ve M beden giymektedir.',
    },
    {
      id: 'p04',
      slug: 'orion-kargo-pantolon',
      name: 'Orion Kargo Pantolon',
      price: 1399.9,
      oldPrice: 1749.9,
      fit: 'regular',
      style: 'cargo',
      sizes: LETTER,
      outOfStock: ['S'],
      colors: [C.haki, C.siyah, C.zeytin],
      images: {}, // Fotoğraflar gelince: { 'Renk Adı': ['images/products/dosya-1.jpg', 'images/products/dosya-2.jpg'] }
      badge: '%20 İndirim',
      featured: false,
      short: 'Dayanıklı ripstop kumaş, kapaklı yan cepler.',
      description:
        'Şehir hayatı için yeniden yorumlanmış kargo pantolon. Yırtılmaya dayanıklı ripstop dokusu, kapaklı yan cepleri ve ayarlanabilir paçasıyla hem işlevsel hem modern.',
      fabric: { composition: '%100 Pamuk', weight: '230 g/m² ripstop', origin: 'Türkiye' },
      fitInfo: 'Rahat üst kalıp, paçada hafif daralma. Normal bel, paça genişliği 19 cm.',
      care: ['40°C\'de yıkayın', 'Ters çevirerek ütüleyin', 'Ağartıcı kullanmayın'],
      model: 'Manken 1,86 m boyunda ve L beden giymektedir.',
    },
    {
      id: 'p05',
      slug: 'lumen-jogger',
      name: 'Lumen Jogger',
      price: 999.9,
      oldPrice: null,
      fit: 'slim',
      style: 'jogger',
      sizes: LETTER,
      outOfStock: [],
      colors: [C.griMelanj, C.siyah, C.lacivert],
      images: {}, // Fotoğraflar gelince: { 'Renk Adı': ['images/products/dosya-1.jpg', 'images/products/dosya-2.jpg'] }
      badge: null,
      featured: false,
      short: 'Yumuşak dokulu, lastikli bel ve ribanalı paça.',
      description:
        'Evde, yolda ya da spor sonrasında: yumuşak iç yüzeyli örme kumaşıyla gün boyu rahatlık. Bağcıklı lastikli beli ve ribanalı paçasıyla düzgün bir siluet sunar.',
      fabric: { composition: '%80 Pamuk, %20 Polyester', weight: '320 g/m² örme', origin: 'Türkiye' },
      fitInfo: 'Vücudu saran, paçada ribanayla toplanan kesim. Lastikli ve bağcıklı bel.',
      care: ['30°C\'de yıkayın', 'Ters çevirerek ütüleyin', 'Kurutma makinesi kullanmayın'],
      model: 'Manken 1,82 m boyunda ve M beden giymektedir.',
    },
    {
      id: 'p06',
      slug: 'vega-pileli-pantolon',
      name: 'Vega Pileli Pantolon',
      price: 1849.9,
      oldPrice: null,
      fit: 'wide',
      style: 'pleated',
      sizes: WAIST,
      outOfStock: ['28'],
      colors: [C.antrasit, C.kahve, C.bej],
      images: {}, // Fotoğraflar gelince: { 'Renk Adı': ['images/products/dosya-1.jpg', 'images/products/dosya-2.jpg'] }
      badge: 'Yeni',
      featured: true,
      short: 'Çift pileli, yün karışımlı, rahat ve şık.',
      description:
        'Klasik terziliğin çağdaş yorumu. Ön pileler kalçada hareket alanı yaratır, yün karışımlı kumaş ise soğuk günlerde sıcak tutarken zarif bir döküm sağlar.',
      fabric: { composition: '%30 Yün, %65 Polyester, %5 Viskon', weight: '300 g/m² dokuma', origin: 'Türkiye' },
      fitInfo: 'Yüksek bel, çift pile, kalçada rahat ve düz inen geniş paça. Paça genişliği 24 cm.',
      care: ['Kuru temizleme önerilir', 'Buharlı ütü kullanın', 'Askıda saklayın'],
      model: 'Manken 1,85 m boyunda ve 32 beden giymektedir.',
    },
    {
      id: 'p07',
      slug: 'terra-denim-straight',
      name: 'Terra Denim Straight',
      price: 1449.9,
      oldPrice: null,
      fit: 'regular',
      style: 'denim',
      sizes: WAIST,
      outOfStock: [],
      colors: [C.indigo, C.acikMavi, C.siyah],
      images: {}, // Fotoğraflar gelince: { 'Renk Adı': ['images/products/dosya-1.jpg', 'images/products/dosya-2.jpg'] }
      badge: null,
      featured: false,
      short: '12 oz denim, düz paça, zamansız beş cep.',
      description:
        'Her dolapta bulunması gereken düz paça denim. 12 oz ağırlığındaki kumaşı zamanla size özel bir eskime kazanır; beş cep tasarımı ve kontrast dikişleriyle klasik bir duruş sunar.',
      fabric: { composition: '%99 Pamuk, %1 Elastan', weight: '12 oz denim', origin: 'Türkiye' },
      fitInfo: 'Kalçada rahat, dizden paçaya düz inen kesim. Normal bel, paça genişliği 19 cm.',
      care: ['Ters çevirerek 30°C\'de yıkayın', 'Benzer renklerle yıkayın', 'Sermeden kurutun'],
      model: 'Manken 1,84 m boyunda ve 32 beden giymektedir.',
    },
    {
      id: 'p08',
      slug: 'sora-keten-pantolon',
      name: 'Sora Keten Pantolon',
      price: 1199.9,
      oldPrice: 1399.9,
      fit: 'regular',
      style: 'linen',
      sizes: LETTER,
      outOfStock: ['XL'],
      colors: [C.beyaz, C.bej, C.adacayi],
      images: {}, // Fotoğraflar gelince: { 'Renk Adı': ['images/products/dosya-1.jpg', 'images/products/dosya-2.jpg'] }
      badge: 'Sezon Fırsatı',
      featured: false,
      short: '%100 keten, hafif ve serin; yaz için ideal.',
      description:
        'Saf keten kumaşından üretilen, yaz akşamlarına eşlik eden hafif bir pantolon. Keten doğası gereği kırışır; bu, onun rahat ve doğal karakterinin bir parçasıdır.',
      fabric: { composition: '%100 Keten', weight: '180 g/m² dokuma', origin: 'Türkiye' },
      fitInfo: 'Rahat kesim, lastikli arka bel, düz paça. Paça genişliği 20 cm.',
      care: ['30°C hassas programda yıkayın', 'Nemliyken ütüleyin', 'Sermeden kurutun'],
      model: 'Manken 1,83 m boyunda ve M beden giymektedir.',
    },
  ];

  IBS.data = {
    products,

    getProductBySlug(slug) {
      return products.find((p) => p.slug === slug) || null;
    },

    getProductById(id) {
      return products.find((p) => p.id === id) || null;
    },

    getFeatured(limit = 4) {
      return products.filter((p) => p.featured).slice(0, limit);
    },

    getRelated(product, limit = 4) {
      const sameFit = products.filter((p) => p.id !== product.id && p.fit === product.fit);
      const others = products.filter((p) => p.id !== product.id && p.fit !== product.fit);
      return [...sameFit, ...others].slice(0, limit);
    },

    /** Filtre listesi için tüm benzersiz renkler */
    getAllColors() {
      const map = new Map();
      products.forEach((p) => p.colors.forEach((c) => map.set(c.name, c)));
      return [...map.values()];
    },
  };
})(window.IBS);
