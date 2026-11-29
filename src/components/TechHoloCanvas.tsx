import React, { useEffect, useRef } from 'react';

interface TechHoloCanvasProps {
  currentSlide: number;
  scrollProgress: number;
}

interface Node3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  isAccent: boolean;
}

const TechHoloCanvas: React.FC<TechHoloCanvasProps> = ({ currentSlide, scrollProgress }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const slideRef = useRef(0);

  useEffect(() => {
    scrollRef.current = scrollProgress;
    slideRef.current = currentSlide;
  }, [scrollProgress, currentSlide]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / width - 0.5) * 2;
      mouseRef.current.y = (e.clientY / height - 0.5) * 2;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Create clean 3D floating telemetry nodes (not cluttered)
    const nodes: Node3D[] = Array.from({ length: 48 }, (_, i) => ({
      x: (Math.random() - 0.5) * 900,
      y: (Math.random() - 0.5) * 650,
      z: Math.random() * 600 + 100,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: i % 6 === 0 ? 3.4 : 2.1,
      isAccent: i % 5 === 0,
    }));

    // 3D Wireframe Polyhedron vertices for the right-side holographic AI core
    const golden = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, golden, 0], [1, golden, 0], [-1, -golden, 0], [1, -golden, 0],
      [0, -1, golden], [0, 1, golden], [0, -1, -golden], [0, 1, -golden],
      [golden, 0, -1], [golden, 0, 1], [-golden, 0, -1], [-golden, 0, 1],
    ];

    let tick = 0;

    const render = () => {
      tick += 0.008;
      ctx.clearRect(0, 0, width, height);

      const fov = 520;
      const centerX = width * 0.5 + mouseRef.current.x * 28;
      const centerY = height * 0.5 + mouseRef.current.y * 20;

      // 1. Draw subtle 3D perspective floor & ceiling telemetry grid
      ctx.save();
      ctx.strokeStyle = 'rgba(79, 70, 229, 0.075)';
      ctx.lineWidth = 1;
      const horizonY = height * 0.52;
      for (let i = -8; i <= 8; i++) {
        const xTop = centerX + i * 70;
        const xBottom = centerX + i * 260;
        ctx.beginPath();
        ctx.moveTo(xTop, horizonY);
        ctx.lineTo(xBottom, height);
        ctx.stroke();
      }
      const gridOffset = (scrollRef.current * 400) % 45;
      for (let row = 1; row <= 7; row++) {
        const y = horizonY + Math.pow(row / 7, 1.7) * (height - horizonY) + gridOffset * 0.3;
        if (y < height) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }
      }
      ctx.restore();

      // 2. Draw 3D rotating Holographic AI Core on the periphery
      const coreCenterX = width > 900 ? width * 0.84 : width * 0.78;
      const coreCenterY = height * 0.26;
      const radius = width > 900 ? 78 : 52;
      const rotY = tick * 1.1 + scrollRef.current * Math.PI * 2.2 + mouseRef.current.x * 0.5;
      const rotX = tick * 0.7 + mouseRef.current.y * 0.4;

      const projectedVerts = rawVerts.map(([vx, vy, vz]) => {
        // Rotate Y
        const x1 = vx * Math.cos(rotY) - vz * Math.sin(rotY);
        const z1 = vz * Math.cos(rotY) + vx * Math.sin(rotY);
        // Rotate X
        const y2 = vy * Math.cos(rotX) - z1 * Math.sin(rotX);
        const z2 = z1 * Math.cos(rotX) + vy * Math.sin(rotX);

        const scale = fov / (fov + z2 * 45 + 220);
        return {
          x: coreCenterX + x1 * radius * scale,
          y: coreCenterY + y2 * radius * scale,
          z: z2,
        };
      });

      ctx.save();
      for (let i = 0; i < projectedVerts.length; i++) {
        for (let j = i + 1; j < projectedVerts.length; j++) {
          const dx = rawVerts[i][0] - rawVerts[j][0];
          const dy = rawVerts[i][1] - rawVerts[j][1];
          const dz = rawVerts[i][2] - rawVerts[j][2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < 2.1) {
            ctx.strokeStyle = 'rgba(6, 182, 212, 0.22)';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(projectedVerts[i].x, projectedVerts[i].y);
            ctx.lineTo(projectedVerts[j].x, projectedVerts[j].y);
            ctx.stroke();
          }
        }
      }
      projectedVerts.forEach((v, idx) => {
        ctx.fillStyle = idx % 3 === 0 ? 'rgba(244, 63, 94, 0.55)' : 'rgba(79, 70, 229, 0.45)';
        ctx.beginPath();
        ctx.arc(v.x, v.y, 2.6, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // 3. Project & connect 3D Neural Telemetry Nodes
      const projectedNodes = nodes.map((n) => {
        n.x += n.vx;
        n.y += n.vy;
        n.z -= 0.4;
        if (n.z < 60) n.z = 680;
        if (n.x > 520) n.x = -520;
        if (n.x < -520) n.x = 520;
        if (n.y > 400) n.y = -400;
        if (n.y < -400) n.y = 400;

        const scale = fov / (fov + n.z);
        return {
          px: centerX + n.x * scale,
          py: centerY + n.y * scale,
          scale,
          size: n.size * scale,
          isAccent: n.isAccent,
        };
      });

      for (let i = 0; i < projectedNodes.length; i++) {
        const a = projectedNodes[i];
        for (let j = i + 1; j < projectedNodes.length; j++) {
          const b = projectedNodes[j];
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 115) {
            const alpha = (1 - dist / 115) * 0.14;
            ctx.strokeStyle = a.isAccent
              ? `rgba(6, 182, 212, ${alpha})`
              : `rgba(79, 70, 229, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }
        }

        ctx.fillStyle = a.isAccent
          ? `rgba(6, 182, 212, ${Math.min(0.65, a.scale)})`
          : `rgba(79, 70, 229, ${Math.min(0.45, a.scale)})`;
        ctx.beginPath();
        ctx.arc(a.px, a.py, Math.max(1.2, a.size), 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};

export default TechHoloCanvas;
