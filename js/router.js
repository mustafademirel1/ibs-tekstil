/**
 * Basit hash tabanlı yönlendirici (#/koleksiyon gibi).
 * Sunucu gerektirmez; index.html doğrudan açılsa da çalışır.
 *
 * Yeni sayfa eklemek için:
 *   1) js/pages/ altına IBS.pages.yeniSayfa = function(ctx) { return { html, mount } } yazın
 *   2) index.html'e <script> etiketini ekleyin
 *   3) Aşağıdaki routes listesine bir satır ekleyin
 *
 * Sayfa fonksiyonu { html, mount?(root) } döndürür. mount bir temizlik fonksiyonu döndürebilir.
 */
(function (IBS) {
  const routes = [
    { pattern: /^\/$/, page: 'home' },
    { pattern: /^\/koleksiyon\/?$/, page: 'collection' },
    { pattern: /^\/urun\/([a-z0-9-]+)\/?$/, page: 'product' },
    { pattern: /^\/(?:siparis|odeme)\/?$/, page: 'checkout' },
    { pattern: /^\/siparis-tamam\/?$/, page: 'orderSuccess' },
    { pattern: /^\/hakkimizda\/?$/, page: 'about' },
    { pattern: /^\/iletisim\/?$/, page: 'contact' },
    { pattern: /^\/magaza\/?$/, page: 'store' },
  ];

  let cleanup = null;
  let outlet = null;
  let onChange = null;

  function render() {
    const raw = location.hash.replace(/^#/, '') || '/';
    const [path, qs = ''] = raw.split('?');
    const query = new URLSearchParams(qs);

    let params = [];
    const route = routes.find((r) => {
      const m = path.match(r.pattern);
      if (m) params = m.slice(1);
      return Boolean(m);
    });
    const pageFn = route ? IBS.pages[route.page] : IBS.pages.notFound;
    const page = pageFn({ params, query });

    if (typeof cleanup === 'function') cleanup();
    outlet.innerHTML = page.html;
    cleanup = page.mount ? page.mount(outlet) : null;

    window.scrollTo(0, 0);
    if (onChange) onChange(path);
  }

  IBS.router = {
    start(el, options = {}) {
      outlet = el;
      onChange = options.onChange;
      window.addEventListener('hashchange', render);
      render();
    },
    rerender: () => render(),
  };
})(window.IBS);
