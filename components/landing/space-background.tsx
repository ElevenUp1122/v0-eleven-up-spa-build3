"use client";

import { useEffect, useRef, useState } from "react";

export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animationFrameId: number;
    let stars: { x: number; y: number; size: number; opacity: number }[] = [];
    let lastTime = 0;
    const fps = isMobile ? 30 : 60; // Limit FPS on mobile
    const frameInterval = 1000 / fps;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
      initializeStars();
    };

    const initializeStars = () => {
      // Fewer stars on mobile
      const density = isMobile ? 20000 : 10000;
      const starCount = Math.min(
        Math.floor((window.innerWidth * window.innerHeight) / density),
        isMobile ? 80 : 200
      );
      stars = [];
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          size: Math.random() * 1.2 + 0.3,
          opacity: Math.random() * 0.6 + 0.2,
        });
      }
    };

    let time = 0;
    const animate = (currentTime: number) => {
      animationFrameId = requestAnimationFrame(animate);
      
      // Throttle frame rate
      const delta = currentTime - lastTime;
      if (delta < frameInterval) return;
      lastTime = currentTime - (delta % frameInterval);

      time += 0.02;

      // Clear
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

      // Draw stars with simple twinkle
      stars.forEach((star, i) => {
        const twinkle = isMobile 
          ? star.opacity 
          : Math.sin(time + i * 0.5) * 0.2 + star.opacity;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${twinkle})`;
        ctx.fill();
      });
    };

    resize();
    window.addEventListener("resize", resize);
    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isMobile]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 0, willChange: "auto" }}
      />
      {/* Static gradient orbs - CSS only, no animation on mobile */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        <div 
          className="absolute w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full opacity-15 md:opacity-20"
          style={{
            top: "5%",
            left: "-15%",
            background: "radial-gradient(circle, rgba(0, 242, 254, 0.12) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div 
          className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full opacity-10 md:opacity-15"
          style={{
            top: "50%",
            right: "-10%",
            background: "radial-gradient(circle, rgba(79, 172, 254, 0.1) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>
    </>
  );
}
