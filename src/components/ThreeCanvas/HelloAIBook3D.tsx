import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createFrontCoverTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1408;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Solid flat crimson hardcover matching screenshot
    ctx.fillStyle = '#A8264A';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle bookbinding hinge groove along the spine edge
    ctx.fillStyle = '#8F1E3D';
    ctx.fillRect(42, 0, 10, canvas.height);

    // Bold title "Hello" / "AI"
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 184px "Inter Tight", system-ui, -apple-system, sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText('Hello', 102, 138);
    ctx.fillText('AI', 102, 326);

    // Author name bottom-left
    ctx.fillStyle = '#F7DFE6';
    ctx.font = '500 56px "Inter Tight", system-ui, -apple-system, sans-serif';
    ctx.fillText('Kasak Batra', 102, 1210);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createBackCoverTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1408;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#9A2143';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#F7DFE6';
    ctx.font = '700 54px "Inter Tight", system-ui, -apple-system, sans-serif';
    ctx.fillText('Hello AI', 110, 180);

    ctx.font = '400 40px "Inter Tight", system-ui, -apple-system, sans-serif';
    ctx.fillText('A Friendly Introduction to', 110, 270);
    ctx.fillText('Machine Learning', 110, 326);

    ctx.fillStyle = '#EBC2CE';
    ctx.font = '400 34px "Inter Tight", system-ui, -apple-system, sans-serif';
    ctx.fillText('Published by Eliva Press', 110, 1170);
    ctx.fillText('ISBN 9999331718', 110, 1226);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createSpineTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1408;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#891D3B';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(128, 704);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 58px "Inter Tight", system-ui, -apple-system, sans-serif';
    ctx.fillText('Hello AI  ·  Kasak Batra', 0, 0);
    ctx.restore();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createPageEdgeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#EFECE5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#DDD9CE';
    for (let x = 8; x < canvas.width; x += 12) {
      ctx.fillRect(x, 0, 2, canvas.height);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export const StaticHelloAIBookFallback: React.FC = () => (
  <div className="mx-auto w-[250px] sm:w-[275px] aspect-[10/13.6] relative select-none">
    {/* Hardcover spine edge */}
    <div className="absolute inset-y-0 left-0 w-3 bg-[#841C39] rounded-l-[4px]" />
    {/* Crisp page edge */}
    <div className="absolute top-[5px] bottom-[5px] right-0 w-[10px] bg-[#EFECE5] rounded-r-[2px]" />
    {/* Front cover */}
    <div className="absolute inset-y-0 left-2 right-[8px] bg-[#A8264A] rounded-r-[3px] p-7 flex flex-col justify-between">
      <div className="font-display font-extrabold text-[44px] leading-[0.98] tracking-[-0.03em] text-white">
        Hello
        <br />
        AI
      </div>
      <div className="text-[14px] font-medium text-[#F5D6DF]">Kasak Batra</div>
    </div>
  </div>
);

const HelloAIBook3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setFallback(true);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 340;
    const height = container.clientHeight || 400;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 0.12, 6.2);

    // Calm studio lighting (no dramatic neon/glows)
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffaf4, 1.05);
    keyLight.position.set(3.2, 4.0, 5.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xeef2ef, 0.45);
    fillLight.position.set(-4.0, -1.0, 3.0);
    scene.add(fillLight);

    // Hardcover book geometry
    const frontTex = createFrontCoverTexture();
    const backTex = createBackCoverTexture();
    const spineTex = createSpineTexture();
    const pagesTex = createPageEdgeTexture();

    const bookGroup = new THREE.Group();

    const pageMat = new THREE.MeshStandardMaterial({
      map: pagesTex,
      roughness: 0.9,
      metalness: 0.0,
    });
    const coverMatFront = new THREE.MeshStandardMaterial({
      map: frontTex,
      roughness: 0.62,
      metalness: 0.04,
    });
    const coverMatBack = new THREE.MeshStandardMaterial({
      map: backTex,
      roughness: 0.68,
      metalness: 0.04,
    });
    const spineMat = new THREE.MeshStandardMaterial({
      map: spineTex,
      roughness: 0.65,
      metalness: 0.04,
    });

    // BoxGeometry material order: +x (pages), -x (spine), +y (top pages), -y (bottom pages), +z (front), -z (back)
    const geometry = new THREE.BoxGeometry(2.38, 3.24, 0.36);
    const materials = [pageMat, spineMat, pageMat, pageMat, coverMatFront, coverMatBack];
    const bookMesh = new THREE.Mesh(geometry, materials);
    bookGroup.add(bookMesh);

    // Default calm three-quarter angle matching editorial book presentation
    bookGroup.rotation.set(0.05, -0.26, 0);
    scene.add(bookGroup);

    // Pointer drag + scroll-driven turn state
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragRotY = -0.26;
    let dragRotX = 0.05;
    let scrollRotY = 0;

    const updateScrollAngle = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
      scrollRotY = (progress - 0.5) * 0.55;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      container.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      dragRotY += dx * 0.0085;
      dragRotX = Math.max(-0.45, Math.min(0.45, dragRotX + dy * 0.006));
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (container.hasPointerCapture(e.pointerId)) {
        container.releasePointerCapture(e.pointerId);
      }
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 340;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    updateScrollAngle();
    window.addEventListener('scroll', updateScrollAngle, { passive: true });
    window.addEventListener('resize', onResize);
    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointercancel', onPointerUp);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const targetY = dragRotY + scrollRotY;
      bookGroup.rotation.y += (targetY - bookGroup.rotation.y) * 0.08;
      bookGroup.rotation.x += (dragRotX - bookGroup.rotation.x) * 0.08;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollAngle);
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointercancel', onPointerUp);

      geometry.dispose();
      [frontTex, backTex, spineTex, pagesTex].forEach((t) => t.dispose());
      [pageMat, coverMatFront, coverMatBack, spineMat].forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return <StaticHelloAIBookFallback />;
  }

  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      <div
        ref={mountRef}
        role="img"
        aria-label="Interactive 3D hardcover of Hello AI by Kasak Batra. Drag to rotate."
        className="w-full h-[360px] sm:h-[400px] cursor-grab active:cursor-grabbing touch-none"
      />
      <p className="text-center text-[12px] text-[#8EA198] mt-1 select-none">
        Drag to turn the book
      </p>
    </div>
  );
};

export default HelloAIBook3D;
