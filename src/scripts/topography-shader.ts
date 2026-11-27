// Dramatic High-Contrast WebGL2 GLSL Commercial Topography Shader with 2D Fallback

const VERTEX_SHADER = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform vec2 u_res;
uniform vec2 u_mouse;
uniform float u_velocity;
uniform float u_time;
uniform float u_scroll;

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
  float v = 0.0;
  float a = 0.52;
  mat2 rot = mat2(0.82, 0.57, -0.57, 0.82);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.05 + vec2(2.3, 7.1);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
  vec2 st = (v_uv - 0.5) * aspect;
  vec2 mousePos = (u_mouse - 0.5) * aspect;

  // Dramatic gravitational cursor ripple & vortex bend
  vec2 toMouse = st - mousePos;
  float dist = length(toMouse);
  float ripple = sin(dist * 16.0 - u_time * 3.0) * exp(-dist * 3.2) * (0.04 + u_velocity * 0.09);
  float lensPull = exp(-dist * dist * 5.5) * (0.14 + u_velocity * 0.24);
  vec2 warpedSt = st - toMouse * lensPull + normalize(toMouse + 0.0001) * ripple;

  // Deep sculptural ridge terrain
  vec2 q = warpedSt * 2.35 + vec2(u_time * 0.075, -u_time * 0.055 + u_scroll * 0.45);
  float baseField = fbm(q);
  float ridge = fbm(q + vec2(baseField * 1.65, -baseField * 1.25));
  float elevation = ridge + exp(-dist * dist * 4.5) * (0.28 + u_velocity * 0.16);

  // Crisp high-frequency wireframe filaments
  float freq = 22.0;
  float contours = abs(fract(elevation * freq) - 0.5);
  float thinFilament = smoothstep(0.085, 0.012, contours);

  // Luminous Deep Ember iso-contour crests (every 3rd peak)
  float crest = abs(fract(elevation * (freq * 0.333)) - 0.5);
  float emberCrest = smoothstep(0.075, 0.008, crest);

  // Palette colors
  vec3 obsidian = vec3(0.043, 0.051, 0.055);     // #0B0D0E
  vec3 slateRidge = vec3(0.118, 0.133, 0.149);   // #1E2226
  vec3 deepEmber = vec3(0.851, 0.306, 0.122);    // #D94E1F
  vec3 emberBright = vec3(1.0, 0.48, 0.24);
  vec3 mist = vec3(0.965, 0.957, 0.937);

  vec3 col = mix(obsidian, slateRidge * 1.25, smoothstep(0.24, 0.82, elevation));

  // Fine silvery slate filaments
  col = mix(col, mix(slateRidge * 2.1, mist, 0.22), thinFilament * 0.55);

  // Dramatic Deep Ember luminous contour lines intensifying near pointer & scroll velocity
  float proximityEnergy = exp(-dist * dist * 3.8) * (0.95 + u_velocity * 0.85);
  vec3 filamentColor = mix(deepEmber, emberBright, clamp(proximityEnergy * 0.6, 0.0, 1.0));
  col = mix(col, filamentColor, clamp(emberCrest * (0.72 + proximityEnergy), 0.0, 1.0));

  // Subtle ambient cursor radial aura
  col += deepEmber * exp(-dist * dist * 6.5) * (0.12 + u_velocity * 0.18);

  // Architectural coordinate grid hairline
  vec2 grid = abs(fract(st * 3.5) - 0.5);
  float gridLine = smoothstep(0.012, 0.0, min(grid.x, grid.y));
  col += mist * gridLine * 0.028;

  // Editorial vignette keeping left copy zone ultra-crisp
  float leftLegibility = smoothstep(0.0, 0.62, v_uv.x);
  float edgeVignette = smoothstep(1.05, 0.25, length(v_uv - 0.5));
  col = mix(obsidian, col, (0.58 + leftLegibility * 0.42) * (0.62 + edgeVignette * 0.38));

  outColor = vec4(col, 1.0);
}`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function mount2DFallback(canvas: HTMLCanvasElement, reducedMotion: boolean): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  let rafId = 0;
  let targetX = 0.6;
  let targetY = 0.5;
  let curX = 0.6;
  let curY = 0.5;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const onMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
  };

  canvas.parentElement?.addEventListener('pointermove', onMove);
  window.addEventListener('resize', resize, { passive: true });

  const draw = (ms: number) => {
    const t = ms * 0.00055;
    curX += (targetX - curX) * 0.07;
    curY += (targetY - curY) * 0.07;
    const w = canvas.clientWidth || 1200;
    const h = canvas.clientHeight || 800;
    ctx.fillStyle = '#0B0D0E';
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 20; i++) {
      const p = i / 19;
      const baseY = h * (0.14 + p * 0.72);
      ctx.beginPath();
      for (let s = 0; s <= 48; s++) {
        const u = s / 48;
        const x = u * w;
        const d = Math.hypot(x - curX * w, baseY - curY * h);
        const ridge = Math.exp(-(d * d) / (w * w * 0.12)) * 64;
        const y = baseY - ridge + Math.sin(u * 5.6 + t + i * 0.4) * 16;
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(217, 78, 31, 0.78)' : 'rgba(246, 244, 239, 0.14)';
      ctx.lineWidth = i % 3 === 0 ? 1.6 : 1;
      ctx.stroke();
    }

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(draw);
    }
  };

  if (reducedMotion) draw(1200);
  else rafId = window.requestAnimationFrame(draw);

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    canvas.parentElement?.removeEventListener('pointermove', onMove);
    window.removeEventListener('resize', resize);
  };
}

export function mountTopographyShader(
  canvas: HTMLCanvasElement,
  opts: { reducedMotion: boolean }
): () => void {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
  if (!gl) {
    return mount2DFallback(canvas, opts.reducedMotion);
  }

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vs || !fs) {
    return mount2DFallback(canvas, opts.reducedMotion);
  }

  const program = gl.createProgram();
  if (!program) return mount2DFallback(canvas, opts.reducedMotion);
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    return mount2DFallback(canvas, opts.reducedMotion);
  }

  const quad = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);

  const posLoc = gl.getAttribLocation(program, 'a_pos');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, 'u_res');
  const uMouse = gl.getUniformLocation(program, 'u_mouse');
  const uVel = gl.getUniformLocation(program, 'u_velocity');
  const uTime = gl.getUniformLocation(program, 'u_time');
  const uScroll = gl.getUniformLocation(program, 'u_scroll');

  let targetX = 0.62;
  let targetY = 0.48;
  let curX = 0.62;
  let curY = 0.48;
  let velocity = 0.15;
  let scrollVal = 0;
  let rafId = 0;
  let lastPx = 0.62;
  let lastPy = 0.48;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();

  const onPointerMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, 1.0 - (e.clientY - rect.top) / rect.height));
    const dx = nx - lastPx;
    const dy = ny - lastPy;
    velocity = Math.min(1.8, velocity + Math.hypot(dx, dy) * 9.0);
    lastPx = nx;
    lastPy = ny;
    targetX = nx;
    targetY = ny;
  };

  const onScroll = () => {
    scrollVal = Math.min(2.2, window.scrollY / 650);
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });

  const render = (nowMs: number) => {
    curX += (targetX - curX) * 0.085;
    curY += (targetY - curY) * 0.085;
    velocity *= 0.92;

    gl.useProgram(program);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uMouse, curX, curY);
    gl.uniform1f(uVel, velocity);
    gl.uniform1f(uTime, nowMs * 0.001);
    gl.uniform1f(uScroll, scrollVal);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    if (!opts.reducedMotion) {
      rafId = window.requestAnimationFrame(render);
    }
  };

  if (opts.reducedMotion) {
    render(1200);
  } else {
    rafId = window.requestAnimationFrame(render);
  }

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', resize);
    window.removeEventListener('scroll', onScroll);
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (buf) gl.deleteBuffer(buf);
  };
}
