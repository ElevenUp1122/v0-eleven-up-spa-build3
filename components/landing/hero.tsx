"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [showGlow, setShowGlow] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  useEffect(() => {
    if (isMobile) return; // Disable glow animation on mobile
    const interval = setInterval(() => {
      setShowGlow(true);
      setTimeout(() => setShowGlow(false), 1000);
    }, 7000);
    return () => clearInterval(interval);
  }, [isMobile]);

  // Mouse follower - desktop only
  useEffect(() => {
    if (isMobile) return;
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      container.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      container.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    };

    container.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => container.removeEventListener("mousemove", handleMouseMove);
  }, [isMobile]);

  // Simplified animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: isMobile ? delay * 0.5 : delay }
    })
  };

  return (
    <section
      ref={containerRef}
      id="inicio"
      className="min-h-screen flex items-center justify-center overflow-hidden pt-20 relative"
    >
      {/* Simplified Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Static gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#00F2FE]/8 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-[#4FACFE]/8 rounded-full blur-[80px]" />

        {/* Grid Pattern - hidden on mobile for performance */}
        <div className="hidden md:block absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

        {/* Mouse Follower - desktop only */}
        {!isMobile && (
          <div
            className="absolute w-[500px] h-[500px] rounded-full opacity-15 pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(0,242,254,0.12) 0%, transparent 70%)",
              left: "var(--mouse-x, 50%)",
              top: "var(--mouse-y, 50%)",
              transform: "translate(-50%, -50%)",
              transition: "left 0.2s linear, top 0.2s linear",
            }}
          />
        )}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial="hidden"
          animate="visible"
          custom={0}
          variants={fadeUp}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 mb-6 md:mb-8"
        >
          <Sparkles className="w-4 h-4 text-[#00F2FE]" />
          <span className="text-xs md:text-sm text-white/80">Automacao inteligente para o seu negocio</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial="hidden"
          animate="visible"
          className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] max-w-5xl mx-auto mb-6 md:mb-8"
        >
          <motion.span custom={0.2} variants={fadeUp} className="block text-white">
            Automacao inteligente e
          </motion.span>
          <motion.span custom={0.3} variants={fadeUp} className="block gradient-text">
            sites de alta performance
          </motion.span>
          <motion.span custom={0.4} variants={fadeUp} className="block text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-3 md:mt-4 font-semibold">
            para escalar seu negocio
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial="hidden"
          animate="visible"
          custom={0.5}
          variants={fadeUp}
          className="text-base md:text-xl text-white/60 max-w-2xl mx-auto mb-8 md:mb-12 leading-relaxed px-4"
        >
          com WhatsApp e presenca digital profissional.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial="hidden"
          animate="visible"
          custom={0.6}
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 relative z-20 px-4"
        >
          <a
            href="#contato"
            className={`group w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-[#050505] font-bold text-base md:text-lg rounded-full flex items-center justify-center gap-2 transition-transform duration-200 active:scale-95 ${
              showGlow ? "shadow-[0_0_40px_rgba(0,242,254,0.5)]" : "shadow-[0_0_15px_rgba(0,242,254,0.25)]"
            }`}
          >
            Solicitar proposta
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#como-funciona"
            className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 border border-white/20 text-white font-semibold text-base md:text-lg rounded-full text-center transition-colors duration-200 active:bg-white/10"
          >
            Como funciona
          </a>
        </motion.div>

        {/* Floating Elements - Desktop only */}
        {!isMobile && (
          <>
            <motion.div
              className="absolute top-1/3 left-10 hidden lg:block"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00F2FE]/15 to-[#4FACFE]/15 backdrop-blur-sm border border-white/10 flex items-center justify-center">
                <svg className="w-7 h-7 text-[#00F2FE]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
            </motion.div>

            <motion.div
              className="absolute top-1/2 right-10 hidden lg:block"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#4FACFE]/15 to-[#00F2FE]/15 backdrop-blur-sm border border-white/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-[#4FACFE]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </motion.div>
          </>
        )}
      </div>

      {/* Scroll Indicator - hidden on mobile */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-3 bg-gradient-to-b from-[#00F2FE] to-[#4FACFE] rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
