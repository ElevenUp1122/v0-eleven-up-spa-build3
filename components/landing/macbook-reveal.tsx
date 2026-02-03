"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export function MacBookReveal() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [animationPhase, setAnimationPhase] = useState<"idle" | "opening" | "open" | "zooming" | "done">("idle");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let hasTriggered = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered) {
          hasTriggered = true;
          
          // Faster animation on mobile
          const speed = isMobile ? 0.7 : 1;
          
          setAnimationPhase("opening");
          setTimeout(() => setAnimationPhase("open"), 1200 * speed);
          setTimeout(() => setAnimationPhase("zooming"), 2400 * speed);
          setTimeout(() => setAnimationPhase("done"), 3600 * speed);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [isMobile]);

  const getLidRotation = () => (animationPhase === "idle" ? -75 : 0);
  const getScale = () => (animationPhase === "zooming" || animationPhase === "done" ? (isMobile ? 2.5 : 3) : 1);
  const getOpacity = () => (animationPhase === "done" ? 0 : 1);
  const showScreen = animationPhase !== "idle" && animationPhase !== "opening";

  const sectionStyle = animationPhase === "done" 
    ? { 
        height: 0, 
        minHeight: 0,
        overflow: "hidden",
        visibility: "hidden" as const,
      }
    : {
        height: "100vh",
        background: "#050508",
      };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden transition-all duration-500"
      style={sectionStyle}
    >
      {/* Simple background - no heavy animations */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-1/4 left-1/4 w-[300px] md:w-[400px] h-[300px] md:h-[400px] rounded-full blur-[100px] opacity-20"
          style={{ background: "rgba(0,242,254,0.15)" }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-[250px] md:w-[400px] h-[250px] md:h-[400px] rounded-full blur-[100px] opacity-15"
          style={{ background: "rgba(79,172,254,0.12)" }}
        />
      </div>

      {/* Laptop Container */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ 
          opacity: getOpacity(),
          transform: `scale(${getScale()})`,
          transition: `all ${isMobile ? '1s' : '1.5s'} cubic-bezier(0.4, 0, 0.2, 1)`,
        }}
      >
        <div style={{ perspective: "1200px" }}>
          {/* Screen/Lid */}
          <div
            className="relative origin-bottom"
            style={{
              transform: `rotateX(${getLidRotation()}deg)`,
              transition: `transform ${isMobile ? '1s' : '1.5s'} cubic-bezier(0.4, 0, 0.2, 1)`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Screen Frame */}
            <div 
              className="relative w-[90vw] max-w-[600px] md:max-w-[650px] rounded-t-xl md:rounded-t-2xl p-1.5 md:p-2"
              style={{
                background: "linear-gradient(180deg, #2a2a2a 0%, #1a1a1a 50%, #0f0f0f 100%)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
              }}
            >
              {/* Camera */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#0a0a0a] border border-[#333]" />

              {/* Screen */}
              <div 
                className="relative aspect-[16/10] rounded-md md:rounded-lg overflow-hidden bg-[#050505]"
              >
                <div
                  style={{
                    opacity: showScreen ? 1 : 0,
                    transition: "opacity 0.6s ease-out",
                  }}
                  className="absolute inset-0"
                >
                  <Image
                    src="/macbook-screen.png"
                    alt="ElevenUP Website"
                    fill
                    className="object-cover object-top"
                    priority
                    sizes="(max-width: 768px) 90vw, 650px"
                  />
                </div>

                {!showScreen && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-[#00F2FE]/20 border-t-[#00F2FE] animate-spin" />
                  </div>
                )}
              </div>
            </div>

            {/* Bottom bezel */}
            <div 
              className="w-[90vw] max-w-[600px] md:max-w-[650px] h-3 md:h-4 rounded-b-sm"
              style={{ background: "linear-gradient(180deg, #1a1a1a 0%, #0f0f0f 100%)" }}
            />
          </div>

          {/* Hinge */}
          <div className="mx-auto w-[85%]">
            <div 
              className="h-1.5 md:h-2 rounded-sm"
              style={{ background: "linear-gradient(180deg, #333 0%, #1a1a1a 50%, #0a0a0a 100%)" }}
            />
          </div>

          {/* Base */}
          <div className="w-[92vw] max-w-[620px] md:max-w-[680px] mx-auto">
            <div 
              className="h-3 md:h-4 rounded-b-lg md:rounded-b-xl"
              style={{ background: "linear-gradient(180deg, #1f1f1f 0%, #0a0a0a 100%)" }}
            >
              <div className="absolute top-1 left-1/2 -translate-x-1/2 w-20 md:w-28 h-1.5 md:h-2 rounded-sm bg-[#0a0a0a]/60" />
            </div>
          </div>

          {/* Shadow */}
          <div 
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[300px] md:w-[500px] h-8 md:h-12 rounded-full blur-xl opacity-40"
            style={{ background: "rgba(0,0,0,0.5)" }}
          />
        </div>
      </div>

      {/* Bottom fade */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: "linear-gradient(to top, #050505 0%, transparent 100%)" }}
      />
    </section>
  );
}
