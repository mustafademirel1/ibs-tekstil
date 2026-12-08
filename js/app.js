/** Uygulamayı başlatır: ortak bileşenleri yerleştirir ve yönlendiriciyi çalıştırır. */
(function (IBS) {
  const C = IBS.components;

  C.renderHeader(document.getElementById('site-header'));
  C.renderFooter(document.getElementById('site-footer'));
  C.initCartDrawer(document.getElementById('cart-drawer'));
  C.bindCardSwatches();
  C.renderWhatsappFab();

  // Sayfanın herhangi bir yerindeki [data-open-cart] butonu sepeti açar
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-cart]')) {
      e.preventDefault();
      C.openCart();
    }
  });

  IBS.router.start(document.getElementById('main'), {
    onChange(path) {
      C.setActiveNav(path);
      C.closeCart();
      C.closeMobileMenu();
    },
  });
})(window.IBS);
