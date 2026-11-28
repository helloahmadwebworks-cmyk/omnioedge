export interface HeroShaderHandle {
  setScroll: (progress: number) => void;
  destroy: () => void;
}

const VERTEX_SHADER = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_velocity;
uniform float u_scroll;
uniform int u_octaves;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 5; i++) {
    if (i >= u_octaves) break;
    value += amp * noise(p);
    p = rot * p * 2.02;
    amp *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec2 m = vec2(u_mouse.x * aspect, u_mouse.y);

  // Gravitational cursor lens distortion
  vec2 diff = p - m;
  float dist = length(diff);
  float ripple = exp(-dist * 3.4) * (0.14 + u_velocity * 0.18);
  vec2 warped = p - normalize(diff + 1e-4) * ripple * sin(dist * 14.0 - u_time * 2.4);

  // Flowing silk topography field
  float t = u_time * 0.16 + u_scroll * 1.4;
  float n1 = fbm(warped * 1.85 + vec2(t, -t * 0.6));
  float n2 = fbm(warped * 3.1 - vec2(n1 * 1.4, t * 0.8));
  float field = n1 * 0.65 + n2 * 0.35;

  // Sculpted warm alabaster base (#FAF8F5 -> #EFECE4)
  vec3 alabaster = vec3(0.980, 0.973, 0.961);
  vec3 pearlShade = vec3(0.925, 0.914, 0.890);
  vec3 col = mix(alabaster, pearlShade, smoothstep(0.28, 0.78, field));

  // Crisp contour filaments
  float contourFreq = 18.0;
  float band = abs(fract(field * contourFreq) - 0.5);
  float lineMask = 1.0 - smoothstep(0.012, 0.048, band);

  // Secondary emerald filament harmonic
  float band2 = abs(fract((field + 0.27) * 11.0) - 0.5);
  float emeraldMask = 1.0 - smoothstep(0.008, 0.032, band2);

  // Protect left headline readability while intensifying right sculpture stage
  float stageMask = smoothstep(0.18, 0.68, uv.x);
  float cursorBoost = exp(-dist * 2.6) * (0.55 + u_velocity * 0.6);

  vec3 ember = vec3(0.851, 0.306, 0.122);   // #D94E1F
  vec3 emerald = vec3(0.051, 0.431, 0.357); // #0D6E5B

  float emberStrength = lineMask * (0.14 + stageMask * 0.42 + cursorBoost * 0.48);
  float emeraldStrength = emeraldMask * (0.06 + stageMask * 0.22);

  col = mix(col, ember, clamp(emberStrength, 0.0, 0.85));
  col = mix(col, emerald, clamp(emeraldStrength, 0.0, 0.45));

  // Subtle soft vignette at bottom edge
  col = mix(col, alabaster, smoothstep(0.14, 0.0, uv.y) * 0.65);

  outColor = vec4(col, 1.0);
}
`;

export function mountHeroShader(canvas: HTMLCanvasElement): HeroShaderHandle {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    powerPreference: 'high-performance',
  });

  let scrollVal = 0;
  let rafId = 0;
  let isVisible = true;
  let destroyed = false;

  const mouse = { x: 0.72, y: 0.52, tx: 0.72, ty: 0.52, vel: 0 };
  let activeUntil = performance.now() + 2600;
  let canvasRect = canvas.getBoundingClientRect();

  const onPointerMove = (e: PointerEvent) => {
    if (!canvasRect.width || !canvasRect.height) return;
    const nx = (e.clientX - canvasRect.left) / canvasRect.width;
    const ny = 1 - (e.clientY - canvasRect.top) / canvasRect.height;
    const dx = nx - mouse.tx;
    const dy = ny - mouse.ty;
    mouse.vel = Math.min(1.5, mouse.vel + Math.hypot(dx, dy) * 6);
    mouse.tx = nx;
    mouse.ty = ny;
    activeUntil = performance.now() + 2400;
    if (!rafId && !reducedMotion && !destroyed) {
      rafId = requestAnimationFrame(render);
    }
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const observer = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible && !rafId && !reducedMotion && !destroyed) {
        activeUntil = performance.now() + 1800;
        rafId = requestAnimationFrame(render);
      }
    },
    { threshold: 0.02 }
  );
  observer.observe(canvas);

  // 2D Canvas fallback if WebGL2 is unavailable
  if (!gl) {
    const ctx2d = canvas.getContext('2d');
    const drawFallback = () => {
      if (!ctx2d || destroyed) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = (canvas.width = Math.floor(canvas.clientWidth * dpr));
      const h = (canvas.height = Math.floor(canvas.clientHeight * dpr));
      ctx2d.fillStyle = '#FAF8F5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(217, 78, 31, 0.22)';
      ctx2d.lineWidth = 1.25 * dpr;
      for (let i = 0; i < 14; i++) {
        ctx2d.beginPath();
        for (let x = w * 0.25; x <= w; x += 24) {
          const y =
            h * (0.15 + i * 0.055) +
            Math.sin(x * 0.004 + i * 0.6) * 28 * dpr;
          if (x === w * 0.25) ctx2d.moveTo(x, y);
          else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
      }
    };
    drawFallback();
    window.addEventListener('resize', drawFallback, { passive: true });
    return {
      setScroll: (p) => {
        scrollVal = p;
      },
      destroy: () => {
        destroyed = true;
        observer.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', drawFallback);
      },
    };
  }

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };

  const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram()!;
  if (vs && fs) {
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
  }
  gl.useProgram(program);

  const quad = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, 'u_res');
  const uTime = gl.getUniformLocation(program, 'u_time');
  const uMouse = gl.getUniformLocation(program, 'u_mouse');
  const uVelocity = gl.getUniformLocation(program, 'u_velocity');
  const uScroll = gl.getUniformLocation(program, 'u_scroll');
  const uOctaves = gl.getUniformLocation(program, 'u_octaves');

  const isConstrainedDevice = () =>
    window.innerWidth < 768 ||
    (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4);

  const resize = () => {
    if (destroyed) return;
    canvasRect = canvas.getBoundingClientRect();
    // Cap soft silk shader at 0.85x-1.0x CSS pixel resolution to slash desktop & mobile GPU fragment load with identical visual smoothness
    const dpr = isConstrainedDevice() ? 0.85 : Math.min(window.devicePixelRatio || 1, 1.0);
    const width = Math.max(1, Math.floor(canvasRect.width * dpr));
    const height = Math.max(1, Math.floor(canvasRect.height * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    activeUntil = performance.now() + 1000;
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const start = performance.now();
  let lastDraw = 0;
  function render(now: number) {
    if (destroyed) {
      rafId = 0;
      return;
    }
    const constrained = isConstrainedDevice();
    const minFrameMs = constrained ? 33.3 : 0;
    if (isVisible && (!constrained || now - lastDraw >= minFrameMs || lastDraw === 0)) {
      lastDraw = now;
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      mouse.vel *= 0.92;

      const elapsed = reducedMotion ? 1.2 : (now - start) * 0.001;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uVelocity, mouse.vel);
      gl.uniform1f(uScroll, scrollVal);
      if (uOctaves) gl.uniform1i(uOctaves, constrained ? 3 : 5);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    if (!reducedMotion && (now < activeUntil || mouse.vel > 0.02)) {
      rafId = requestAnimationFrame(render);
    } else {
      rafId = 0;
    }
  }

  // Paint first frame after initial layout settles to keep main thread crisp during FCP/LCP
  rafId = requestAnimationFrame(render);

  return {
    setScroll: (p: number) => {
      scrollVal = p;
      activeUntil = performance.now() + 1500;
      if (reducedMotion || !rafId) render(performance.now());
    },
    destroy: () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', resize);
      gl.deleteBuffer(vbo);
      gl.deleteProgram(program);
    },
  };
}
