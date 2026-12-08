/** 404 */
(function (IBS) {
  IBS.pages.notFound = function () {
    IBS.utils.setTitle('Sayfa Bulunamadı');
    return {
      html: `
      <section class="container empty-page">
        <div class="empty-state">
          <p class="eyebrow">404</p>
          <h1>Aradığınız sayfa bulunamadı</h1>
          <p class="muted">Sayfa taşınmış ya da kaldırılmış olabilir.</p>
          <a class="btn btn--primary" href="#/">Ana Sayfaya Dön</a>
        </div>
      </section>`,
    };
  };
})(window.IBS);
