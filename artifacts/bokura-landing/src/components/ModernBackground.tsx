import { useEffect, useRef } from "react";

interface RibbonLine {
  yRatio: number;
  amplitude: number;
  wavelength: number;
  speed: number;
  phase: number;
  stroke: string;
  fillTop: string;
  lineWidth: number;
}

/**
 * Lightweight 2D architectural aurora & financial contour canvas rendered at z-[1]
 * cleanly above the CSS fallback backdrop and below z-10 page content.
 * Pauses automatically on tab hide and skips RAF under prefers-reduced-motion.
 */
export function ModernBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let running = !document.hidden;
    let scrollRatio = 0;

    const pointer = {
      x: width * 0.62,
      y: height * 0.34,
      targetX: width * 0.62,
      targetY: height * 0.34,
      active: false,
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const ribbons: RibbonLine[] = [
      {
        yRatio: 0.25,
        amplitude: isMobile ? 26 : 42,
        wavelength: 0.0021,
        speed: 0.00038,
        phase: 0.2,
        stroke: "rgba(56, 189, 248, 0.24)",
        fillTop: "rgba(56, 189, 248, 0.045)",
        lineWidth: 1.35,
      },
      {
        yRatio: 0.31,
        amplitude: isMobile ? 20 : 34,
        wavelength: 0.0026,
        speed: -0.00028,
        phase: 1.8,
        stroke: "rgba(212, 168, 83, 0.17)",
        fillTop: "rgba(212, 168, 83, 0.025)",
        lineWidth: 1.1,
      },
      {
        yRatio: 0.38,
        amplitude: isMobile ? 16 : 26,
        wavelength: 0.0017,
        speed: 0.0002,
        phase: 3.3,
        stroke: "rgba(56, 189, 248, 0.12)",
        fillTop: "transparent",
        lineWidth: 1,
      },
      {
        yRatio: 0.72,
        amplitude: isMobile ? 22 : 36,
        wavelength: 0.002,
        speed: -0.00024,
        phase: 4.5,
        stroke: "rgba(56, 189, 248, 0.15)",
        fillTop: "rgba(30, 64, 175, 0.035)",
        lineWidth: 1.15,
      },
    ];

    const onPointerMove = (e: PointerEvent) => {
      if (isMobile) return;
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    };

    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollRatio = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    };

    const drawFrame = (elapsed: number) => {
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      // Ambient pointer spotlight & architectural grid intersection ticks
      if (!isMobile) {
        const spotX = pointer.active ? pointer.x : width * 0.68;
        const spotY = pointer.active ? pointer.y : height * 0.34;
        const spotlight = ctx.createRadialGradient(spotX, spotY, 0, spotX, spotY, 340);
        spotlight.addColorStop(0, "rgba(56, 189, 248, 0.09)");
        spotlight.addColorStop(0.55, "rgba(212, 168, 83, 0.03)");
        spotlight.addColorStop(1, "rgba(6, 9, 17, 0)");
        ctx.fillStyle = spotlight;
        ctx.fillRect(0, 0, width, height);

        const step = 64;
        const maxRadius = 260;
        const startX = Math.max(0, Math.floor((spotX - maxRadius) / step) * step);
        const endX = Math.min(width, Math.ceil((spotX + maxRadius) / step) * step);
        const startY = Math.max(0, Math.floor((spotY - maxRadius) / step) * step);
        const endY = Math.min(height, Math.ceil((spotY + maxRadius) / step) * step);

        for (let gx = startX; gx <= endX; gx += step) {
          for (let gy = startY; gy <= endY; gy += step) {
            const dist = Math.hypot(gx - spotX, gy - spotY);
            if (dist < maxRadius) {
              const alpha = (1 - dist / maxRadius) * 0.42;
              ctx.fillStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
              ctx.fillRect(gx - 1.5, gy - 1.5, 3, 3);
            }
          }
        }
      }

      const verticalOffset = scrollRatio * 80;
      const stepX = isMobile ? 24 : 16;

      for (const ribbon of ribbons) {
        const baseY = height * ribbon.yRatio - verticalOffset * 0.35;
        const points: Array<{ x: number; y: number }> = [];

        for (let x = 0; x <= width + stepX; x += stepX) {
          const wave =
            Math.sin(x * ribbon.wavelength + elapsed * ribbon.speed + ribbon.phase) *
            ribbon.amplitude;
          const secondary =
            Math.cos(x * ribbon.wavelength * 0.58 - elapsed * ribbon.speed * 0.72) *
            (ribbon.amplitude * 0.42);
          points.push({ x, y: baseY + wave + secondary });
        }

        if (ribbon.fillTop !== "transparent" && points.length > 1) {
          const fillGrad = ctx.createLinearGradient(0, baseY - ribbon.amplitude, 0, baseY + 180);
          fillGrad.addColorStop(0, ribbon.fillTop);
          fillGrad.addColorStop(1, "rgba(6, 9, 17, 0)");

          ctx.beginPath();
          ctx.moveTo(points[0].x, points[0].y);
          for (let i = 1; i < points.length; i++) {
            ctx.lineTo(points[i].x, points[i].y);
          }
          ctx.lineTo(width + stepX, baseY + 180);
          ctx.lineTo(0, baseY + 180);
          ctx.closePath();
          ctx.fillStyle = fillGrad;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.lineWidth = ribbon.lineWidth;
        ctx.strokeStyle = ribbon.stroke;
        for (let i = 0; i < points.length; i++) {
          if (i === 0) ctx.moveTo(points[i].x, points[i].y);
          else ctx.lineTo(points[i].x, points[i].y);
        }
        ctx.stroke();
      }
    };

    const startTime = performance.now();

    const render = (now: number) => {
      if (!running) {
        rafId = 0;
        return;
      }
      drawFrame(now - startTime);
      rafId = requestAnimationFrame(render);
    };

    onScroll();

    if (reducedMotion) {
      drawFrame(0);
    } else {
      rafId = requestAnimationFrame(render);
    }

    const onVisibility = () => {
      running = !document.hidden;
      if (!reducedMotion && running && !rafId) {
        rafId = requestAnimationFrame(render);
      } else if (!running && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    if (!isMobile && !reducedMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      if (!isMobile && !reducedMotion) {
        window.removeEventListener("pointermove", onPointerMove);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none"
    />
  );
}
