/**
 * Site genelindeki ayarlar. Marka adı, kargo kuralları, menü vb. burada değiştirilir.
 * Tüm modüller tek bir global isim alanı (window.IBS) altında toplanır.
 */
window.IBS = window.IBS || { components: {}, pages: {} };

IBS.config = {
  brand: 'İBS Tekstil',
  freeShippingThreshold: 1500, // TL — bu tutarın üzerinde kargo ücretsiz
  shippingFee: 59.9,           // TL
  maxQtyPerLine: 10,

  /**
   * Koleksiyon yayında mı?
   *  false → Koleksiyon sayfasında "Yeni Sezon Koleksiyonumuz Çok Yakında Yayında" alanı görünür,
   *          ürün kartları / ürün sayfaları / sepet gizlenir.
   *  true  → Ürünler (js/data/products.js) listelenir, WhatsApp ile sipariş açılır.
   * Fotoğraflar hazır olunca bunu true yapmanız yeterli.
   */
  collectionLive: false,

  nav: [
    { href: '#/', label: 'Ana Sayfa', path: '/' },
    { href: '#/koleksiyon', label: 'Koleksiyon', path: '/koleksiyon' },
    { href: '#/magaza', label: 'Adarman Mağazası', path: '/magaza' },
    { href: '#/hakkimizda', label: 'Hakkımızda', path: '/hakkimizda' },
    { href: '#/iletisim', label: 'İletişim', path: '/iletisim' },
  ],

  // Fabrika (üretim tesisi) — perakende satış YAPILMAZ
  factory: {
    title: 'İBS Tekstil Üretim Tesisi (Fabrika)',
    image: 'images/fabrika-buyuk.jpg',
    // Ana sayfanın en üstündeki büyük fotoğraf. Yeni fabrika fotoğrafı gelince
    // images/ klasörüne koyup bu yolu değiştirmeniz yeterli (ör. 'images/fabrika-buyuk.jpg').
    heroImage: 'images/fabrika-buyuk.jpg',
    imageAlt: 'İBS Tekstil üretim tesisi binası',
    notice: 'İBS Tekstil bir üretim ve fabrika kuruluşudur. Bu tesisten doğrudan perakende satış yapılmamaktadır.',
    storeNotice: 'Mağaza alışverişleri ve ürün incelemeleri Merter, İstanbul\'daki ADARMAN mağazamızda gerçekleştirilmektedir.',
    orderNotice: 'Bu siteden WhatsApp yoluyla sipariş alınır.',
  },

  // Yeni sezondan ilk bakış (koleksiyon açılana kadar ana sayfa ve Koleksiyon'da gösterilir)
  preview: {
    title: 'Lacivert Kumaş Pantolon',
    text: 'Düz kesim, ütü izli, temiz bel detayı. Yeni sezonun ilk modellerinden.',
    photos: [
      { src: 'images/products/lacivert-kumas-on.jpg', alt: 'Lacivert kumaş pantolon önden görünüm' },
      { src: 'images/products/lacivert-kumas-detay.jpg', alt: 'Lacivert kumaş pantolon bel ve cep detayı' },
      { src: 'images/products/lacivert-kumas-arka.jpg', alt: 'Lacivert kumaş pantolon arkadan görünüm' },
    ],
  },

  // WhatsApp sipariş hattı (uluslararası biçimde, başında + ve 0 olmadan)
  whatsapp: {
    number: '905364664834',
    display: '0536 466 48 34',
  },

  // Satış noktası — köşeli parantezli [ ... ] değerler yer tutucudur, gerçek bilgilerle değiştirin.
  store: {
    name: 'Adarman',
    cta: 'Adarman Mağazamızda İnceleyin',
    address: 'M. Nesih Mah. Kasım Sok. No: 67/69',
    floor: 'Kat: -2',
    city: 'Merter / İstanbul',
    phone: '0536 466 48 34',
    email: 'ibsgrup@hotmail.com',
    hours: [
      ['Hafta içi (Pzt – Cum)', '08:00 – 19:00'],
      ['Cumartesi', '08:00 – 12:00'],
      ['Pazar', 'Kapalı'],
    ],
    // Boş bırakılırsa adresten otomatik Google Haritalar bağlantısı üretilir.
    // Kesin konum için Google Haritalar'daki "Paylaş" bağlantısını buraya yapıştırın.
    mapsUrl: '',
  },

  fitLabels: { slim: 'Slim Fit', regular: 'Regular Fit', wide: 'Geniş Paça' },

  waistSizes: ['28', '30', '32', '34', '36', '38'],
  letterSizes: ['S', 'M', 'L', 'XL'],

  // Beden tablosu (cm)
  sizeChart: {
    waist: [
      { size: '28', waist: 72, hip: 90, inseam: 80 },
      { size: '30', waist: 77, hip: 95, inseam: 81 },
      { size: '32', waist: 82, hip: 100, inseam: 82 },
      { size: '34', waist: 87, hip: 105, inseam: 82 },
      { size: '36', waist: 92, hip: 110, inseam: 83 },
      { size: '38', waist: 97, hip: 115, inseam: 83 },
    ],
    letter: [
      { size: 'S', waist: '74–78', hip: '92–96', inseam: 80 },
      { size: 'M', waist: '80–84', hip: '98–102', inseam: 81 },
      { size: 'L', waist: '86–90', hip: '104–108', inseam: 82 },
      { size: 'XL', waist: '92–96', hip: '110–114', inseam: 83 },
    ],
  },
};
