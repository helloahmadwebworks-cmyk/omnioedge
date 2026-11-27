// Zero-dependency WebGL2 GLSL Commercial Topography Shader with 2D Canvas Fallback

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
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.04 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
  vec2 st = (v_uv - 0.5) * aspect;
  vec2 mousePos = (u_mouse - 0.5) * aspect;

  // Tactile gravitational lens distortion around cursor
  vec2 toMouse = st - mousePos;
  float dist = length(toMouse);
  float lensRadius = 0.42;
  float lensStrength = exp(-dist * dist / (lensRadius * lensRadius)) * (0.08 + u_velocity * 0.14);
  vec2 warpedSt = st - toMouse * lensStrength;

  // Drift field with time + subtle scroll elevation shift
  vec2 q = warpedSt * 2.15 + vec2(u_time * 0.08, -u_time * 0.06 + u_scroll * 0.35);
  float field = fbm(q);
  float ridge = fbm(q + vec2(field * 1.4, -field * 0.9));

  // Add focal elevation bump around pointer
  float elevation = ridge + exp(-dist * dist * 6.0) * 0.24;

  // Topographic iso-contour filaments
  float freq = 18.0;
  float contours = abs(fract(elevation * freq) - 0.5);
  float lineMask = smoothstep(0.09, 0.015, contours);

  // Highlight every 4th major filament in Deep Ember (#D94E1F)
  float majorContours = abs(fract(elevation * (freq * 0.25)) - 0.5);
  float emberMask = smoothstep(0.065, 0.01, majorContours);

  // Palette colors
  vec3 obsidian = vec3(0.043, 0.051, 0.055);     // #0B0D0E
  vec3 slateRidge = vec3(0.118, 0.133, 0.149);   // #1E2226
  vec3 deepEmber = vec3(0.851, 0.306, 0.122);    // #D94E1F
  vec3 alabasterMist = vec3(0.965, 0.957, 0.937);

  // Subtle base terrain shading
  vec3 col = mix(obsidian, slateRidge, smoothstep(0.28, 0.78, elevation));

  // Crisp slate filaments
  col = mix(col, mix(slateRidge * 1.9, alabasterMist, 0.18), lineMask * 0.55);

  // Luminous Ember contour filaments enhanced by cursor proximity & velocity
  float emberGlow = emberMask * (0.55 + exp(-dist * dist * 5.2) * (0.65 + u_velocity * 0.5));
  col = mix(col, deepEmber, clamp(emberGlow, 0.0, 0.95));

  // Subtle coordinate grid overlay
  vec2 grid = abs(fract(st * 4.0) - 0.5);
  float gridLine = smoothstep(0.015, 0.0, min(grid.x, grid.y));
  col += alabasterMist * gridLine * 0.03;

  // Smooth obsidian edge vignette
  float vig = smoothstep(0.95, 0.28, length(v_uv - 0.5));
  col = mix(obsidian, col, 0.55 + vig * 0.45);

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
  let targetX = 0.54;
  let targetY = 0.46;
  let curX = 0.54;
  let curY = 0.46;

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
    const t = ms * 0.0005;
    curX += (targetX - curX) * 0.07;
    curY += (targetY - curY) * 0.07;
    const w = canvas.clientWidth || 480;
    const h = canvas.clientHeight || 520;
    ctx.fillStyle = '#0B0D0E';
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 16; i++) {
      const p = i / 15;
      const baseY = h * (0.2 + p * 0.62);
      ctx.beginPath();
      for (let s = 0; s <= 40; s++) {
        const u = s / 40;
        const x = u * w;
        const d = Math.hypot(x - curX * w, baseY - curY * h);
        const ridge = Math.exp(-(d * d) / (w * w * 0.14)) * 46;
        const y = baseY - ridge + Math.sin(u * 5.2 + t + i * 0.35) * 12;
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i % 4 === 0 ? 'rgba(217, 78, 31, 0.65)' : 'rgba(246, 244, 239, 0.14)';
      ctx.lineWidth = i % 4 === 0 ? 1.4 : 1;
      ctx.stroke();
    }

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(draw);
    }
  };

  if (reducedMotion) draw(1000);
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

  let targetX = 0.56;
  let targetY = 0.48;
  let curX = 0.56;
  let curY = 0.48;
  let velocity = 0;
  let scrollVal = 0;
  let rafId = 0;
  let lastPx = 0.56;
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
    velocity = Math.min(1.6, velocity + Math.hypot(dx, dy) * 7.5);
    lastPx = nx;
    lastPy = ny;
    targetX = nx;
    targetY = ny;
  };

  const onScroll = () => {
    scrollVal = Math.min(2.0, window.scrollY / 700);
  };

  canvas.parentElement?.addEventListener('pointermove', onPointerMove);
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });

  const render = (nowMs: number) => {
    curX += (targetX - curX) * 0.08;
    curY += (targetY - curY) * 0.08;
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
    canvas.parentElement?.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', resize);
    window.removeEventListener('scroll', onScroll);
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (buf) gl.deleteBuffer(buf);
  };
}
