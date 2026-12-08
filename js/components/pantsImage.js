/**
 * Örnek ürün görselleri: ürün rengine ve kalıbına göre çizilen SVG pantolon.
 * Gerçek fotoğraflara geçtiğinizde ürün verisine `images: ['...jpg']` ekleyip
 * productCard / product sayfasında <img> kullanmanız yeterlidir.
 *
 * view: 'front' (ön) | 'back' (arka) | 'detail' (bel detayı, yakın plan)
 */
(function (IBS) {
  const FITS = {
    slim: { o: -4, w: 40 },    // o: paçanın dışa açılma miktarı, w: paça genişliği
    regular: { o: 4, w: 46 },
    wide: { o: 20, w: 62 },
  };

  function isLight(hex) {
    const n = parseInt(hex.slice(1), 16);
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62;
  }

  IBS.components.pantsSVG = function pantsSVG({
    color = '#333333', fit = 'regular', style = '', view = 'front', className = '', label = '',
  } = {}) {
    const { o, w } = FITS[fit] || FITS.regular;
    const L = 50 - o;          // sol paça dış x
    const R = 150 + o;         // sağ paça dış x
    const H = 246;             // paça y
    const light = isLight(color);
    const isDenim = style === 'denim';
    const isJogger = style === 'jogger';
    const stitch = isDenim ? 'rgba(214,166,88,.85)' : light ? 'rgba(0,0,0,.22)' : 'rgba(255,255,255,.18)';
    const dash = isDenim ? ' stroke-dasharray="3 2"' : '';
    const shade = 'rgba(0,0,0,.09)';
    const deep = 'rgba(0,0,0,.16)';
    const outline = light ? 'rgba(0,0,0,.14)' : 'none';
    const sideX = (y, left) => (left ? 50 + (L - 50) * ((y - 36) / 210) : 150 + (R - 150) * ((y - 36) / 210));
    const line = (d, width = 1.2) => `<path d="${d}" fill="none" stroke="${stitch}" stroke-width="${width}"${dash} stroke-linecap="round"/>`;

    const p = [];
    // Gövde
    p.push(`<path d="M50 36 L150 36 L${R} ${H} L${R - w} ${H} L100 98 L${L + w} ${H} L${L} ${H} Z" fill="${color}" stroke="${outline}" stroke-width="1"/>`);
    // Gölgeler
    p.push(`<path d="M100 98 L${L + w} ${H} L${L + w - 12} ${H} L95 94 Z" fill="${shade}"/>`);
    p.push(`<path d="M150 36 L${R} ${H} L${R - 10} ${H} L142 36 Z" fill="${shade}"/>`);
    // Ütü izi
    p.push(`<path d="M75 104 L${(2 * L + w) / 2} ${H - 4}" stroke="${shade}" stroke-width="1.4"/>`);
    p.push(`<path d="M125 104 L${(2 * R - w) / 2} ${H - 4}" stroke="${shade}" stroke-width="1.4"/>`);

    if (view === 'back') {
      p.push(line('M50 52 Q100 62 150 52'));
      p.push(line('M100 36 L100 98'));
      if (!isJogger) {
        p.push(`<path d="M60 64 h28 v24 l-14 6 l-14 -6 Z" fill="${shade}" stroke="${stitch}" stroke-width="1"${dash}/>`);
        p.push(`<path d="M112 64 h28 v24 l-14 6 l-14 -6 Z" fill="${shade}" stroke="${stitch}" stroke-width="1"${dash}/>`);
      }
    } else {
      p.push(line('M68 37 Q66 60 51 72'));
      p.push(line('M132 37 Q134 60 149 72'));
      if (!isJogger) p.push(line('M106 38 L106 82 Q106 92 100 96'));
      if (style === 'pleated') {
        p.push(line('M78 37 L80 78'));
        p.push(line('M122 37 L120 78'));
      }
      if (isDenim) p.push(line('M128 42 h10 v8 h-10'));
    }

    if (style === 'cargo') {
      const lx = sideX(128, true) + 3;
      const rx = sideX(128, false) - 29;
      [lx, rx].forEach((x) => {
        p.push(`<rect x="${x}" y="128" width="26" height="34" rx="2" fill="${shade}" stroke="${stitch}" stroke-width="1"/>`);
        p.push(`<rect x="${x}" y="126" width="26" height="9" rx="2" fill="${deep}"/>`);
      });
    }

    if (isJogger) {
      p.push(`<rect x="${L}" y="${H - 12}" width="${w}" height="12" fill="${deep}"/>`);
      p.push(`<rect x="${R - w}" y="${H - 12}" width="${w}" height="12" fill="${deep}"/>`);
    }

    // Bel bandı
    p.push(`<rect x="48" y="22" width="104" height="15" rx="2" fill="${color}" stroke="${outline}" stroke-width="1"/>`);
    p.push(`<rect x="48" y="22" width="104" height="15" rx="2" fill="${shade}"/>`);
    p.push(line('M49 36.5 H151', 1));

    if (isJogger) {
      if (view !== 'back') {
        p.push(`<path d="M97 37 Q94 50 91 58 M103 37 Q106 50 109 58" stroke="${light ? '#555' : '#e9e6e0'}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`);
      }
    } else {
      const loops = view === 'back' ? [63, 97.5, 132] : [63, 132];
      loops.forEach((x) => p.push(`<rect x="${x}" y="20" width="5" height="18" rx="1" fill="${deep}"/>`));
      if (view !== 'back') p.push(`<circle cx="100" cy="29.5" r="2.8" fill="${stitch}"/>`);
    }

    const viewBox = view === 'detail' ? '40 12 120 140' : '0 0 200 260';
    const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
    return `<svg class="pants-svg ${className}" viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" ${a11y}>${p.join('')}</svg>`;
  };
})(window.IBS);
