import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * DigitalUniverseCanvas
 * A lightweight, scroll-reactive and mouse-responsive 3D WebGL scene
 * built with Three.js. Renders:
 *  - Fluid metallic sculpted icosahedral core with violet-icy iridescence
 *  - Luminous 3D particle sphere & deep cosmic starfield
 *  - Three tilted orbital telemetry rings
 *  - Interconnected glowing data constellation nodes
 * Gracefully degrades on low-power devices or prefers-reduced-motion.
 */
const DigitalUniverseCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080910, 0.042);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 9.5 : 7.6);

    // Atmospheric volumetric-style lighting (violet, icy blue, subtle cyan)
    const ambientLight = new THREE.AmbientLight(0x8b5cf6, 0.45);
    scene.add(ambientLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 26, 25);
    violetLight.position.set(4.5, 3.2, 4.5);
    scene.add(violetLight);

    const icyLight = new THREE.PointLight(0x7dd3fc, 20, 24);
    icyLight.position.set(-5.2, -2.5, 4.0);
    scene.add(icyLight);

    const cyanRimLight = new THREE.PointLight(0x22d3ee, 14, 20);
    cyanRimLight.position.set(0.5, -4.5, -3.0);
    scene.add(cyanRimLight);

    // Master hero sculpture group (positioned slightly right on desktop for asymmetric editorial balance)
    const sculptureGroup = new THREE.Group();
    const baseOffsetX = isMobile ? 0 : 2.15;
    sculptureGroup.position.set(baseOffsetX, isMobile ? 0.65 : 0.1, 0);
    scene.add(sculptureGroup);

    // 1. Sculpted fluid metallic abstract geometry (displaced icosahedron)
    const coreGeo = new THREE.IcosahedronGeometry(1.48, isMobile ? 3 : 4);
    const corePositions = coreGeo.attributes.position;
    const originalPositions = new Float32Array(corePositions.array.length);
    originalPositions.set(corePositions.array);

    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x16192e,
      emissive: 0x2b165c,
      emissiveIntensity: 0.55,
      metalness: 0.88,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      flatShading: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    // 2. Fine luminous wireframe cage around core
    const wireGeo = new THREE.IcosahedronGeometry(1.78, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xc4b5fd,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    sculptureGroup.add(wireMesh);

    // 3. Three animated orbital rings
    const ringConfigs = [
      { radius: 2.38, tube: 0.008, color: 0x8b5cf6, opacity: 0.45, rotX: 1.15, rotY: 0.35 },
      { radius: 2.86, tube: 0.006, color: 0x7dd3fc, opacity: 0.32, rotX: -0.78, rotY: 0.65 },
      { radius: 3.32, tube: 0.005, color: 0x22d3ee, opacity: 0.22, rotX: 0.45, rotY: -1.1 },
    ];
    const rings: THREE.Mesh[] = [];
    ringConfigs.forEach((cfg) => {
      const rGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 140);
      const rMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.rotation.set(cfg.rotX, cfg.rotY, 0);
      sculptureGroup.add(ring);
      rings.push(ring);
    });

    // 4. Floating interconnected data nodes orbiting the sculpture
    const nodeCount = isMobile ? 14 : 24;
    const nodePositions: THREE.Vector3[] = [];
    const nodeGroup = new THREE.Group();
    const nodeGeo = new THREE.SphereGeometry(0.042, 12, 12);

    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.3 + (i % 3) * 0.45;
      const v = new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      );
      nodePositions.push(v);

      const nMat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0x7dd3fc : i % 2 === 0 ? 0xc4b5fd : 0x22d3ee,
      });
      const sphere = new THREE.Mesh(nodeGeo, nMat);
      sphere.position.copy(v);
      nodeGroup.add(sphere);
    }

    // Connect nearby data nodes with hairline constellation lines
    const lineVertices: number[] = [];
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 2.25) {
          lineVertices.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          );
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVertices, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.22,
    });
    const nodeLines = new THREE.LineSegments(lineGeo, lineMat);
    nodeGroup.add(nodeLines);
    sculptureGroup.add(nodeGroup);

    // Soft circular particle sprite texture
    const createParticleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(255,255,255,1)');
        grad.addColorStop(0.35, 'rgba(196,181,253,0.75)');
        grad.addColorStop(0.7, 'rgba(139,92,246,0.18)');
        grad.addColorStop(1, 'rgba(8,9,16,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 64, 64);
      }
      return new THREE.CanvasTexture(canvas);
    };
    const particleTex = createParticleTexture();

    // 5. Glowing Particle Halo Sphere around core
    const haloCount = isMobile ? 280 : 620;
    const haloPos = new Float32Array(haloCount * 3);
    const haloColors = new Float32Array(haloCount * 3);
    const cViolet = new THREE.Color(0x8b5cf6);
    const cIcy = new THREE.Color(0x7dd3fc);
    const cLav = new THREE.Color(0xc4b5fd);

    for (let i = 0; i < haloCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.95 + Math.random() * 1.4;
      haloPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      haloPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      haloPos[i * 3 + 2] = r * Math.cos(phi);

      const pick = i % 3 === 0 ? cIcy : i % 2 === 0 ? cViolet : cLav;
      haloColors[i * 3] = pick.r;
      haloColors[i * 3 + 1] = pick.g;
      haloColors[i * 3 + 2] = pick.b;
    }
    const haloGeo = new THREE.BufferGeometry();
    haloGeo.setAttribute('position', new THREE.BufferAttribute(haloPos, 3));
    haloGeo.setAttribute('color', new THREE.BufferAttribute(haloColors, 3));
    const haloMat = new THREE.PointsMaterial({
      size: isMobile ? 0.085 : 0.075,
      map: particleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const haloPoints = new THREE.Points(haloGeo, haloMat);
    sculptureGroup.add(haloPoints);

    // 6. Deep Ambient Cosmic Space Dust (evolves continuously through all sections)
    const dustCount = isMobile ? 420 : 950;
    const dustPos = new Float32Array(dustCount * 3);
    const dustColors = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 32;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 26;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 24 - 4;
      const pick = i % 4 === 0 ? cIcy : i % 3 === 0 ? cViolet : cLav;
      dustColors[i * 3] = pick.r;
      dustColors[i * 3 + 1] = pick.g;
      dustColors[i * 3 + 2] = pick.b;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(dustColors, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.06,
      map: particleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dustField = new THREE.Points(dustGeo, dustMat);
    scene.add(dustField);

    // Pointer & Scroll State
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const scrollState = { progress: 0, target: 0 };

    const onPointerMove = (e: MouseEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollState.target = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    onScroll();

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth pointer and scroll inertia
      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;
      scrollState.progress += (scrollState.target - scrollState.progress) * 0.055;

      const sp = scrollState.progress;

      if (!prefersReducedMotion) {
        // Subtle organic fluid displacement on the metallic icosahedral core
        const arr = corePositions.array as Float32Array;
        for (let i = 0; i < arr.length; i += 3) {
          const ox = originalPositions[i];
          const oy = originalPositions[i + 1];
          const oz = originalPositions[i + 2];
          const wave =
            Math.sin(ox * 1.9 + elapsed * 0.85) *
            Math.cos(oy * 1.9 + elapsed * 0.72) *
            Math.sin(oz * 1.9 + elapsed * 0.65);
          const scale = 1 + wave * 0.085;
          arr[i] = ox * scale;
          arr[i + 1] = oy * scale;
          arr[i + 2] = oz * scale;
        }
        corePositions.needsUpdate = true;
        coreGeo.computeVertexNormals();

        // Continuous organic rotations + mouse response
        coreMesh.rotation.y = elapsed * 0.16 + pointer.x * 0.55;
        coreMesh.rotation.x = elapsed * 0.1 + pointer.y * 0.4;
        wireMesh.rotation.y = -elapsed * 0.11 + pointer.x * 0.35;
        wireMesh.rotation.z = elapsed * 0.08;

        rings[0].rotation.z = elapsed * 0.14;
        rings[1].rotation.z = -elapsed * 0.1;
        rings[2].rotation.x = 0.45 + Math.sin(elapsed * 0.25) * 0.2;

        nodeGroup.rotation.y = elapsed * 0.09 + pointer.x * 0.25;
        nodeGroup.rotation.x = pointer.y * 0.2;
        haloPoints.rotation.y = -elapsed * 0.05;
        dustField.rotation.y = elapsed * 0.015 + sp * 0.45;
        dustField.rotation.x = pointer.y * 0.05;
      }

      // Scroll-driven spatial camera & sculpture choreography:
      // In Hero (sp ~ 0), sculpture sits prominently on the right;
      // As user scrolls deeper, it glides gracefully into deep background space
      // and returns as a serene atmospheric orb in the closing Contact section (sp ~ 1).
      const heroPresence = Math.max(0, 1 - sp * 4.2);
      const closingPresence = Math.max(0, (sp - 0.78) / 0.22);
      const combinedPresence = Math.max(heroPresence, closingPresence * 0.85);

      const targetX = isMobile
        ? pointer.x * 0.25
        : baseOffsetX * heroPresence + (1 - heroPresence) * (Math.sin(sp * Math.PI * 2) * 2.8) + pointer.x * 0.45;
      const targetY =
        (isMobile ? 0.55 : 0.05) * heroPresence +
        Math.cos(sp * Math.PI * 1.5) * 0.85 * (1 - heroPresence) +
        pointer.y * 0.35;
      const targetZ = -3.6 * (1 - combinedPresence);

      sculptureGroup.position.x += (targetX - sculptureGroup.position.x) * 0.05;
      sculptureGroup.position.y += (targetY - sculptureGroup.position.y) * 0.05;
      sculptureGroup.position.z += (targetZ - sculptureGroup.position.z) * 0.05;

      const scaleFactor = 0.65 + combinedPresence * 0.38;
      sculptureGroup.scale.setScalar(scaleFactor);

      // Subtle camera parallax drift with scroll
      camera.position.x = pointer.x * 0.45;
      camera.position.y = pointer.y * 0.3 - sp * 1.1;
      camera.lookAt(0, -sp * 0.5, 0);

      // Atmospheric light color evolution across scroll journey
      violetLight.intensity = 22 + Math.sin(sp * Math.PI * 2) * 8;
      icyLight.intensity = 16 + Math.cos(sp * Math.PI * 2) * 7;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      nodeGeo.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      particleTex.dispose();
      rings.forEach((r) => {
        r.geometry.dispose();
        (r.material as THREE.Material).dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#080910]"
      >
        <div className="absolute -top-32 right-0 h-[560px] w-[560px] rounded-full bg-[#8B5CF6]/15 blur-[140px]" />
        <div className="absolute bottom-0 left-0 h-[480px] w-[480px] rounded-full bg-[#7DD3FC]/10 blur-[140px]" />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none"
    />
  );
};

export default DigitalUniverseCanvas;
