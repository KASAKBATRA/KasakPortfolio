import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function createFrontCoverTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1408;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Rich linen crimson hardcover
    ctx.fillStyle = '#A8264A';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle woven cloth micro-grain
    ctx.fillStyle = 'rgba(255, 255, 255, 0.025)';
    for (let y = 0; y < canvas.height; y += 6) {
      ctx.fillRect(0, y, canvas.width, 1);
    }
    ctx.fillStyle = 'rgba(0, 0, 0, 0.03)';
    for (let x = 0; x < canvas.width; x += 6) {
      ctx.fillRect(x, 0, 1, canvas.height);
    }

    // Bookbinding hinge groove along the spine edge
    ctx.fillStyle = '#841B38';
    ctx.fillRect(42, 0, 14, canvas.height);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fillRect(56, 0, 3, canvas.height);

    // Subtle cream architectural frame rule
    ctx.strokeStyle = 'rgba(223, 216, 169, 0.28)';
    ctx.lineWidth = 3;
    ctx.strokeRect(92, 92, canvas.width - 150, canvas.height - 184);

    // Bold title "Hello" / "AI"
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 186px "Inter Tight", system-ui, -apple-system, sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText('Hello', 124, 154);
    ctx.fillText('AI', 124, 342);

    // Subtitle in soft cream
    ctx.fillStyle = '#DFD8A9';
    ctx.font = '500 38px "Inter Tight", system-ui, -apple-system, sans-serif';
    ctx.fillText('A Friendly Introduction to', 128, 566);
    ctx.fillText('Machine Learning', 128, 616);

    // Author name bottom-left
    ctx.fillStyle = '#F7DFE6';
    ctx.font = '600 54px "Inter Tight", system-ui, -apple-system, sans-serif';
    ctx.fillText('Kasak', 124, 1188);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createBackCoverTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1408;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#971F41';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(223, 216, 169, 0.22)';
    ctx.lineWidth = 3;
    ctx.strokeRect(72, 92, canvas.width - 150, canvas.height - 184);

    ctx.fillStyle = '#F7DFE6';
    ctx.font = '700 56px "Inter Tight", system-ui, -apple-system, sans-serif';
    ctx.fillText('Hello AI', 118, 180);

    ctx.font = '400 40px "Inter Tight", system-ui, -apple-system, sans-serif';
    ctx.fillText('A Friendly Introduction to', 118, 270);
    ctx.fillText('Machine Learning', 118, 326);

    ctx.fillStyle = '#DFD8A9';
    ctx.font = '400 34px "Inter Tight", system-ui, -apple-system, sans-serif';
    ctx.fillText('Published by Eliva Press', 118, 1150);
    ctx.fillText('ISBN 9999331718', 118, 1208);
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
    ctx.fillStyle = '#871C3A';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle cream spine bands
    ctx.fillStyle = '#DFD8A9';
    ctx.fillRect(20, 120, canvas.width - 40, 8);
    ctx.fillRect(20, canvas.height - 128, canvas.width - 40, 8);

    ctx.save();
    ctx.translate(128, 704);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 54px "Inter Tight", system-ui, -apple-system, sans-serif';
    ctx.fillText('Hello AI  ·  Kasak', 0, 0);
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
    ctx.fillStyle = '#F2EFE7';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let x = 6; x < canvas.width; x += 9) {
      ctx.fillStyle = x % 18 === 0 ? '#D8D3C6' : '#E5E1D6';
      ctx.fillRect(x, 0, 2, canvas.height);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export const StaticHelloAIBookFallback: React.FC = () => (
  <div className="mx-auto w-[250px] sm:w-[275px] aspect-[10/13.6] relative select-none">
    <div className="absolute inset-y-0 left-0 w-3 bg-[#841C39] rounded-l-[4px]" />
    <div className="absolute top-[5px] bottom-[5px] right-0 w-[10px] bg-[#EFECE5] rounded-r-[2px]" />
    <div className="absolute inset-y-0 left-2 right-[8px] bg-[#A8264A] rounded-r-[3px] p-7 flex flex-col justify-between">
      <div className="font-display font-extrabold text-[44px] leading-[0.98] tracking-[-0.03em] text-white">
        Hello
        <br />
        AI
      </div>
      <div className="text-[14px] font-medium text-[#F5D6DF]">Kasak</div>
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

    const isSoftwareGl = (() => {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 420;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 6.7);

    // Procedural studio environment for subtle hardcover & gilt trim reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Warm key + cool hemisphere fill + rim light
    const hemiLight = new THREE.HemisphereLight(0xf6f8f4, 0x14261f, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e8, 1.35);
    keyLight.position.set(3.5, 4.4, 5.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd9e8df, 0.75);
    rimLight.position.set(-4.2, 2.0, -3.5);
    scene.add(rimLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const frontTex = createFrontCoverTexture();
    const backTex = createBackCoverTexture();
    const spineTex = createSpineTexture();
    const pagesTex = createPageEdgeTexture();
    [frontTex, backTex, spineTex, pagesTex].forEach((tex) => {
      tex.anisotropy = Math.min(maxAniso, 8);
    });

    // Composite multi-part hardcover book (overhanging boards, curved spine, recessed pages, gilt bands, ribbon)
    const bookGroup = new THREE.Group();

    const boardWidth = 2.42;
    const boardHeight = 3.28;
    const boardThickness = 0.045;
    const bookDepth = 0.38;

    const frontMat = new THREE.MeshStandardMaterial({
      map: frontTex,
      roughness: 0.62,
      metalness: 0.06,
    });
    const backMat = new THREE.MeshStandardMaterial({
      map: backTex,
      roughness: 0.66,
      metalness: 0.06,
    });
    const clothEdgeMat = new THREE.MeshStandardMaterial({
      color: 0x8a1c3a,
      roughness: 0.72,
      metalness: 0.05,
    });
    const spineMat = new THREE.MeshStandardMaterial({
      map: spineTex,
      roughness: 0.58,
      metalness: 0.08,
    });
    const pageMat = new THREE.MeshStandardMaterial({
      map: pagesTex,
      roughness: 0.92,
      metalness: 0.0,
    });
    const giltMat = new THREE.MeshStandardMaterial({
      color: 0xdfd8a9,
      roughness: 0.28,
      metalness: 0.78,
    });
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: 0xc9355d,
      roughness: 0.45,
      metalness: 0.12,
    });

    // 1. Front hardcover board
    const frontBoardGeo = new THREE.BoxGeometry(boardWidth, boardHeight, boardThickness);
    const frontBoard = new THREE.Mesh(frontBoardGeo, [
      clothEdgeMat,
      clothEdgeMat,
      clothEdgeMat,
      clothEdgeMat,
      frontMat,
      clothEdgeMat,
    ]);
    frontBoard.position.z = bookDepth / 2 - boardThickness / 2;
    bookGroup.add(frontBoard);

    // 2. Back hardcover board
    const backBoardGeo = new THREE.BoxGeometry(boardWidth, boardHeight, boardThickness);
    const backBoard = new THREE.Mesh(backBoardGeo, [
      clothEdgeMat,
      clothEdgeMat,
      clothEdgeMat,
      clothEdgeMat,
      clothEdgeMat,
      backMat,
    ]);
    backBoard.position.z = -bookDepth / 2 + boardThickness / 2;
    bookGroup.add(backBoard);

    // 3. Recessed page block (slightly inset from board edges for authentic overhang)
    const pageBlockGeo = new THREE.BoxGeometry(boardWidth - 0.12, boardHeight - 0.12, bookDepth - boardThickness * 2);
    const pageBlock = new THREE.Mesh(pageBlockGeo, pageMat);
    pageBlock.position.x = 0.02;
    bookGroup.add(pageBlock);

    // 4. Spine assembly
    const spineGeo = new THREE.BoxGeometry(0.06, boardHeight, bookDepth);
    const spineMesh = new THREE.Mesh(spineGeo, [
      clothEdgeMat,
      spineMat,
      clothEdgeMat,
      clothEdgeMat,
      clothEdgeMat,
      clothEdgeMat,
    ]);
    spineMesh.position.x = -boardWidth / 2;
    bookGroup.add(spineMesh);

    // 5. Raised gilt binding bands along spine
    const bandGeo = new THREE.BoxGeometry(0.082, 0.045, bookDepth + 0.014);
    const bandTop = new THREE.Mesh(bandGeo, giltMat);
    bandTop.position.set(-boardWidth / 2, boardHeight * 0.36, 0);
    const bandBottom = new THREE.Mesh(bandGeo, giltMat);
    bandBottom.position.set(-boardWidth / 2, -boardHeight * 0.36, 0);
    bookGroup.add(bandTop, bandBottom);

    // 6. Satin bookmark ribbon peeking from bottom edge
    const ribbonGeo = new THREE.BoxGeometry(0.11, 0.42, 0.012);
    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbonMesh.position.set(0.35, -boardHeight / 2 - 0.14, 0.02);
    ribbonMesh.rotation.z = -0.14;
    ribbonMesh.rotation.x = 0.08;
    bookGroup.add(ribbonMesh);

    bookGroup.rotation.set(0.08, -0.35, 0);
    scene.add(bookGroup);

    // Pointer drag + scroll-choreographed 3D showcase state
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragRotY = -0.22;
    let dragRotX = 0.06;
    let scrollRotY = -0.55;
    let scrollRotX = 0.16;
    let scrollRotZ = -0.04;
    let scrollPosY = -0.18;

    const updateScrollChoreography = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
      // Sweep cleanly from showing the spine & front cover through to the crisp pages edge
      scrollRotY = (progress - 0.5) * 1.45;
      scrollRotX = (0.5 - progress) * 0.34;
      scrollRotZ = Math.sin(progress * Math.PI) * 0.055;
      scrollPosY = (progress - 0.5) * 0.32;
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
      dragRotY += dx * 0.009;
      dragRotX = Math.max(-0.55, Math.min(0.55, dragRotX + dy * 0.0065));
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (container.hasPointerCapture(e.pointerId)) {
        container.releasePointerCapture(e.pointerId);
      }
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    updateScrollChoreography();
    window.addEventListener('scroll', updateScrollChoreography, { passive: true });
    window.addEventListener('resize', onResize);
    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointercancel', onPointerUp);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      const targetY = dragRotY + scrollRotY;
      const targetX = dragRotX + scrollRotX;
      const gentleBob = Math.sin(elapsed * 1.4) * 0.045;

      bookGroup.rotation.y = THREE.MathUtils.damp(bookGroup.rotation.y, targetY, 6, delta);
      bookGroup.rotation.x = THREE.MathUtils.damp(bookGroup.rotation.x, targetX, 6, delta);
      bookGroup.rotation.z = THREE.MathUtils.damp(bookGroup.rotation.z, scrollRotZ, 5, delta);
      bookGroup.position.y = THREE.MathUtils.damp(bookGroup.position.y, scrollPosY + gentleBob, 5, delta);

      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('scroll', updateScrollChoreography);
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointercancel', onPointerUp);

      [frontBoardGeo, backBoardGeo, pageBlockGeo, spineGeo, bandGeo, ribbonGeo].forEach((g) =>
        g.dispose()
      );
      [frontTex, backTex, spineTex, pagesTex].forEach((t) => t.dispose());
      [frontMat, backMat, clothEdgeMat, spineMat, pageMat, giltMat, ribbonMat].forEach((m) =>
        m.dispose()
      );
      envTarget.dispose();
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
    <div className="relative mx-auto w-full max-w-[360px]">
      <div
        ref={mountRef}
        role="img"
        aria-label="Interactive 3D hardcover of Hello AI by Kasak. Scroll or drag to rotate."
        className="w-full h-[380px] sm:h-[420px] cursor-grab active:cursor-grabbing touch-none"
      />
      <p className="text-center text-[12px] text-[#8EA198] mt-1 select-none">
        Scroll or drag to turn the book
      </p>
    </div>
  );
};

export default HelloAIBook3D;
