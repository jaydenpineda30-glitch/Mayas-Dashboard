// ───────────────────────────────────────────────────────────────────────────
// border-glow.js — pointer-tracking directional border glow (React Bits
// "BorderGlow"), ported to this app's no-bundler convention. Defines
// window.BorderGlow. Edit THIS file directly — nothing here is generated.
//
// CSS lives in dashboard.css under "BorderGlow component (border-glow.js)" —
// kept as its own `.border-glow-card` namespace so it doesn't collide with
// this app's existing `.card-rim` hover-spotlight system (see the separate
// card-rim glow retrofit further down in dashboard.css for how the *existing*
// dashboard cards got a version of this same interaction language).
// ───────────────────────────────────────────────────────────────────────────
(function () {
  function parseHSL(hslStr) {
    const match = hslStr.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
    if (!match) return { h: 40, s: 80, l: 80 };
    return { h: parseFloat(match[1]), s: parseFloat(match[2]), l: parseFloat(match[3]) };
  }

  function buildGlowVars(glowColor, intensity) {
    const parsed = parseHSL(glowColor);
    const base = parsed.h + 'deg ' + parsed.s + '% ' + parsed.l + '%';
    const opacities = [100, 60, 50, 40, 30, 20, 10];
    const keys = ['', '-60', '-50', '-40', '-30', '-20', '-10'];
    const vars = {};
    for (let i = 0; i < opacities.length; i++) {
      vars['--glow-color' + keys[i]] = 'hsl(' + base + ' / ' + Math.min(opacities[i] * intensity, 100) + '%)';
    }
    return vars;
  }

  const GRADIENT_POSITIONS = ['80% 55%', '69% 34%', '8% 6%', '41% 38%', '86% 85%', '82% 18%', '51% 4%'];
  const GRADIENT_KEYS = [
    '--gradient-one', '--gradient-two', '--gradient-three', '--gradient-four',
    '--gradient-five', '--gradient-six', '--gradient-seven'
  ];
  const COLOR_MAP = [0, 1, 2, 0, 1, 2, 1];

  function buildGradientVars(colors) {
    const vars = {};
    for (let i = 0; i < 7; i++) {
      const c = colors[Math.min(COLOR_MAP[i], colors.length - 1)];
      vars[GRADIENT_KEYS[i]] = 'radial-gradient(at ' + GRADIENT_POSITIONS[i] + ', ' + c + ' 0px, transparent 50%)';
    }
    vars['--gradient-base'] = 'linear-gradient(' + colors[0] + ' 0 100%)';
    return vars;
  }

  function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }
  function easeInCubic(x) { return x * x * x; }

  function animateValue(opts) {
    const start = opts.start !== undefined ? opts.start : 0;
    const end = opts.end !== undefined ? opts.end : 100;
    const duration = opts.duration !== undefined ? opts.duration : 1000;
    const delay = opts.delay !== undefined ? opts.delay : 0;
    const ease = opts.ease || easeOutCubic;
    const onUpdate = opts.onUpdate;
    const onEnd = opts.onEnd;
    const t0 = performance.now() + delay;
    function tick() {
      const elapsed = performance.now() - t0;
      const t = Math.min(elapsed / duration, 1);
      onUpdate(start + (end - start) * ease(t));
      if (t < 1) requestAnimationFrame(tick);
      else if (onEnd) onEnd();
    }
    setTimeout(function () { requestAnimationFrame(tick); }, delay);
  }

  function BorderGlow(props) {
    props = props || {};
    const children = props.children;
    const className = props.className !== undefined ? props.className : '';
    const edgeSensitivity = props.edgeSensitivity !== undefined ? props.edgeSensitivity : 30;
    const glowColor = props.glowColor !== undefined ? props.glowColor : '40 80 80';
    const backgroundColor = props.backgroundColor !== undefined ? props.backgroundColor : '#120F17';
    const borderRadius = props.borderRadius !== undefined ? props.borderRadius : 28;
    const glowRadius = props.glowRadius !== undefined ? props.glowRadius : 40;
    const glowIntensity = props.glowIntensity !== undefined ? props.glowIntensity : 1.0;
    const coneSpread = props.coneSpread !== undefined ? props.coneSpread : 25;
    const animated = props.animated !== undefined ? props.animated : false;
    const colors = props.colors !== undefined ? props.colors : ['#c084fc', '#f472b6', '#38bdf8'];
    const fillOpacity = props.fillOpacity !== undefined ? props.fillOpacity : 0.5;

    const cardRef = React.useRef(null);

    const getCenterOfElement = React.useCallback(function (el) {
      const rect = el.getBoundingClientRect();
      return [rect.width / 2, rect.height / 2];
    }, []);

    const getEdgeProximity = React.useCallback(function (el, x, y) {
      const c = getCenterOfElement(el);
      const cx = c[0], cy = c[1];
      const dx = x - cx;
      const dy = y - cy;
      let kx = Infinity;
      let ky = Infinity;
      if (dx !== 0) kx = cx / Math.abs(dx);
      if (dy !== 0) ky = cy / Math.abs(dy);
      return Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
    }, [getCenterOfElement]);

    const getCursorAngle = React.useCallback(function (el, x, y) {
      const c = getCenterOfElement(el);
      const cx = c[0], cy = c[1];
      const dx = x - cx;
      const dy = y - cy;
      if (dx === 0 && dy === 0) return 0;
      const radians = Math.atan2(dy, dx);
      let degrees = radians * (180 / Math.PI) + 90;
      if (degrees < 0) degrees += 360;
      return degrees;
    }, [getCenterOfElement]);

    const handlePointerMove = React.useCallback(function (e) {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const edge = getEdgeProximity(card, x, y);
      const angle = getCursorAngle(card, x, y);
      card.style.setProperty('--edge-proximity', (edge * 100).toFixed(3));
      card.style.setProperty('--cursor-angle', angle.toFixed(3) + 'deg');
    }, [getEdgeProximity, getCursorAngle]);

    React.useEffect(function () {
      if (!animated || !cardRef.current) return;
      const card = cardRef.current;
      const angleStart = 110;
      const angleEnd = 465;
      card.classList.add('sweep-active');
      card.style.setProperty('--cursor-angle', angleStart + 'deg');

      animateValue({ duration: 500, onUpdate: function (v) { card.style.setProperty('--edge-proximity', v); } });
      animateValue({
        ease: easeInCubic, duration: 1500, end: 50,
        onUpdate: function (v) { card.style.setProperty('--cursor-angle', ((angleEnd - angleStart) * (v / 100) + angleStart) + 'deg'); }
      });
      animateValue({
        ease: easeOutCubic, delay: 1500, duration: 2250, start: 50, end: 100,
        onUpdate: function (v) { card.style.setProperty('--cursor-angle', ((angleEnd - angleStart) * (v / 100) + angleStart) + 'deg'); }
      });
      animateValue({
        ease: easeInCubic, delay: 2500, duration: 1500, start: 100, end: 0,
        onUpdate: function (v) { card.style.setProperty('--edge-proximity', v); },
        onEnd: function () { card.classList.remove('sweep-active'); }
      });
    }, [animated]);

    const glowVars = buildGlowVars(glowColor, glowIntensity);
    const style = Object.assign(
      {
        '--card-bg': backgroundColor,
        '--edge-sensitivity': edgeSensitivity,
        '--border-radius': borderRadius + 'px',
        '--glow-padding': glowRadius + 'px',
        '--cone-spread': coneSpread,
        '--fill-opacity': fillOpacity
      },
      glowVars,
      buildGradientVars(colors)
    );

    return React.createElement(
      'div',
      { ref: cardRef, onPointerMove: handlePointerMove, className: 'border-glow-card ' + className, style: style },
      React.createElement('span', { className: 'edge-light' }),
      React.createElement('div', { className: 'border-glow-inner' }, children)
    );
  }

  window.BorderGlow = BorderGlow;
})();
