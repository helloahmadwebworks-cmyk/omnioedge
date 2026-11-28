export interface Hero3DHandle {
  setScroll: (progress: number) => void;
  destroy: () => void;
}

const DIVISION_DATA = [
  {
    code: '01 · Web & Commerce',
    desc: 'Sub-second Shopify Plus storefronts, corporate platforms, Odoo/Zoho sync & Tabby/Tamara checkouts.',
    href: '/services/web-design-development/',
  },
  {
    code: '02 · Search & Marketing',
    desc: 'Bilingual Arabic & English SEO, AI search visibility (GEO), paid acquisition & funnel CRO.',
    href: '/services/digital-marketing-seo/',
  },
  {
    code: '03 · Brand & Content',
    desc: 'Executive identity systems, bespoke UI/UX, commercial photography & category authority.',
    href: '/services/ui-ux-branding/',
  },
  {
    code: '04 · Data, Software & AI',
    desc: 'WhatsApp AI qualification, Power BI revenue tracing, custom apps & disclosed Algoscale/Insighto.ai builds.',
    href: '/services/mobile-apps-software/',
  },
];

export function mountHero3DSculpture(
  canvas: HTMLCanvasElement,
  stageEl: HTMLElement
): Hero3DHandle {
  let destroyed = false;
  let started = false;
  let innerCleanup: (() => void) | null = null;
  let scrollProgress = 0;
  let onScrollUpdate: ((p: number) => void) | null = null;

  const hudEls = Array.from(stageEl.querySelectorAll<HTMLElement>('[data-hero-hud]'));
  const impactTitleEl = stageEl.querySelector<HTMLElement>('[data-hero-impact-title]');
  const impactDescEl = stageEl.querySelector<HTMLElement>('[data-hero-impact-desc]');
  const impactLinkEl = stageEl.querySelector<HTMLAnchorElement>('[data-hero-impact-link]');

  let activeIdx = 0;
  let syncThreeSelection: ((idx: number) => void) | null = null;

  const updateDomSelection = (idx: number) => {
    activeIdx = idx;
    hudEls.forEach((hud, i) => hud.classList.toggle('is-active', i === idx));
    const data = DIVISION_DATA[idx];
    if (data) {
      if (impactTitleEl) impactTitleEl.textContent = data.code;
      if (impactDescEl) impactDescEl.textContent = data.desc;
      if (impactLinkEl) impactLinkEl.href = data.href;
    }
    syncThreeSelection?.(idx);
  };

  hudEls.forEach((hud, idx) => {
    const onHudClick = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      updateDomSelection(idx);
      void startScene();
    };
    const onHudEnter = () => {
      updateDomSelection(idx);
      void startScene();
    };
    hud.addEventListener('click', onHudClick);
    hud.addEventListener('pointerenter', onHudEnter, { passive: true });
  });

  const isConstrainedDevice = () =>
    window.innerWidth < 768 ||
    (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4);

  const initThreeScene = async () => {
    const nextFrameYield = () => new Promise<void>((r) => setTimeout(r, 16));
    const THREE = await import('./three-lite');
    if (destroyed) return;
    await nextFrameYield();
    if (destroyed) return;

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
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isConstrainedDevice() ? 1.25 : 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.15, 6.4);

    scene.add(new THREE.AmbientLight(0xfaf8f5, 1.3));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const emberLight = new THREE.PointLight(0xd94e1f, 4.8, 14);
    emberLight.position.set(-2.5, 1.8, 3.2);
    scene.add(emberLight);

    const emeraldRim = new THREE.PointLight(0x0d6e5b, 3.8, 14);
    emeraldRim.position.set(3.2, -2.4, -2.5);
    scene.add(emeraldRim);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Lightweight MeshPhongMaterial avoids 500ms+ PBR clearcoat shader compilation in CPU WebGL renderers
    const coreGeo = new THREE.IcosahedronGeometry(0.88, 0);
    const coreMat = new THREE.MeshPhongMaterial({
      color: 0x111315,
      specular: 0xff7a4d,
      shininess: 85,
      emissive: 0x451607,
      emissiveIntensity: 0.5,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    const cageGeo = new THREE.IcosahedronGeometry(1.03, 0);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xd94e1f,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    rootGroup.add(cageMesh);

    const ringConfigs = [
      { radius: 1.56, tilt: new THREE.Euler(0.42, 0.25, 0.32), speed: 0.42, phase: 0.3, geo: new THREE.BoxGeometry(0.26, 0.26, 0.26) },
      { radius: 1.84, tilt: new THREE.Euler(-0.45, 0.52, -0.3), speed: 0.34, phase: 2.1, geo: new THREE.OctahedronGeometry(0.2, 0) },
      { radius: 2.1, tilt: new THREE.Euler(0.26, -0.58, 0.52), speed: 0.28, phase: 3.9, geo: new THREE.TetrahedronGeometry(0.22, 0) },
      { radius: 2.36, tilt: new THREE.Euler(-0.52, -0.22, 0.24), speed: 0.24, phase: 5.2, geo: new THREE.DodecahedronGeometry(0.19, 0) },
    ];

    const rings: Array<{
      pivot: InstanceType<typeof THREE.Group>;
      torus: InstanceType<typeof THREE.Mesh>;
      torusMat: InstanceType<typeof THREE.MeshPhongMaterial>;
      node: InstanceType<typeof THREE.Mesh>;
      nodeMat: InstanceType<typeof THREE.MeshPhongMaterial>;
      radius: number;
      speed: number;
      angle: number;
    }> = [];
    const clickableMeshes: Array<InstanceType<typeof THREE.Mesh>> = [];

    ringConfigs.forEach((cfg, idx) => {
      const pivot = new THREE.Group();
      pivot.rotation.copy(cfg.tilt);
      rootGroup.add(pivot);

      const torusGeo = new THREE.TorusGeometry(cfg.radius, 0.015, 12, 72);
      const torusMat = new THREE.MeshPhongMaterial({
        color: idx % 2 === 0 ? 0x3b4046 : 0x0d6e5b,
        specular: 0xffffff,
        shininess: 60,
        emissive: 0x000000,
        emissiveIntensity: 0,
      });
      const torus = new THREE.Mesh(torusGeo, torusMat);
      pivot.add(torus);

      const nodeMat = new THREE.MeshPhongMaterial({
        color: idx === 0 ? 0xd94e1f : 0x1a1d21,
        specular: 0xfaf8f5,
        shininess: 95,
        emissive: idx === 0 ? 0xd94e1f : 0x0d6e5b,
        emissiveIntensity: idx === 0 ? 0.65 : 0.22,
        flatShading: true,
      });
      const node = new THREE.Mesh(cfg.geo, nodeMat);
      node.userData = { index: idx };
      pivot.add(node);
      clickableMeshes.push(node);

      rings.push({
        pivot,
        torus,
        torusMat,
        node,
        nodeMat,
        radius: cfg.radius,
        speed: cfg.speed,
        angle: cfg.phase,
      });
    });

    syncThreeSelection = (idx: number) => {
      rings.forEach((r, i) => {
        const isSelected = i === idx;
        r.torusMat.color.setHex(isSelected ? 0xd94e1f : i % 2 === 0 ? 0x3b4046 : 0x0d6e5b);
        r.torusMat.emissive.setHex(isSelected ? 0xd94e1f : 0x000000);
        r.torusMat.emissiveIntensity = isSelected ? 0.75 : 0;

        r.nodeMat.color.setHex(isSelected ? 0xd94e1f : 0x1a1d21);
        r.nodeMat.emissive.setHex(isSelected ? 0xd94e1f : 0x0d6e5b);
        r.nodeMat.emissiveIntensity = isSelected ? 0.85 : 0.2;
        r.node.scale.setScalar(isSelected ? 1.28 : 1.0);
      });
    };
    syncThreeSelection(activeIdx);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let targetRotX = 0.14;
    let targetRotY = -0.25;
    let currentRotX = 0.14;
    let currentRotY = -0.25;

    let isDragging = false;
    let dragDistance = 0;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let activeUntil = performance.now() + 4000;
    let rafId = 0;
    let lastTime = performance.now();
    let lastDraw = 0;

    // Cache layout metrics cleanly outside RAF to prevent forced reflows & CLS
    let canvasLeft = 0;
    let canvasTop = 0;
    let stageWidth = 360;
    let stageHeight = 360;
    let hudHalfWidths = hudEls.map(() => 64);
    let hudBasePctX = hudEls.map((h) => Number(h.dataset.baseX || 50));
    let hudBasePctY = hudEls.map((h) => Number(h.dataset.baseY || 50));

    const measureGeometry = () => {
      const rect = canvas.getBoundingClientRect();
      canvasLeft = rect.left;
      canvasTop = rect.top;
      stageWidth = Math.max(1, Math.floor(rect.width));
      stageHeight = Math.max(1, Math.floor(rect.height));
      hudHalfWidths = hudEls.map((h) => Math.max(40, h.offsetWidth * 0.5));
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isConstrainedDevice() ? 1.25 : 1.5));
      renderer.setSize(stageWidth, stageHeight, false);
      camera.aspect = stageWidth / stageHeight;
      camera.updateProjectionMatrix();
    };
    measureGeometry();

    const wakeLoop = (ms = 3500) => {
      activeUntil = Math.max(activeUntil, performance.now() + ms);
      if (!rafId && !reducedMotion && !destroyed) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement | null)?.closest('[data-hero-hud], a')) return;
      isDragging = true;
      dragDistance = 0;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {}
      wakeLoop(4500);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = ((e.clientX - canvasLeft) / stageWidth) * 2 - 1;
      pointer.y = -((e.clientY - canvasTop) / stageHeight) * 2 + 1;
      wakeLoop(3000);

      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        dragDistance += Math.hypot(dx, dy);
        targetRotY += dx * 0.008;
        targetRotX = Math.max(-0.9, Math.min(0.9, targetRotX + dy * 0.006));
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
      } else {
        targetRotY += (pointer.x * 0.32 - targetRotY * 0.1) * 0.04;
        targetRotX += (pointer.y * 0.22 - targetRotX * 0.1) * 0.04;

        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0) {
          const hitIdx = hits[0].object.userData?.index;
          if (typeof hitIdx === 'number' && hitIdx !== activeIdx) {
            updateDomSelection(hitIdx);
          }
          canvas.style.cursor = 'pointer';
        } else {
          canvas.style.cursor = 'grab';
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging && dragDistance < 6) {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0) {
          const hitIdx = hits[0].object.userData?.index;
          if (typeof hitIdx === 'number') updateDomSelection(hitIdx);
        }
      }
      isDragging = false;
      try {
        if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
      } catch {}
    };

    canvas.addEventListener('pointerdown', onPointerDown, { passive: true });
    canvas.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerup', onPointerUp, { passive: true });
    canvas.addEventListener('pointercancel', onPointerUp, { passive: true });

    const onResize = () => {
      measureGeometry();
      wakeLoop(1000);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) wakeLoop(2500);
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    const tmpVec = new THREE.Vector3();

    // Pure transform3d GPU HUD projection relative to SSR base coordinates (0 CLS, 0 reflow)
    const projectHudPositions = () => {
      rings.forEach((r, idx) => {
        const hud = hudEls[idx];
        if (!hud) return;
        r.node.getWorldPosition(tmpVec);
        tmpVec.project(camera);

        const halfPctX = (hudHalfWidths[idx] / stageWidth) * 100;
        const minX = Math.max(8, Math.min(40, halfPctX + 3));
        const maxX = Math.min(92, Math.max(60, 100 - halfPctX - 3));
        const targetPctX = Math.max(minX, Math.min(maxX, (tmpVec.x * 0.5 + 0.5) * 100));
        const targetPctY = Math.max(14, Math.min(84, (-tmpVec.y * 0.5 + 0.5) * 100));

        const dxPx = ((targetPctX - hudBasePctX[idx]) / 100) * stageWidth;
        const dyPx = ((targetPctY - hudBasePctY[idx]) / 100) * stageHeight;
        hud.style.transform = `translate3d(${dxPx.toFixed(1)}px, ${dyPx.toFixed(1)}px, 0)`;
      });
    };

    const renderFrame = (now: number) => {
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

        if (!reducedMotion) {
          coreMesh.rotation.y += dt * 0.35;
          coreMesh.rotation.x += dt * 0.18;
          cageMesh.rotation.y -= dt * 0.22;

          rings.forEach((r) => {
            r.angle += dt * r.speed;
            r.node.position.set(Math.cos(r.angle) * r.radius, Math.sin(r.angle) * r.radius, 0);
            r.node.rotation.x += dt * 0.8;
            r.node.rotation.y += dt * 0.6;
          });
        } else {
          rings.forEach((r) => {
            r.node.position.set(Math.cos(r.angle) * r.radius, Math.sin(r.angle) * r.radius, 0);
          });
        }

        currentRotX += (targetRotX + scrollProgress * 0.55 - currentRotX) * 0.08;
        currentRotY += (targetRotY + scrollProgress * 0.9 - currentRotY) * 0.08;
        rootGroup.rotation.x = currentRotX;
        rootGroup.rotation.y = currentRotY;

        camera.position.z = 6.4 - scrollProgress * 1.45;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
        projectHudPositions();
      }

      if (!reducedMotion && (isDragging || now < activeUntil)) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        rafId = 0;
      }
    };

    onScrollUpdate = () => {
      wakeLoop(1800);
      if (reducedMotion) renderFrame(performance.now());
    };

    rafId = requestAnimationFrame(renderFrame);

    innerCleanup = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      rings.forEach((r) => {
        r.torus.geometry.dispose();
        r.torusMat.dispose();
        r.node.geometry.dispose();
        r.nodeMat.dispose();
      });
      renderer.dispose();
    };
  };

  let idleTimer: ReturnType<typeof setTimeout> | null = null;
  const startScene = async () => {
    if (started || destroyed) return;
    started = true;
    if (idleTimer) {
      clearTimeout(idleTimer);
      idleTimer = null;
    }
    stageEl.removeEventListener('pointerdown', onEarlyInteract);
    stageEl.removeEventListener('pointerenter', onEarlyInteract);
    window.removeEventListener('scroll', onEarlyInteract);
    await initThreeScene();
  };

  const onEarlyInteract = () => {
    void startScene();
  };

  stageEl.addEventListener('pointerdown', onEarlyInteract, { passive: true, once: true });
  stageEl.addEventListener('pointerenter', onEarlyInteract, { passive: true, once: true });
  window.addEventListener('scroll', onEarlyInteract, { passive: true, once: true });

  // Hydrate immediately on user interaction, or safely post-LCP/TTI window via 3200ms fallback
  const scheduleIdleMount = () => {
    if (destroyed || started) return;
    if ('requestIdleCallback' in window) {
      (window as Window & { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback(
        () => void startScene(),
        { timeout: 3200 }
      );
    } else {
      idleTimer = setTimeout(() => void startScene(), 2800);
    }
  };

  if (document.readyState === 'complete') {
    idleTimer = setTimeout(scheduleIdleMount, 2400);
  } else {
    window.addEventListener('load', () => {
      idleTimer = setTimeout(scheduleIdleMount, 2400);
    }, { once: true });
  }

  return {
    setScroll: (p: number) => {
      scrollProgress = Math.max(0, Math.min(1, p));
      onScrollUpdate?.(scrollProgress);
    },
    destroy: () => {
      destroyed = true;
      if (idleTimer) clearTimeout(idleTimer);
      stageEl.removeEventListener('pointerdown', onEarlyInteract);
      stageEl.removeEventListener('pointerenter', onEarlyInteract);
      window.removeEventListener('scroll', onEarlyInteract);
      innerCleanup?.();
    },
  };
}
