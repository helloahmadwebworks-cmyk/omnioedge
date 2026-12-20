export interface GCCGlobeHandle {
  addScrollVelocity: (vel: number) => void;
  destroy: () => void;
}

export function mountGCCGlobe(canvas: HTMLCanvasElement): GCCGlobeHandle {
  let destroyed = false;
  let initialized = false;
  let innerCleanup: (() => void) | null = null;
  let onScrollVel: ((v: number) => void) | null = null;

  const initGlobe = async () => {
    if (initialized || destroyed) return;
    initialized = true;

    const THREE = await import('./three-lite');
    if (destroyed) return;

    const latLngToVector3 = (latDeg: number, lonDeg: number, radius: number) => {
      const phi = (90 - latDeg) * (Math.PI / 180);
      const theta = (lonDeg + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -(radius * Math.sin(phi) * Math.cos(theta)),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    };

    const isConstrainedDevice = () =>
      window.innerWidth < 768 ||
      (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: InstanceType<typeof THREE.WebGLRenderer>;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isConstrainedDevice(),
        powerPreference: 'high-performance',
      });
    } catch {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const rect = canvas.getBoundingClientRect();
        const w = Math.max(240, Math.floor(rect.width || 320));
        const h = Math.max(240, Math.floor(rect.height || 320));
        canvas.width = w;
        canvas.height = h;
        const cx = w / 2;
        const cy = h / 2;
        const r = Math.min(w, h) * 0.34;
        ctx.strokeStyle = 'rgba(245, 239, 228, 0.18)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 1.15, r * 0.42, 0.35, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(13, 110, 91, 0.65)';
        ctx.stroke();
        ctx.fillStyle = '#D94E1F';
        ctx.beginPath();
        ctx.arc(cx + r * 0.28, cy - r * 0.18, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isConstrainedDevice() ? 1.25 : 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
    camera.position.set(0, 0, 5.2);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const radius = 1.55;
    const coreGeo = new THREE.SphereGeometry(radius * 0.985, 32, 24);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0x111315, transparent: true, opacity: 0.92 });
    globeGroup.add(new THREE.Mesh(coreGeo, coreMat));

    const wireGeo = new THREE.SphereGeometry(radius, 28, 18);
    const wireMat = new THREE.MeshBasicMaterial({ color: 0x384147, wireframe: true, transparent: true, opacity: 0.38 });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    const orbitGeo = new THREE.TorusGeometry(radius * 1.18, 0.008, 12, 96);
    const orbitMat = new THREE.MeshBasicMaterial({ color: 0x0d6e5b, transparent: true, opacity: 0.55 });
    const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
    orbitRing.rotation.x = Math.PI * 0.42;
    orbitRing.rotation.y = 0.25;
    globeGroup.add(orbitRing);

    const hubs = [
      { lat: 25.2048, lon: 55.2708, isPrimary: true },
      { lat: 24.4539, lon: 54.3773, isPrimary: false },
      { lat: 24.7136, lon: 46.6753, isPrimary: false },
      { lat: 25.2854, lon: 51.531, isPrimary: false },
      { lat: 23.588, lon: 58.3829, isPrimary: false },
    ];

    const dubaiVec = latLngToVector3(25.2048, 55.2708, radius + 0.03);
    const pulseGeo = new THREE.RingGeometry(0.06, 0.11, 32);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0xd94e1f,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    const pulseRing = new THREE.Mesh(pulseGeo, pulseMat);
    pulseRing.position.copy(dubaiVec);
    pulseRing.lookAt(dubaiVec.clone().multiplyScalar(2));
    globeGroup.add(pulseRing);

    const pinGeo = new THREE.SphereGeometry(0.045, 16, 16);
    const primaryMat = new THREE.MeshBasicMaterial({ color: 0xd94e1f });
    const secondaryMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
    const arcMaterials: Array<InstanceType<typeof THREE.LineBasicMaterial>> = [];
    const arcGeometries: Array<InstanceType<typeof THREE.BufferGeometry>> = [];

    hubs.forEach((hub) => {
      const pos = latLngToVector3(hub.lat, hub.lon, radius + 0.025);
      const marker = new THREE.Mesh(pinGeo, hub.isPrimary ? primaryMat : secondaryMat);
      if (!hub.isPrimary) marker.scale.setScalar(0.65);
      marker.position.copy(pos);
      globeGroup.add(marker);

      if (!hub.isPrimary) {
        const mid = dubaiVec.clone().add(pos).multiplyScalar(0.5).normalize().multiplyScalar(radius + 0.24);
        const curve = new THREE.QuadraticBezierCurve3(dubaiVec, mid, pos);
        const arcGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(28));
        const arcMat = new THREE.LineBasicMaterial({ color: 0xd94e1f, transparent: true, opacity: 0.72 });
        arcGeometries.push(arcGeo);
        arcMaterials.push(arcMat);
        globeGroup.add(new THREE.Line(arcGeo, arcMat));
      }
    });

    globeGroup.rotation.y = -((55 + 90) * (Math.PI / 180));
    globeGroup.rotation.x = 0.38;

    let scrollBoost = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {}
      canvas.style.cursor = 'grabbing';
      if (typeof wakeGlobe === 'function') wakeGlobe(3500);
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      globeGroup.rotation.y += dx * 0.008;
      globeGroup.rotation.x = Math.max(-0.85, Math.min(0.85, globeGroup.rotation.x + dy * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = (e: PointerEvent) => {
      isDragging = false;
      canvas.style.cursor = 'grab';
      try {
        if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
      } catch { }
    };

    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointerdown', onDown, { passive: true });
    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerup', onUp, { passive: true });
    canvas.addEventListener('pointercancel', onUp, { passive: true });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isConstrainedDevice() ? 1.25 : 1.5));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let isVisible = true;
    let rafId = 0;
    let lastTime = performance.now();
    let lastDraw = 0;
    let pulseTime = 0;
    let activeUntil = performance.now() + 3000;

    const wakeGlobe = (ms = 2500) => {
      activeUntil = Math.max(activeUntil, performance.now() + ms);
      if (!rafId && !reducedMotion && !destroyed) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(render);
      }
    };

    const visObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) wakeGlobe(2500);
      },
      { threshold: 0.02 }
    );
    visObserver.observe(canvas);

    const render = (now: number) => {
      if (destroyed) {
        rafId = 0;
        return;
      }
      const constrained = isConstrainedDevice();
      const shouldDraw = !constrained || isDragging || now - lastDraw >= 33.3 || lastDraw === 0;

      if (isVisible && shouldDraw) {
        const dt = Math.min(0.05, (now - lastTime) * 0.001);
        lastTime = now;
        lastDraw = now;

        if (!reducedMotion && !isDragging) {
          globeGroup.rotation.y += dt * (0.14 + scrollBoost);
          orbitRing.rotation.z += dt * 0.2;
        }
        scrollBoost *= 0.92;

        if (!reducedMotion) {
          pulseTime += dt * 3.0;
          const s = 0.85 + Math.sin(pulseTime) * 0.35;
          pulseRing.scale.setScalar(s);
          pulseMat.opacity = 0.85 - ((s - 0.5) * 0.45);
        }

        renderer.render(scene, camera);
      }

      if (!reducedMotion && (isDragging || now < activeUntil)) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = 0;
      }
    };

    onScrollVel = (vel: number) => {
      scrollBoost = Math.max(-1.8, Math.min(1.8, vel * 0.04));
      wakeGlobe(2000);
    };

    rafId = requestAnimationFrame(render);

    innerCleanup = () => {
      cancelAnimationFrame(rafId);
      visObserver.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      orbitGeo.dispose();
      orbitMat.dispose();
      pulseGeo.dispose();
      pulseMat.dispose();
      pinGeo.dispose();
      primaryMat.dispose();
      secondaryMat.dispose();
      arcGeometries.forEach((g) => g.dispose());
      arcMaterials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  };

  // Mount immediately when invoked (animations.ts already lazy-observes near viewport)
  void initGlobe();

  return {
    addScrollVelocity: (vel: number) => onScrollVel?.(vel),
    destroy: () => {
      destroyed = true;
      innerCleanup?.();
    },
  };
}
