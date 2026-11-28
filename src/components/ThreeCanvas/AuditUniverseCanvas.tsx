import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface AuditUniverseCanvasProps {
  onProgressChange?: (progress: number, stageTitle: string) => void;
}

export const AuditUniverseCanvas: React.FC<AuditUniverseCanvasProps> = ({ onProgressChange }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const [currentStage, setCurrentStage] = useState<'00' | '01' | '02' | '03' | '04'>('00');
  const [stageTitle, setStageTitle] = useState('00 // CHAOS TELEMETRY');
  const [stageProgressPercent, setStageProgressPercent] = useState(0);

  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, active: false });
  const scrollYRef = useRef(0);
  const smoothScrollRef = useRef(0);

  useEffect(() => {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) {
      setWebglSupported(false);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const isLightMode = () => !document.documentElement.classList.contains('dark');
    scene.fog = new THREE.FogExp2(isLightMode() ? 0xf4efe6 : 0x131b2e, 0.015);

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 0, 18);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const themeObserver = new MutationObserver(() => {
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.setHex(isLightMode() ? 0xf4efe6 : 0x131b2e);
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    // ============================================================================
    // 1. ARCHITECTURAL 3D ASTROLABE SCULPTURE (Positioned on right periphery, never blocks text)
    // ============================================================================
    const astrolabeGroup = new THREE.Group();
    astrolabeGroup.position.set(isMobile ? 2.5 : 5.2, 0.8, -2.0);
    scene.add(astrolabeGroup);

    // Core Wireframe Icosahedron (Terracotta)
    const icoGeo = new THREE.IcosahedronGeometry(2.3, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0xe0531f,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    astrolabeGroup.add(icoMesh);

    // Outer Botanical Teal Gyroscope Ring
    const ringGeo1 = new THREE.TorusGeometry(3.5, 0.018, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x0d9488,
      transparent: true,
      opacity: 0.28,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 2.6;
    astrolabeGroup.add(ring1);

    // Warm Champagne Gold Meridian Ring
    const ringGeo2 = new THREE.TorusGeometry(4.4, 0.014, 16, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xd99b4e,
      transparent: true,
      opacity: 0.24,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI / 3.2;
    astrolabeGroup.add(ring2);

    // Secondary Lower-Left Delicate Astrolabe Accent
    const secondaryGroup = new THREE.Group();
    secondaryGroup.position.set(isMobile ? -2.8 : -6.5, -3.5, -4.0);
    scene.add(secondaryGroup);

    const octGeo = new THREE.OctahedronGeometry(1.9, 1);
    const octMat = new THREE.MeshBasicMaterial({
      color: 0x0d9488,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const octMesh = new THREE.Mesh(octGeo, octMat);
    secondaryGroup.add(octMesh);

    // ============================================================================
    // 2. SILKY 3D TOPOGRAPHIC HARMONIC WAVE RIBBONS
    // ============================================================================
    const waveGroup = new THREE.Group();
    waveGroup.position.set(0, -1.5, -5.0);
    scene.add(waveGroup);

    const waveCount = 7;
    const wavePointsCount = 70;
    const waveLines: { line: THREE.Line; geometry: THREE.BufferGeometry; baseY: number; colorHex: number }[] = [];

    for (let w = 0; w < waveCount; w++) {
      const points: THREE.Vector3[] = [];
      const baseY = (w - waveCount / 2) * 1.35;
      for (let p = 0; p < wavePointsCount; p++) {
        const x = ((p / (wavePointsCount - 1)) - 0.5) * 32;
        points.push(new THREE.Vector3(x, baseY, 0));
      }
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const colorHex = w % 3 === 0 ? 0xe0531f : w % 3 === 1 ? 0x0d9488 : 0xd4a359;
      const material = new THREE.LineBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.14,
      });
      const line = new THREE.Line(geometry, material);
      waveGroup.add(line);
      waveLines.push({ line, geometry, baseY, colorHex });
    }

    // ============================================================================
    // 3. DELICATE LUMINOUS CONSTELLATION NODES (Unlit Spheres — ZERO Dark/Grey Cubes!)
    // ============================================================================
    const count = isMobile ? 48 : 85;
    const sphereGeo = new THREE.SphereGeometry(0.065, 12, 12);
    // MeshBasicMaterial ensures pure, luminous colors with NO dark 3D shadows
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.55,
    });

    const instancedMesh = new THREE.InstancedMesh(sphereGeo, sphereMat, count);
    instancedMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(instancedMesh);

    // Pure Luminous Palette: Terracotta, Botanical Teal, Champagne Gold (Zero Grey!)
    const palette = [
      new THREE.Color(0xe0531f), // Warm Terracotta
      new THREE.Color(0x0d9488), // Botanical Emerald Teal
      new THREE.Color(0xd99b4e), // Warm Champagne Gold
      new THREE.Color(0x2dd4bf), // Soft Mint Teal
    ];

    const nodes = Array.from({ length: count }, (_, i) => {
      // Place nodes in a peripheral ring/halo so the center text area stays clean and airy
      const angle = (i / count) * Math.PI * 2;
      const radiusX = 5.5 + (i % 5) * 1.9;
      const radiusY = 3.2 + (i % 4) * 1.5;

      const gridCol = i % 10;
      const gridRow = Math.floor(i / 10);

      return {
        chaosX: Math.cos(angle) * radiusX + (Math.sin(i * 7) * 1.5),
        chaosY: Math.sin(angle) * radiusY + (Math.cos(i * 5) * 1.2),
        chaosZ: -2.0 - (i % 6) * 0.8,

        gridX: (gridCol - 4.5) * 2.1,
        gridY: (gridRow - 4.0) * 1.5,
        gridZ: -3.5,

        orbitAngle: angle,
        orbitRadius: 4.5 + (i % 6) * 1.3,
        phase: i * 0.45,
        speed: 0.35 + (i % 5) * 0.12,
        scale: i % 4 === 0 ? 1.35 : 0.85,
        color: palette[i % palette.length],
      };
    });

    const dummyMatrix = new THREE.Matrix4();
    const dummyPosition = new THREE.Vector3();
    const dummyScale = new THREE.Vector3();

    nodes.forEach((n, i) => {
      instancedMesh.setColorAt(i, n.color);
    });
    if (instancedMesh.instanceColor) {
      instancedMesh.instanceColor.needsUpdate = true;
    }

    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
      mouse.current.active = true;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        mouse.current.targetX = (touch.clientX / window.innerWidth) * 2 - 1;
        mouse.current.targetY = -(touch.clientY / window.innerHeight) * 2 + 1;
        mouse.current.active = true;
      }
    };

    const handlePointerLeave = () => {
      mouse.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handlePointerLeave, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1000);
      const rawTargetProgress = Math.min(Math.max(scrollYRef.current / maxScroll, 0), 1);
      smoothScrollRef.current += (rawTargetProgress - smoothScrollRef.current) * 0.06;
      const t = prefersReducedMotion ? rawTargetProgress : smoothScrollRef.current;

      // Smooth pointer damping
      mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.08;
      mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.08;

      // Story Stage Telemetry
      let stage: '00' | '01' | '02' | '03' | '04' = '00';
      let title = '00 // CHAOS TELEMETRY';
      if (t < 0.20) {
        stage = '00';
        title = '00 // CHAOS TELEMETRY';
      } else if (t < 0.42) {
        stage = '01';
        title = '01 // ORDER & RECONCILIATION';
      } else if (t < 0.65) {
        stage = '02';
        title = '02 // ANOMALIES & SYSTEMS';
      } else if (t < 0.85) {
        stage = '03';
        title = '03 // NEURAL CONSTELLATION';
      } else {
        stage = '04';
        title = '04 // AUDIT-READY HORIZON';
      }

      setCurrentStage(stage);
      setStageTitle(title);
      setStageProgressPercent(Math.round(t * 100));
      if (onProgressChange) {
        onProgressChange(t, title);
      }

      // 1. Animate 3D Architectural Astrolabe Sculpture with scroll & pointer parallax
      icoMesh.rotation.x = elapsedTime * 0.22 + t * 3.2;
      icoMesh.rotation.y = elapsedTime * 0.18 + mouse.current.x * 0.4;
      ring1.rotation.z = elapsedTime * 0.32 + t * 2.0;
      ring1.rotation.y = mouse.current.x * 0.35;
      ring2.rotation.z = -elapsedTime * 0.25;
      ring2.rotation.x = Math.PI / 3.2 + mouse.current.y * 0.35;

      astrolabeGroup.position.y = 0.8 + Math.sin(elapsedTime * 0.6) * 0.35 + (t * -1.2);
      astrolabeGroup.rotation.y = mouse.current.x * 0.25;
      astrolabeGroup.rotation.x = -mouse.current.y * 0.25;

      octMesh.rotation.x = -elapsedTime * 0.2 + t * 2.5;
      octMesh.rotation.y = elapsedTime * 0.24;

      // 2. Animate Topographic Harmonic Wave Lines
      waveLines.forEach((wObj, wIdx) => {
        const posAttr = wObj.geometry.getAttribute('position') as THREE.BufferAttribute;
        for (let p = 0; p < wavePointsCount; p++) {
          const x = posAttr.getX(p);
          const wave1 = Math.sin(x * 0.32 + elapsedTime * 0.7 + wIdx * 0.6 + t * 5.0) * 0.45;
          const wave2 = Math.cos(x * 0.18 - elapsedTime * 0.45 + wIdx) * 0.25;
          const pointerRipple = mouse.current.active
            ? Math.sin((x - mouse.current.x * 10) * 0.5) * 0.22
            : 0;
          posAttr.setY(p, wObj.baseY + wave1 + wave2 + pointerRipple);
        }
        posAttr.needsUpdate = true;
      });

      // 3. Animate Luminous Constellation Nodes across Stages + Pointer Repulsion
      const pointerWorldX = mouse.current.x * 11;
      const pointerWorldY = mouse.current.y * 7;

      for (let i = 0; i < count; i++) {
        const n = nodes[i];
        const floatX = Math.cos(elapsedTime * n.speed + n.phase) * 0.35;
        const floatY = Math.sin(elapsedTime * n.speed + n.phase) * 0.35;

        let posX = 0;
        let posY = 0;
        let posZ = n.chaosZ;

        const orbitX = Math.cos(n.orbitAngle + t * 3.5 + elapsedTime * 0.12) * n.orbitRadius;
        const orbitY = Math.sin(n.orbitAngle + t * 3.5 + elapsedTime * 0.12) * (n.orbitRadius * 0.65);

        if (t < 0.35) {
          const localT = t / 0.35;
          const ease = localT * localT * (3 - 2 * localT);
          posX = n.chaosX + (n.gridX - n.chaosX) * ease + floatX;
          posY = n.chaosY + (n.gridY - n.chaosY) * ease + floatY;
        } else if (t < 0.72) {
          const localT = (t - 0.35) / 0.37;
          const ease = localT * localT * (3 - 2 * localT);
          posX = n.gridX + (orbitX - n.gridX) * ease + floatX;
          posY = n.gridY + (orbitY - n.gridY) * ease + floatY;
        } else {
          const localT = (t - 0.72) / 0.28;
          const ease = localT * localT * (3 - 2 * localT);
          posX = orbitX + (n.gridX - orbitX) * ease + floatX;
          posY = orbitY + (n.gridY - orbitY) * ease + floatY;
        }

        // Interactive pointer/touch repulsion
        if (mouse.current.active) {
          const dx = posX - pointerWorldX;
          const dy = posY - pointerWorldY;
          const distSq = dx * dx + dy * dy;
          if (distSq < 12.0 && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const push = (1 - dist / Math.sqrt(12.0)) * 1.4;
            posX += (dx / dist) * push;
            posY += (dy / dist) * push;
          }
        }

        dummyPosition.set(posX, posY, posZ);
        const pulseScale = n.scale * (0.9 + Math.sin(elapsedTime * 1.8 + n.phase) * 0.18);
        dummyScale.set(pulseScale, pulseScale, pulseScale);

        dummyMatrix.identity();
        dummyMatrix.scale(dummyScale);
        dummyMatrix.setPosition(dummyPosition);
        instancedMesh.setMatrixAt(i, dummyMatrix);
      }

      instancedMesh.instanceMatrix.needsUpdate = true;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      themeObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handlePointerLeave);
      sphereGeo.dispose();
      sphereMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      octGeo.dispose();
      octMat.dispose();
      waveLines.forEach((w) => {
        w.geometry.dispose();
        (w.line.material as THREE.Material).dispose();
      });
      renderer.dispose();
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {webglSupported ? (
        <div ref={mountRef} className="w-full h-full" />
      ) : (
        <div className="w-full h-full bg-[var(--bg-canvas)] opacity-60 flex items-center justify-center">
          <div className="w-full h-full bg-[radial-gradient(#e0531f_1px,transparent_1px)] [background-size:32px_32px] opacity-20" />
        </div>
      )}

      {/* Compact Floating 3D Narrative Telemetry Pill (Bottom Left) */}
      <div className="fixed bottom-6 left-6 z-30 pointer-events-auto">
        <aside
          role="region"
          aria-label="3D Journey Stage Status"
          className="hidden md:flex items-center gap-3 px-4 py-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--card-bg)]/95 backdrop-blur-xl shadow-lg transition-all duration-300"
        >
          <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-ping" />
          <span className="font-mono text-[11px] font-bold text-[var(--accent)] tracking-wider">
            STAGE {currentStage}
          </span>
          <span className="text-[var(--border-hairline)]">|</span>
          <span className="font-mono text-[11px] text-[var(--text-primary)] font-medium tracking-wide">
            {stageTitle.split('//')[1]?.trim() || stageTitle}
          </span>
          <div className="w-14 bg-[var(--border-hairline)] h-1 rounded-full overflow-hidden ml-1">
            <div
              className="h-full bg-gradient-to-r from-[#e0531f] to-[#0d9488] transition-all duration-150"
              style={{ width: `${Math.max(8, stageProgressPercent)}%` }}
            />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default AuditUniverseCanvas;
