import { memo, useEffect, useRef } from 'react';

interface DepthParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  baseRadius: number;
  tone: 'gold' | 'bronze' | 'ivory';
  phase: number;
}

export const GlobalParticles3D = memo(function GlobalParticles3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const logoLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let time = 0;

    let targetCamX = 0;
    let targetCamY = 0;
    let camX = 0;
    let camY = 0;
    let scrollProgress = 0;

    const DEPTH = 1000;
    const FOV = 520;
    const COUNT = window.innerWidth < 640 ? 48 : 95;
    const particles: DepthParticle[] = [];

    const initParticles = () => {
      particles.length = 0;
      const spreadX = Math.max(width * 1.3, 1350);
      const spreadY = Math.max(height * 1.25, 920);

      for (let i = 0; i < COUNT; i++) {
        const roll = i % 10;
        const tone: DepthParticle['tone'] =
          roll < 5 ? 'gold' : roll < 8 ? 'bronze' : 'ivory';
        particles.push({
          x: (Math.random() - 0.5) * spreadX,
          y: (Math.random() - 0.5) * spreadY,
          z: 40 + Math.random() * (DEPTH - 60),
          vx: (Math.random() - 0.5) * 0.14,
          vy: -0.06 - Math.random() * 0.14,
          vz: -0.24 - Math.random() * 0.28,
          baseRadius: i % 7 === 0 ? 3.2 : 1.1 + Math.random() * 1.2,
          tone,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particles.length === 0) initParticles();
    };

    const colorRgb = (tone: DepthParticle['tone']) => {
      if (tone === 'gold') return '212, 175, 115';
      if (tone === 'bronze') return '136, 98, 57';
      return '235, 232, 226';
    };

    // const drawArchitecturalEllipses = (rotY: number, rotX: number) => {
    //   // Subtle 3D metallic rings echoing the sculptural O-curve of OS Group's logo
    //   const cx = width * 0.5 + camX * 28;
    //   const cy = height * 0.5 + camY * 22;
    //   const baseRx = Math.min(width * 0.36, 460);
    //   const baseRy = baseRx * 0.54;

    //   ctx.save();
    //   ctx.translate(cx, cy);

    //   // Outer primary champagne arc
    //   ctx.save();
    //   ctx.rotate(-0.14 + rotY * 0.25 + scrollProgress * 0.35);
    //   ctx.scale(1, Math.max(0.55, 0.85 - Math.abs(rotX) * 0.4));
    //   ctx.beginPath();
    //   ctx.ellipse(0, 0, baseRx, baseRy, 0, 0, Math.PI * 2);
    //   ctx.strokeStyle = 'rgba(212, 175, 115, 0.08)';
    //   ctx.lineWidth = 1.1;
    //   ctx.stroke();
    //   ctx.restore();

    //   // Inner counter-tilted bronze arc
    //   ctx.save();
    //   ctx.rotate(0.22 - rotY * 0.35 - scrollProgress * 0.45);
    //   ctx.scale(1, Math.max(0.5, 0.78 + rotX * 0.3));
    //   ctx.beginPath();
    //   ctx.ellipse(0, 0, baseRx * 0.78, baseRy * 0.78, 0, 0, Math.PI * 2);
    //   ctx.strokeStyle = 'rgba(136, 98, 57, 0.09)';
    //   ctx.lineWidth = 1;
    //   ctx.stroke();
    //   ctx.restore();

    //   ctx.restore();
    // };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReduced) {
        time += 0.014;
      }

      camX += (targetCamX - camX) * 0.045;
      camY += (targetCamY - camY) * 0.045;

      const angleY = camX * 0.14 + scrollProgress * 0.16;
      const angleX = -camY * 0.1;

      // Sync 3D CSS perspective of the subtle embossed OS logo centerpiece
      if (logoLayerRef.current) {
        const degY = (camX * 14 + Math.sin(scrollProgress * Math.PI) * 8).toFixed(2);
        const degX = (-camY * 10).toFixed(2);
        const scaleVal = (1 + scrollProgress * 0.08).toFixed(3);
        logoLayerRef.current.style.transform = `perspective(1200px) rotateX(${degX}deg) rotateY(${degY}deg) scale(${scaleVal})`;
      }

      // drawArchitecturalEllipses(angleY, angleX);

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const spreadX = Math.max(width * 1.3, 1350);
      const spreadY = Math.max(height * 1.25, 920);

      // Update and render realistic 3D depth-of-field particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;

          if (p.z < 30 || p.y < -spreadY * 0.55) {
            p.z = DEPTH;
            p.x = (Math.random() - 0.5) * spreadX;
            p.y = (Math.random() - 0.5) * spreadY;
          }
        }

        const zCentered = p.z - DEPTH * 0.45;
        const rx = p.x * cosY - zCentered * sinY;
        const rz1 = p.x * sinY + zCentered * cosY;
        const ry = p.y * cosX - rz1 * sinX;
        const rz = Math.max(80, p.y * sinX + rz1 * cosX + DEPTH * 0.45);

        const scale = FOV / (FOV + rz);
        const sx = width * 0.5 + (rx + camX * 95) * scale;
        const sy = height * 0.5 + (ry + camY * 70) * scale;

        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) continue;

        // Focal depth-of-field: particles very close to camera bloom softly; mid-plane stays crisp
        const twinkle = 0.78 + 0.22 * Math.sin(time * 1.4 + p.phase);
        const rgb = colorRgb(p.tone);

        if (rz < 260) {
          // Near-camera soft optical bokeh orb
          const r = p.baseRadius * scale * 5.2;
          const alpha = Math.min(0.14, scale * 0.12) * twinkle;
          const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, r);
          grad.addColorStop(0, `rgba(${rgb}, ${alpha.toFixed(3)})`);
          grad.addColorStop(0.5, `rgba(${rgb}, ${(alpha * 0.35).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(sx, sy, r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Sharp metallic dust fleck in architectural focus
          const r = Math.max(0.7, p.baseRadius * scale * 1.15);
          const alpha = Math.min(0.55, Math.max(0.1, scale * 0.65)) * twinkle;
          ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced && !document.hidden) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      targetCamX = e.clientX / width - 0.5;
      targetCamY = e.clientY / height - 0.5;
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress = window.scrollY / maxScroll;
    };

    const onVisibilityChange = () => {
      if (!document.hidden && !prefersReduced) {
        window.cancelAnimationFrame(rafId);
        drawFrame();
      }
    };

    resize();
    onScroll();
    drawFrame();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-canvas">
      {/* Subtle architectural tower depth vignette anchored to OS Group palette */}
      <img
        src="/images/tower-facade.jpg"
        alt=""
        width={1280}
        height={714}
        className="h-full w-full object-cover opacity-[0.055] grayscale-[35%]"
      />
      <div className="absolute inset-0 bg-radial from-transparent via-canvas/75 to-canvas" />

      {/* 3D Perspective Sculptural OS Group Emblem Watermark */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          ref={logoLayerRef}
          className="transition-transform duration-200 ease-out will-change-transform"
        >
          <img
            src="/brand/os-logo-mark.png"
            alt=""
            width={841}
            height={339}
            className="w-[min(72vw,760px)] opacity-[0.055] select-none drop-shadow-[0_0_60px_rgba(212,175,115,0.18)]"
          />
        </div>
      </div>

      {/* Realistic 3D Depth-of-Field Gold Particles & Sculptural Rings */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
});
