/** Sağdan açılan sepet çekmecesi */
(function (IBS) {
  let root, panel, lastFocus;

  function render() {
    const items = IBS.cart.getItems();
    const t = IBS.cart.getTotals();
    const C = IBS.components;

    root.querySelector('[data-cart-title]').textContent = `Sepetim (${t.count})`;
    const body = root.querySelector('[data-cart-body]');
    const foot = root.querySelector('[data-cart-foot]');

    if (!items.length) {
      body.innerHTML = `
        <div class="empty-state">
          <div class="empty-state__icon">${IBS.icons.bag}</div>
          <h3>Sepetiniz boş</h3>
          <p class="muted">Koleksiyona göz atarak size uygun pantolonu bulun.</p>
          <a href="#/koleksiyon" class="btn btn--primary" data-close-cart>Alışverişe Başla</a>
        </div>`;
      foot.hidden = true;
      return;
    }

    body.innerHTML = `${C.shippingProgressHTML(t)}<ul class="cart-lines">${items.map((l) => C.cartLineHTML(l)).join('')}</ul>`;
    foot.hidden = false;
    foot.innerHTML = `
      ${C.totalsHTML(t)}
      <a href="#/siparis" class="btn btn--whatsapp btn--block btn--lg" data-close-cart>${IBS.icons.whatsapp} WhatsApp ile Sipariş Ver</a>
      <button type="button" class="btn btn--ghost btn--block" data-close-cart>Alışverişe Devam Et</button>`;
  }

  IBS.components.initCartDrawer = function (el) {
    root = el;
    el.innerHTML = `
      <div class="drawer-overlay" data-close-cart></div>
      <aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" tabindex="-1" aria-hidden="true">
        <header class="drawer__head">
          <h2 id="cart-title" data-cart-title>Sepetim</h2>
          <button type="button" class="icon-btn" data-close-cart aria-label="Sepeti kapat">${IBS.icons.close}</button>
        </header>
        <div class="drawer__body" data-cart-body></div>
        <footer class="drawer__foot" data-cart-foot></footer>
      </aside>`;
    panel = el.querySelector('.drawer');

    el.addEventListener('click', (e) => {
      const t = e.target.closest('button, a');
      if (!t) return;
      const items = IBS.cart.getItems();
      if (t.dataset.qtyInc) {
        const l = items.find((i) => i.key === t.dataset.qtyInc);
        IBS.cart.updateQty(l.key, l.qty + 1);
      } else if (t.dataset.qtyDec) {
        const l = items.find((i) => i.key === t.dataset.qtyDec);
        IBS.cart.updateQty(l.key, l.qty - 1);
      } else if (t.dataset.remove) {
        IBS.cart.removeItem(t.dataset.remove);
        IBS.utils.toast('Ürün sepetten kaldırıldı.');
      } else if (t.hasAttribute('data-close-cart')) {
        IBS.components.closeCart();
      }
    });
    el.querySelector('.drawer-overlay').addEventListener('click', () => IBS.components.closeCart());

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && root.classList.contains('is-open')) IBS.components.closeCart();
    });

    IBS.cart.subscribe(render);
    render();
  };

  IBS.components.openCart = function () {
    lastFocus = document.activeElement;
    root.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    setTimeout(() => panel.focus(), 50);
  };

  IBS.components.closeCart = function () {
    if (!root || !root.classList.contains('is-open')) return;
    root.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  };
})(window.IBS);
