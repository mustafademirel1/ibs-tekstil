# İBS Tekstil — Pantolon E-Ticaret Sitesi (v1)

Minimal, mobil uyumlu, tek ürün kategorisine (pantolon) odaklanan e-ticaret sitesinin ilk sürümü.
Kurulum gerektirmez: saf HTML + CSS + JavaScript ile yazıldı.

## 🚀 Başlatma

### Yöntem 1 — En kolayı (hiçbir şey kurmadan)
1. Finder'da `ibs-group` klasörünü açın.
2. `index.html` dosyasına **çift tıklayın**.
3. Site varsayılan tarayıcınızda (Safari / Chrome) açılır. Bu kadar.

> Terminalden açmak isterseniz: `open ~/ibs-group/index.html`

### Yöntem 2 — Yerel sunucuyla (geliştirme yaparken önerilir)
Aşağıdakilerden **biri** yeterli:

- **VS Code** kullanıyorsanız: *Live Server* eklentisini kurun → `index.html`'e sağ tıklayın → **Open with Live Server**.
  Dosyayı her kaydettiğinizde sayfa kendiliğinden yenilenir.
- **Python** ile (Mac'te önce `xcode-select --install` ile geliştirici araçlarını kurmanız gerekebilir):
  ```bash
  cd ~/ibs-group
  python3 -m http.server 5173
  ```
  Tarayıcıda **http://localhost:5173** adresini açın.
- **Node.js** kuruluysa (https://nodejs.org):
  ```bash
  cd ~/ibs-group
  npx serve .
  ```

### Mobil görünümü test etmek
Chrome'da `Cmd + Option + I` → üstteki telefon/tablet simgesi (Device Toolbar).
Safari'de: *Geliştir → Duyarlı Tasarım Modu* (`Cmd + Option + R`).

## 🧭 Sayfalar

| Adres | Sayfa |
|---|---|
| `#/` | Ana sayfa: vitrin, avantajlar, öne çıkanlar, kalıba göre alışveriş |
| `#/koleksiyon` | Ürün listesi + beden (28–38 / S–XL), renk ve kalıp filtreleri, sıralama |
| `#/urun/atlas-slim-fit-chino` | Ürün detayı: galeri, renk/beden seçimi, kumaş/kalıp bilgisi, Sepete Ekle |
| `#/siparis` | WhatsApp sipariş formu: müşteri bilgisi + teslimat (kargo / mağazadan teslim) + sepet özeti → hazır WhatsApp mesajı |
| `#/magaza` | Adarman Mağazası: adres, telefon, e-posta, çalışma saatleri, harita |
| `#/siparis-tamam` | Sipariş onayı |
| `#/hakkimizda`, `#/iletisim` | Kurumsal sayfalar |

Sepet sağdan açılan bir çekmecedir (adet artır/azalt, sil, ücretsiz kargo çubuğu, toplam).
Sepet tarayıcıda saklanır; sayfa yenilense de kaybolmaz.

**Sipariş WhatsApp ile alınır:** kartla ödeme yoktur. Ürün sayfasındaki "WhatsApp ile Sipariş Ver" butonu seçili model, renk, beden ve adetle; sepet ise tüm ürünlerle hazır bir mesaj açar (wa.me/905364664834). Numara `js/config.js` → `whatsapp` alanından değiştirilir.

## 📁 Klasör yapısı

```
ibs-group/
├── index.html              # Tek HTML dosyası; script yükleme sırası burada
├── css/styles.css          # Tüm stiller (renkler en üstteki :root değişkenlerinde)
└── js/
    ├── config.js           # Marka adı, kargo limiti, menü, beden listeleri, beden tablosu
    ├── utils.js            # Fiyat biçimi, toast mesajı, kart doğrulama
    ├── data/products.js    # ⭐ Ürün verileri — yeni ürün buraya eklenir
    ├── store/cart.js       # Sepet durumu (localStorage)
    ├── components/         # Tekrar kullanılan parçalar
    │   ├── header.js, footer.js, cartDrawer.js
    │   ├── productCard.js, cartLine.js
    │   ├── pantsImage.js   # Örnek görseller (renge göre çizilen SVG)
    │   └── icons.js
    ├── pages/              # Her sayfa ayrı dosya
    ├── router.js           # #/adres → sayfa eşleşmesi
    └── app.js              # Uygulamayı başlatır
```

## 🛠 Sık yapılacak değişiklikler

- **Yeni ürün eklemek:** `js/data/products.js` içindeki listeye mevcut bir ürünü kopyalayıp yapıştırın; `id` ve `slug` benzersiz olsun.
- **Adarman mağaza bilgileri (adres, telefon, saatler, harita linki):** `js/config.js` → `store`. Köşeli parantezli `[ ... ]` değerler sarı kesikli çerçeveyle işaretli yer tutuculardır.
- **Fabrika görseli ve uyarı metinleri:** görsel `images/ibs-fabrika.jpg`, metinler `js/config.js` → `factory`.
- **Fiyat / kargo limiti:** `js/config.js` → `freeShippingThreshold`, `shippingFee`.
- **Renkler ve font:** `css/styles.css` en üstteki `:root` bölümü.
- **Koleksiyonu yayına almak (fotoğraflar gelince):**
  1. Fotoğrafları `images/products/` klasörüne koyun (ad ve boyut önerisi klasördeki `BENIOKU.txt` dosyasında).
  2. `js/data/products.js` içinde ürünün `images` alanına renk adıyla ekleyin; adımlar dosyanın başında anlatılıyor.
  3. `js/config.js` → `collectionLive: true`. Koleksiyon, ürün sayfaları, sepet ve WhatsApp sipariş formu açılır.
  Fotoğrafı olmayan ürünlerde otomatik çizim görünür.
- **Yeni sayfa:** `js/pages/` altına dosya ekleyin → `index.html`'e `<script>` satırı → `js/router.js` içindeki `routes` listesine bir satır.

## ➡️ Sonraki adımlar (öneri)
1. Gerçek ürün fotoğrafları ve logo dosyası
2. Ödeme sağlayıcısı entegrasyonu (iyzico / PayTR) — kart bilgisi sağlayıcının güvenli formunda alınmalı
3. Sipariş ve ürünleri yönetmek için bir arka uç (backend) veya Shopify / Ticimax gibi bir altyapı
4. KVKK aydınlatma metni, Mesafeli Satış Sözleşmesi ve çerez bildirimi

## 🌐 GitHub Pages'te yayınlama

1. GitHub'da yeni bir depo (repository) oluşturun, ör. `ibs-tekstil`.
2. Bu klasörün **içindekileri** deponun kök dizinine yükleyin (`index.html` en üstte olmalı, bir alt klasörde değil).
3. Depo → **Settings → Pages → Build and deployment**: *Source* = "Deploy from a branch", *Branch* = `main`, klasör = `/ (root)` → **Save**.
4. 1–2 dakika sonra site `https://<kullanıcı-adınız>.github.io/ibs-tekstil/` adresinde yayında olur.

Notlar:
- Tüm yollar göreli (`css/...`, `js/...`, `images/...`) olduğu için site hem kök alan adında hem `/depo-adi/` altında çalışır.
- Sayfalar `#/` ile çalıştığı için (ör. `#/magaza`) GitHub Pages'te ek yönlendirme ayarı gerekmez.
- GitHub Pages büyük/küçük harfe duyarlıdır; yeni dosya eklerken adı koddaki yazımla birebir aynı olmalı.
- `.nojekyll` dosyası GitHub'ın siteyi Jekyll ile işlemesini engeller; silmeyin.
