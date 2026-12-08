/** Üst bilgi: duyuru şeridi, logo, menü ve sepet butonu */
(function (IBS) {
  let navEl, toggleEl;

  IBS.components.renderHeader = function (el) {
    el.className = 'site-header';
    el.innerHTML = `
      <div class="announcement"><a href="${IBS.utils.whatsappUrl()}" target="_blank" rel="noopener">${IBS.icons.whatsapp} WhatsApp ile sipariş: <strong>${IBS.config.whatsapp.display}</strong></a><span class="announcement__sep">·</span><a href="#/magaza">Mağaza: <strong>ADARMAN</strong>, Merter / İstanbul</a></div>
      <div class="container header-inner">
        <button class="icon-btn menu-toggle" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="main-nav" data-menu-toggle>
          ${IBS.icons.menu}
        </button>
        <a href="#/" class="logo" aria-label="İBS Tekstil ana sayfa">İBS<span>TEKSTİL</span></a>
        <nav class="main-nav" id="main-nav" aria-label="Ana menü">
          ${IBS.config.nav.map((l) => `<a href="${l.href}" data-path="${l.path}">${l.label}</a>`).join('')}
        </nav>
        <button class="icon-btn cart-btn" type="button" data-open-cart aria-label="Sepeti aç" ${IBS.config.collectionLive ? "" : "hidden"}>
          ${IBS.icons.bag}
          <span class="cart-count" data-cart-count hidden>0</span>
        </button>
      </div>`;

    navEl = el.querySelector('#main-nav');
    toggleEl = el.querySelector('[data-menu-toggle]');
    toggleEl.addEventListener('click', () => {
      const open = !navEl.classList.contains('is-open');
      navEl.classList.toggle('is-open', open);
      toggleEl.setAttribute('aria-expanded', String(open));
      toggleEl.innerHTML = open ? IBS.icons.close : IBS.icons.menu;
    });

    const countEl = el.querySelector('[data-cart-count]');
    const updateCount = () => {
      const { count } = IBS.cart.getTotals();
      countEl.textContent = count;
      countEl.hidden = count === 0;
    };
    IBS.cart.subscribe(updateCount);
    updateCount();
  };

  IBS.components.closeMobileMenu = function () {
    if (!navEl) return;
    navEl.classList.remove('is-open');
    toggleEl.setAttribute('aria-expanded', 'false');
    toggleEl.innerHTML = IBS.icons.menu;
  };

  IBS.components.setActiveNav = function (path) {
    if (!navEl) return;
    navEl.querySelectorAll('a').forEach((a) => {
      const p = a.dataset.path;
      const active = p === '/' ? path === '/' : path.startsWith(p) || (p === '/koleksiyon' && path.startsWith('/urun'));
      a.classList.toggle('is-active', active);
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  };
})(window.IBS);
