import * as THREE from 'three';

export interface GCCGlobeHandle {
  addScrollVelocity: (vel: number) => void;
  destroy: () => void;
}

function latLngToVector3(latDeg: number, lonDeg: number, radius: number): THREE.Vector3 {
  const phi = (90 - latDeg) * (Math.PI / 180);
  const theta = (lonDeg + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

export function mountGCCGlobe(canvas: HTMLCanvasElement): GCCGlobeHandle {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return { addScrollVelocity: () => {}, destroy: () => {} };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
  camera.position.set(0, 0, 5.2);

  const globeGroup = new THREE.Group();
  scene.add(globeGroup);

  const radius = 1.55;

  // Inner Obsidian Core Sphere
  const coreGeo = new THREE.SphereGeometry(radius * 0.985, 32, 24);
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0x111315,
    transparent: true,
    opacity: 0.92,
  });
  globeGroup.add(new THREE.Mesh(coreGeo, coreMat));

  // Crisp Architectural Wireframe Latitude/Longitude Grid
  const wireGeo = new THREE.SphereGeometry(radius, 28, 18);
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x384147,
    wireframe: true,
    transparent: true,
    opacity: 0.38,
  });
  globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

  // Outer Orbital Tropic Ring in Emerald
  const orbitGeo = new THREE.TorusGeometry(radius * 1.18, 0.008, 12, 96);
  const orbitMat = new THREE.MeshBasicMaterial({
    color: 0x0d6e5b,
    transparent: true,
    opacity: 0.55,
  });
  const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
  orbitRing.rotation.x = Math.PI * 0.42;
  orbitRing.rotation.y = 0.25;
  globeGroup.add(orbitRing);

  // Plotted UAE & GCC Growth Coordinates
  const hubs = [
    { name: 'Dubai', lat: 25.2048, lon: 55.2708, isPrimary: true },
    { name: 'Abu Dhabi', lat: 24.4539, lon: 54.3773, isPrimary: false },
    { name: 'Riyadh', lat: 24.7136, lon: 46.6753, isPrimary: false },
    { name: 'Doha', lat: 25.2854, lon: 51.531, isPrimary: false },
    { name: 'Muscat', lat: 23.588, lon: 58.3829, isPrimary: false },
  ];

  const dubaiVec = latLngToVector3(25.2048, 55.2708, radius + 0.03);

  // Glowing Pulsing Halo Ring around Dubai Pin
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

  const arcMaterials: THREE.LineBasicMaterial[] = [];
  const arcGeometries: THREE.BufferGeometry[] = [];

  hubs.forEach((hub) => {
    const pos = latLngToVector3(hub.lat, hub.lon, radius + 0.025);
    const marker = new THREE.Mesh(pinGeo, hub.isPrimary ? primaryMat : secondaryMat);
    if (!hub.isPrimary) marker.scale.setScalar(0.65);
    marker.position.copy(pos);
    globeGroup.add(marker);

    if (!hub.isPrimary) {
      const mid = dubaiVec.clone().add(pos).multiplyScalar(0.5).normalize().multiplyScalar(radius + 0.24);
      const curve = new THREE.QuadraticBezierCurve3(dubaiVec, mid, pos);
      const pts = curve.getPoints(28);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const arcMat = new THREE.LineBasicMaterial({
        color: 0xd94e1f,
        transparent: true,
        opacity: 0.72,
      });
      arcGeometries.push(arcGeo);
      arcMaterials.push(arcMat);
      globeGroup.add(new THREE.Line(arcGeo, arcMat));
    }
  });

  // Orient globe cleanly toward Arabian Peninsula (~55E, 25N)
  const baseRotY = -((55 + 90) * (Math.PI / 180));
  globeGroup.rotation.y = baseRotY;
  globeGroup.rotation.x = 0.38;

  let spinVelocity = 0.14;
  let scrollBoost = 0;
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;

  const onDown = (e: PointerEvent) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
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
    } catch {}
  };

  canvas.style.cursor = 'grab';
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  let isVisible = true;
  const observer = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.02 }
  );
  observer.observe(canvas);

  let rafId = 0;
  let lastTime = performance.now();
  let pulseTime = 0;
  let destroyed = false;

  const render = (now: number) => {
    if (destroyed) return;
    const dt = Math.min(0.05, (now - lastTime) * 0.001);
    lastTime = now;

    if (isVisible) {
      if (!reducedMotion && !isDragging) {
        globeGroup.rotation.y += dt * (spinVelocity + scrollBoost);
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

    if (!reducedMotion) {
      rafId = requestAnimationFrame(render);
    }
  };

  rafId = requestAnimationFrame(render);

  return {
    addScrollVelocity: (vel: number) => {
      scrollBoost = Math.max(-1.8, Math.min(1.8, vel * 0.04));
    },
    destroy: () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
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
    },
  };
}
