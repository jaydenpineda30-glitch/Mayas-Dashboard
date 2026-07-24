// ───────────────────────────────────────────────────────────────────────────
// light-pillar.js — animated WebGL background pillar (React Bits "LightPillar",
// ported to this app's no-bundler convention). Defines window.LightPillar.
// Edit THIS file directly — nothing here is generated.
//
// Why not `import ... from 'three'`: this app has no bundler (app.jsx is
// Babel-transpiled straight to a <script> global by build.js, no module
// resolution). three.js is loaded on demand from a CDN as a native ES module
// via dynamic import(), which works fine from a classic script — it just
// can't be a bare specifier, so the full CDN URL is used instead.
// ───────────────────────────────────────────────────────────────────────────
(function () {
  const THREE_CDN_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

  function loadThree() {
    if (window.THREE) return Promise.resolve(window.THREE);
    if (!window.__threePillarLoad) {
      window.__threePillarLoad = import(THREE_CDN_URL).then(function (mod) {
        window.THREE = mod;
        return mod;
      });
    }
    return window.__threePillarLoad;
  }

  function parseColor(THREE, hex) {
    const c = new THREE.Color(hex);
    return new THREE.Vector3(c.r, c.g, c.b);
  }

  function LightPillar(props) {
    const topColor = props.topColor !== undefined ? props.topColor : '#5227FF';
    const bottomColor = props.bottomColor !== undefined ? props.bottomColor : '#FF9FFC';
    const intensity = props.intensity !== undefined ? props.intensity : 1.0;
    const rotationSpeed = props.rotationSpeed !== undefined ? props.rotationSpeed : 0.3;
    const interactive = props.interactive !== undefined ? props.interactive : false;
    const className = props.className !== undefined ? props.className : '';
    const glowAmount = props.glowAmount !== undefined ? props.glowAmount : 0.005;
    const pillarWidth = props.pillarWidth !== undefined ? props.pillarWidth : 3.0;
    const pillarHeight = props.pillarHeight !== undefined ? props.pillarHeight : 0.4;
    const noiseIntensity = props.noiseIntensity !== undefined ? props.noiseIntensity : 0.5;
    const mixBlendMode = props.mixBlendMode !== undefined ? props.mixBlendMode : 'screen';
    const pillarRotation = props.pillarRotation !== undefined ? props.pillarRotation : 0;
    const quality = props.quality !== undefined ? props.quality : 'high';

    const containerRef = React.useRef(null);
    const rafRef = React.useRef(null);
    const rendererRef = React.useRef(null);
    const materialRef = React.useRef(null);
    const sceneRef = React.useRef(null);
    const cameraRef = React.useRef(null);
    const geometryRef = React.useRef(null);
    const mouseRef = React.useRef({ x: 0, y: 0, set: function (x, y) { this.x = x; this.y = y; } });
    const timeRef = React.useRef(0);
    const rotationSpeedRef = React.useRef(rotationSpeed);
    const [webGLSupported, setWebGLSupported] = React.useState(true);

    React.useEffect(function () {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebGLSupported(false);
    }, []);

    React.useEffect(function () {
      if (!containerRef.current || !webGLSupported) return;

      const container = containerRef.current;
      let cancelled = false;
      let teardown = null;

      loadThree().then(function (THREE) {
        if (cancelled || !containerRef.current) return;

        mouseRef.current = new THREE.Vector2(0, 0);

        const width = container.clientWidth;
        const height = container.clientHeight;

        const scene = new THREE.Scene();
        sceneRef.current = scene;
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        cameraRef.current = camera;

        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        const isLowEndDevice = isMobile || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);

        let effectiveQuality = quality;
        if (isLowEndDevice && quality === 'high') effectiveQuality = 'medium';
        if (isMobile && quality !== 'low') effectiveQuality = 'low';

        const qualitySettings = {
          low: { iterations: 24, waveIterations: 1, pixelRatio: 0.5, precision: 'mediump', stepMultiplier: 1.5 },
          medium: { iterations: 40, waveIterations: 2, pixelRatio: 0.65, precision: 'mediump', stepMultiplier: 1.2 },
          high: {
            iterations: 80,
            waveIterations: 4,
            pixelRatio: Math.min(window.devicePixelRatio, 2),
            precision: 'highp',
            stepMultiplier: 1.0
          }
        };

        const settings = qualitySettings[effectiveQuality] || qualitySettings.medium;

        let renderer;
        try {
          renderer = new THREE.WebGLRenderer({
            antialias: false,
            alpha: true,
            powerPreference: effectiveQuality === 'high' ? 'high-performance' : 'low-power',
            precision: settings.precision,
            stencil: false,
            depth: false
          });
        } catch (error) {
          setWebGLSupported(false);
          return;
        }

        renderer.setSize(width, height);
        renderer.setPixelRatio(settings.pixelRatio);
        container.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        const vertexShader =
          'varying vec2 vUv;\n' +
          'void main() {\n' +
          '  vUv = uv;\n' +
          '  gl_Position = vec4(position, 1.0);\n' +
          '}\n';

        const fragmentShader =
          'precision ' + settings.precision + ' float;\n' +
          'uniform float uTime;\n' +
          'uniform vec2 uResolution;\n' +
          'uniform vec2 uMouse;\n' +
          'uniform vec3 uTopColor;\n' +
          'uniform vec3 uBottomColor;\n' +
          'uniform float uIntensity;\n' +
          'uniform bool uInteractive;\n' +
          'uniform float uGlowAmount;\n' +
          'uniform float uPillarWidth;\n' +
          'uniform float uPillarHeight;\n' +
          'uniform float uNoiseIntensity;\n' +
          'uniform float uRotCos;\n' +
          'uniform float uRotSin;\n' +
          'uniform float uPillarRotCos;\n' +
          'uniform float uPillarRotSin;\n' +
          'uniform float uWaveSin;\n' +
          'uniform float uWaveCos;\n' +
          'varying vec2 vUv;\n' +
          'const float STEP_MULT = ' + settings.stepMultiplier.toFixed(1) + ';\n' +
          'const int MAX_ITER = ' + settings.iterations + ';\n' +
          'const int WAVE_ITER = ' + settings.waveIterations + ';\n' +
          'void main() {\n' +
          '  vec2 uv = (vUv * 2.0 - 1.0) * vec2(uResolution.x / uResolution.y, 1.0);\n' +
          '  uv = vec2(uPillarRotCos * uv.x - uPillarRotSin * uv.y, uPillarRotSin * uv.x + uPillarRotCos * uv.y);\n' +
          '  vec3 ro = vec3(0.0, 0.0, -10.0);\n' +
          '  vec3 rd = normalize(vec3(uv, 1.0));\n' +
          '  float rotC = uRotCos;\n' +
          '  float rotS = uRotSin;\n' +
          '  if(uInteractive && (uMouse.x != 0.0 || uMouse.y != 0.0)) {\n' +
          '    float a = uMouse.x * 6.283185;\n' +
          '    rotC = cos(a);\n' +
          '    rotS = sin(a);\n' +
          '  }\n' +
          '  vec3 col = vec3(0.0);\n' +
          '  float t = 0.1;\n' +
          '  for(int i = 0; i < MAX_ITER; i++) {\n' +
          '    vec3 p = ro + rd * t;\n' +
          '    p.xz = vec2(rotC * p.x - rotS * p.z, rotS * p.x + rotC * p.z);\n' +
          '    vec3 q = p;\n' +
          '    q.y = p.y * uPillarHeight + uTime;\n' +
          '    float freq = 1.0;\n' +
          '    float amp = 1.0;\n' +
          '    for(int j = 0; j < WAVE_ITER; j++) {\n' +
          '      q.xz = vec2(uWaveCos * q.x - uWaveSin * q.z, uWaveSin * q.x + uWaveCos * q.z);\n' +
          '      q += cos(q.zxy * freq - uTime * float(j) * 2.0) * amp;\n' +
          '      freq *= 2.0;\n' +
          '      amp *= 0.5;\n' +
          '    }\n' +
          '    float d = length(cos(q.xz)) - 0.2;\n' +
          '    float bound = length(p.xz) - uPillarWidth;\n' +
          '    float k = 4.0;\n' +
          '    float h = max(k - abs(d - bound), 0.0);\n' +
          '    d = max(d, bound) + h * h * 0.0625 / k;\n' +
          '    d = abs(d) * 0.15 + 0.01;\n' +
          '    float grad = clamp((15.0 - p.y) / 30.0, 0.0, 1.0);\n' +
          '    col += mix(uBottomColor, uTopColor, grad) / d;\n' +
          '    t += d * STEP_MULT;\n' +
          '    if(t > 50.0) break;\n' +
          '  }\n' +
          '  float widthNorm = uPillarWidth / 3.0;\n' +
          '  col = tanh(col * uGlowAmount / widthNorm);\n' +
          '  col -= fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) / 15.0 * uNoiseIntensity;\n' +
          '  gl_FragColor = vec4(col * uIntensity, 1.0);\n' +
          '}\n';

        const pillarRotRad = (pillarRotation * Math.PI) / 180;
        const waveSin = Math.sin(0.4);
        const waveCos = Math.cos(0.4);

        const material = new THREE.ShaderMaterial({
          vertexShader: vertexShader,
          fragmentShader: fragmentShader,
          uniforms: {
            uTime: { value: 0 },
            uResolution: { value: new THREE.Vector2(width, height) },
            uMouse: { value: mouseRef.current },
            uTopColor: { value: parseColor(THREE, topColor) },
            uBottomColor: { value: parseColor(THREE, bottomColor) },
            uIntensity: { value: intensity },
            uInteractive: { value: interactive },
            uGlowAmount: { value: glowAmount },
            uPillarWidth: { value: pillarWidth },
            uPillarHeight: { value: pillarHeight },
            uNoiseIntensity: { value: noiseIntensity },
            uRotCos: { value: 1.0 },
            uRotSin: { value: 0.0 },
            uPillarRotCos: { value: Math.cos(pillarRotRad) },
            uPillarRotSin: { value: Math.sin(pillarRotRad) },
            uWaveSin: { value: waveSin },
            uWaveCos: { value: waveCos }
          },
          transparent: true,
          depthWrite: false,
          depthTest: false
        });
        materialRef.current = material;

        const geometry = new THREE.PlaneGeometry(2, 2);
        geometryRef.current = geometry;
        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        let mouseMoveTimeout = null;
        function handleMouseMove(event) {
          if (!interactive) return;
          if (mouseMoveTimeout) return;
          mouseMoveTimeout = window.setTimeout(function () {
            mouseMoveTimeout = null;
          }, 16);
          const rect = container.getBoundingClientRect();
          const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
          const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
          mouseRef.current.set(x, y);
        }

        if (interactive) {
          container.addEventListener('mousemove', handleMouseMove, { passive: true });
        }

        let lastTime = performance.now();
        const targetFPS = effectiveQuality === 'low' ? 30 : 60;
        const frameTime = 1000 / targetFPS;

        function animate(currentTime) {
          if (!materialRef.current || !rendererRef.current || !sceneRef.current || !cameraRef.current) return;
          const deltaTime = currentTime - lastTime;
          if (deltaTime >= frameTime) {
            timeRef.current += 0.016 * rotationSpeedRef.current;
            const t = timeRef.current;
            materialRef.current.uniforms.uTime.value = t;
            materialRef.current.uniforms.uRotCos.value = Math.cos(t * 0.3);
            materialRef.current.uniforms.uRotSin.value = Math.sin(t * 0.3);
            rendererRef.current.render(sceneRef.current, cameraRef.current);
            lastTime = currentTime - (deltaTime % frameTime);
          }
          rafRef.current = requestAnimationFrame(animate);
        }
        rafRef.current = requestAnimationFrame(animate);

        let resizeTimeout = null;
        function handleResize() {
          if (resizeTimeout) clearTimeout(resizeTimeout);
          resizeTimeout = window.setTimeout(function () {
            if (!rendererRef.current || !materialRef.current || !containerRef.current) return;
            const newWidth = containerRef.current.clientWidth;
            const newHeight = containerRef.current.clientHeight;
            rendererRef.current.setSize(newWidth, newHeight);
            materialRef.current.uniforms.uResolution.value.set(newWidth, newHeight);
          }, 150);
        }
        window.addEventListener('resize', handleResize, { passive: true });

        teardown = function () {
          window.removeEventListener('resize', handleResize);
          if (interactive) container.removeEventListener('mousemove', handleMouseMove);
          if (rafRef.current) cancelAnimationFrame(rafRef.current);
          if (rendererRef.current) {
            rendererRef.current.dispose();
            rendererRef.current.forceContextLoss();
            if (container.contains(rendererRef.current.domElement)) {
              container.removeChild(rendererRef.current.domElement);
            }
          }
          if (materialRef.current) materialRef.current.dispose();
          if (geometryRef.current) geometryRef.current.dispose();
          rendererRef.current = null;
          materialRef.current = null;
          sceneRef.current = null;
          cameraRef.current = null;
          geometryRef.current = null;
          rafRef.current = null;
        };
      }).catch(function (err) {
        console.error('[LightPillar] failed to load three.js', err);
        if (!cancelled) setWebGLSupported(false);
      });

      return function () {
        cancelled = true;
        if (teardown) teardown();
      };
    }, [webGLSupported, quality]);

    React.useEffect(function () {
      rotationSpeedRef.current = rotationSpeed;
    }, [rotationSpeed]);

    React.useEffect(function () {
      if (!materialRef.current || !window.THREE) return;
      materialRef.current.uniforms.uTopColor.value = parseColor(window.THREE, topColor);
    }, [topColor]);

    React.useEffect(function () {
      if (!materialRef.current || !window.THREE) return;
      materialRef.current.uniforms.uBottomColor.value = parseColor(window.THREE, bottomColor);
    }, [bottomColor]);

    React.useEffect(function () {
      if (!materialRef.current) return;
      materialRef.current.uniforms.uIntensity.value = intensity;
    }, [intensity]);

    React.useEffect(function () {
      if (!materialRef.current) return;
      materialRef.current.uniforms.uInteractive.value = interactive;
    }, [interactive]);

    React.useEffect(function () {
      if (!materialRef.current) return;
      materialRef.current.uniforms.uGlowAmount.value = glowAmount;
    }, [glowAmount]);

    React.useEffect(function () {
      if (!materialRef.current) return;
      materialRef.current.uniforms.uPillarWidth.value = pillarWidth;
    }, [pillarWidth]);

    React.useEffect(function () {
      if (!materialRef.current) return;
      materialRef.current.uniforms.uPillarHeight.value = pillarHeight;
    }, [pillarHeight]);

    React.useEffect(function () {
      if (!materialRef.current) return;
      materialRef.current.uniforms.uNoiseIntensity.value = noiseIntensity;
    }, [noiseIntensity]);

    React.useEffect(function () {
      if (!materialRef.current) return;
      const pillarRotRad = (pillarRotation * Math.PI) / 180;
      materialRef.current.uniforms.uPillarRotCos.value = Math.cos(pillarRotRad);
      materialRef.current.uniforms.uPillarRotSin.value = Math.sin(pillarRotRad);
    }, [pillarRotation]);

    if (!webGLSupported) {
      return React.createElement('div', {
        className: 'light-pillar-fallback ' + className,
        style: { mixBlendMode: mixBlendMode }
      }, 'WebGL not supported');
    }

    return React.createElement('div', {
      ref: containerRef,
      className: 'light-pillar-container ' + className,
      style: { mixBlendMode: mixBlendMode }
    });
  }

  window.LightPillar = LightPillar;
})();
