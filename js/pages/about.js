/** Hakkımızda */
(function (IBS) {
  IBS.pages.about = function () {
    IBS.utils.setTitle('Hakkımızda');
    const values = [
      { n: '01', t: 'Kalıp önce gelir', d: 'Her model, farklı vücut tiplerinde onlarca prova ile geliştirilir. Doğru oturmayan bir pantolonu satışa çıkarmayız.' },
      { n: '02', t: 'Seçilmiş kumaşlar', d: 'Kumaşlarımızı Bursa, Denizli ve İstanbul\'daki köklü dokuma atölyelerinden, dayanıklılık ve konfor testlerinden geçirerek seçiyoruz.' },
      { n: '03', t: 'Yerli ve adil üretim', d: 'Tüm ürünlerimiz Türkiye\'de, adil çalışma koşullarına sahip atölyelerde üretilir.' },
      { n: '04', t: 'Şeffaf fiyat', d: 'Aracıları ortadan kaldırarak kaliteli bir pantolonu makul bir fiyata sunuyoruz.' },
    ];

    return {
      html: `
      <section class="container page-head page-head--center">
        <p class="eyebrow">Hakkımızda</p>
        <h1>25 yıllık üretim tecrübesi</h1>
        <p class="lead">Tekstil ve pantolon üretiminde köklü bir geçmiş.</p>
      </section>

      <section class="section section--tight">
        <div class="container story">
          <div>
            <p class="eyebrow">İBS Tekstil</p>
            <h2>Hikayemiz</h2>
            <p class="about-years"><strong>25</strong><span>yıllık tecrübe</span></p>
          </div>
          <div class="story__text prose">
            <p>25 yıldır tekstil ve pantolon üretiminde edindiğimiz köklü tecrübe, kalıp ustalığı ve kumaş bilgisiyle İBS Tekstil olarak üretim yapıyoruz. Her ayrıntısına özen gösterdiğimiz modellerimizle güven veren, dayanıklı ve zamansız çizgiler sunmayı amaçlıyoruz.</p>
            <p class="about-notice"><strong>İBS Tekstil bir üretim/fabrika kuruluşudur; doğrudan fabrikadan satış yapılmamaktadır. Bu siteden WhatsApp yoluyla sipariş alınır.</strong> Ürünlerimizi yerinde incelemek ve mağazadan alışveriş yapmak için sizleri Merter, İstanbul'daki Adarman mağazamıza bekliyoruz.</p>
            <a class="btn btn--primary" href="#/magaza">${IBS.config.store.cta}</a>
          </div>
        </div>
      </section>

      <section class="container" aria-label="Üretim tesisi">
        ${IBS.components.factoryHTML()}
      </section>

      <section class="section section--alt">
        <div class="container">
          <div class="section__head"><h2>Değerlerimiz</h2></div>
          <div class="values-grid">
            ${values.map((v) => `<div class="value"><span class="value__n">${v.n}</span><h3>${v.t}</h3><p class="muted">${v.d}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container cta">
          <h2>Size uygun kalıbı yerinde deneyin</h2>
          <a class="btn btn--primary btn--lg" href="#/magaza">${IBS.config.store.cta}</a>
        </div>
      </section>`,
    };
  };
})(window.IBS);
