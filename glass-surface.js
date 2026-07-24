// ───────────────────────────────────────────────────────────────────────────
// glass-surface.js — liquid-glass SVG displacement filter (React Bits
// "GlassSurface"), ported to this app's no-bundler convention and retrofitted
// directly onto the existing .card-rim cards. Defines window.GlassSurfaceAttach.
// Edit THIS file directly — nothing here is generated.
//
// Why a retrofit instead of the <GlassSurface> wrapper component: the real
// component owns its own outer box (fixed children, centered flex layout) and
// would require restructuring every card call site in app.jsx (~12 of them,
// each with different padding/children). Instead this exposes a single
// GlassSurfaceAttach(el, opts) function used as a callback ref
// (ref={glassAttach}) on each existing .card-rim div — it builds the same SVG
// filter graph as the upstream component and points the element's own
// backdrop-filter at it, leaving the card's existing DOM/content untouched.
// See dashboard.css "GlassSurface retrofit on .card-rim" for the CSS half
// (the backdrop-filter override needs !important to beat the inline
// backdropFilter React sets via card()/fCard()/PCARD on every re-render).
// ───────────────────────────────────────────────────────────────────────────
(function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  let seq = 0;

  function buildChannel(filterEl, resultName, colorResultName, matrixValues) {
    const disp = document.createElementNS(SVG_NS, 'feDisplacementMap');
    disp.setAttribute('in', 'SourceGraphic');
    disp.setAttribute('in2', 'map');
    disp.setAttribute('result', resultName);
    const cm = document.createElementNS(SVG_NS, 'feColorMatrix');
    cm.setAttribute('in', resultName);
    cm.setAttribute('type', 'matrix');
    cm.setAttribute('values', matrixValues);
    cm.setAttribute('result', colorResultName);
    filterEl.appendChild(disp);
    filterEl.appendChild(cm);
    return disp;
  }

  function GlassSurfaceAttach(el, opts) {
    if (!el || el.__glassAttached) return;
    el.__glassAttached = true;
    opts = opts || {};

    const borderRadius = opts.borderRadius !== undefined ? opts.borderRadius : 20;
    const borderWidth = opts.borderWidth !== undefined ? opts.borderWidth : 0.07;
    const brightness = opts.brightness !== undefined ? opts.brightness : 50;
    const opacity = opts.opacity !== undefined ? opts.opacity : 0.93;
    const blur = opts.blur !== undefined ? opts.blur : 11;
    const displace = opts.displace !== undefined ? opts.displace : 0.5;
    const saturation = opts.saturation !== undefined ? opts.saturation : 1.4;
    const distortionScale = opts.distortionScale !== undefined ? opts.distortionScale : -180;
    const redOffset = opts.redOffset !== undefined ? opts.redOffset : 0;
    const greenOffset = opts.greenOffset !== undefined ? opts.greenOffset : 10;
    const blueOffset = opts.blueOffset !== undefined ? opts.blueOffset : 20;
    const mixBlendMode = opts.mixBlendMode !== undefined ? opts.mixBlendMode : 'difference';

    seq++;
    const filterId = 'glass-filter-' + seq;
    const redGradId = 'glass-red-' + seq;
    const blueGradId = 'glass-blue-' + seq;

    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'glass-surface__filter');
    const defs = document.createElementNS(SVG_NS, 'defs');
    const filter = document.createElementNS(SVG_NS, 'filter');
    filter.setAttribute('id', filterId);
    filter.setAttribute('color-interpolation-filters', 'sRGB');
    filter.setAttribute('x', '0%');
    filter.setAttribute('y', '0%');
    filter.setAttribute('width', '100%');
    filter.setAttribute('height', '100%');

    const feImage = document.createElementNS(SVG_NS, 'feImage');
    feImage.setAttribute('x', '0');
    feImage.setAttribute('y', '0');
    feImage.setAttribute('width', '100%');
    feImage.setAttribute('height', '100%');
    feImage.setAttribute('preserveAspectRatio', 'none');
    feImage.setAttribute('result', 'map');
    filter.appendChild(feImage);

    const redDisp = buildChannel(filter, 'dispRed', 'red', '1 0 0 0 0\n0 0 0 0 0\n0 0 0 0 0\n0 0 0 1 0');
    const greenDisp = buildChannel(filter, 'dispGreen', 'green', '0 0 0 0 0\n0 1 0 0 0\n0 0 0 0 0\n0 0 0 1 0');
    const blueDisp = buildChannel(filter, 'dispBlue', 'blue', '0 0 0 0 0\n0 0 0 0 0\n0 0 1 0 0\n0 0 0 1 0');

    const blendRG = document.createElementNS(SVG_NS, 'feBlend');
    blendRG.setAttribute('in', 'red');
    blendRG.setAttribute('in2', 'green');
    blendRG.setAttribute('mode', 'screen');
    blendRG.setAttribute('result', 'rg');
    const blendOut = document.createElementNS(SVG_NS, 'feBlend');
    blendOut.setAttribute('in', 'rg');
    blendOut.setAttribute('in2', 'blue');
    blendOut.setAttribute('mode', 'screen');
    blendOut.setAttribute('result', 'output');
    const gaussianBlur = document.createElementNS(SVG_NS, 'feGaussianBlur');
    gaussianBlur.setAttribute('in', 'output');
    gaussianBlur.setAttribute('stdDeviation', String(displace));

    filter.appendChild(blendRG);
    filter.appendChild(blendOut);
    filter.appendChild(gaussianBlur);
    defs.appendChild(filter);
    svg.appendChild(defs);
    el.insertBefore(svg, el.firstChild);

    [redDisp, greenDisp, blueDisp].forEach(function (d, i) {
      const offset = [redOffset, greenOffset, blueOffset][i];
      d.setAttribute('scale', String(distortionScale + offset));
      d.setAttribute('xChannelSelector', 'R');
      d.setAttribute('yChannelSelector', 'G');
    });

    function update() {
      const rect = el.getBoundingClientRect();
      const w = rect.width || 400;
      const h = rect.height || 120;
      const edgeSize = Math.min(w, h) * (borderWidth * 0.5);
      const svgContent =
        '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
        '<defs>' +
        '<linearGradient id="' + redGradId + '" x1="100%" y1="0%" x2="0%" y2="0%">' +
        '<stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="red"/></linearGradient>' +
        '<linearGradient id="' + blueGradId + '" x1="0%" y1="0%" x2="0%" y2="100%">' +
        '<stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="blue"/></linearGradient>' +
        '</defs>' +
        '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="black"></rect>' +
        '<rect x="0" y="0" width="' + w + '" height="' + h + '" rx="' + borderRadius + '" fill="url(#' + redGradId + ')" />' +
        '<rect x="0" y="0" width="' + w + '" height="' + h + '" rx="' + borderRadius + '" fill="url(#' + blueGradId + ')" style="mix-blend-mode: ' + mixBlendMode + '" />' +
        '<rect x="' + edgeSize + '" y="' + edgeSize + '" width="' + (w - edgeSize * 2) + '" height="' + (h - edgeSize * 2) + '" rx="' + borderRadius + '" fill="hsl(0 0% ' + brightness + '% / ' + opacity + ')" style="filter:blur(' + blur + 'px)" />' +
        '</svg>';
      feImage.setAttribute('href', 'data:image/svg+xml,' + encodeURIComponent(svgContent));
    }
    update();

    const ro = new ResizeObserver(function () { update(); });
    ro.observe(el);

    el.classList.add('glass-surface--svg');
    el.style.setProperty('--filter-id', 'url(#' + filterId + ')');
    el.style.setProperty('--glass-saturation', String(saturation));
  }

  window.GlassSurfaceAttach = GlassSurfaceAttach;
})();
