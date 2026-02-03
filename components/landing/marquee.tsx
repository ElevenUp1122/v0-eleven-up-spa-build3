"use client";

import { useRef, useState, useEffect } from "react";

const services = [
  "Automacao WhatsApp",
  "Chatbot com IA",
  "Sites institucionais",
  "Landing Pages",
  "Funis de vendas",
  "Integracoes API",
  "Atendimento 24/7",
  "Captacao de leads",
];

export function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-12 sm:py-20 relative overflow-hidden">
      {/* Top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00F2FE]/40 to-transparent" />
      
      <div
        className={`relative transition-opacity duration-700 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Marquee Container */}
        <div className="flex overflow-hidden">
          <div 
            className="flex"
            style={isMobile ? {} : { animation: "marquee 30s linear infinite" }}
          >
            {[...services, ...services].map((service, index) => (
              <div
                key={index}
                className="flex items-center gap-4 sm:gap-8 mx-4 sm:mx-8 shrink-0"
              >
                <span className="text-lg sm:text-2xl md:text-3xl font-bold text-white/15 whitespace-nowrap">
                  {service}
                </span>
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gradient-to-r from-[#00F2FE] to-[#4FACFE]" />
              </div>
            ))}
          </div>
          {!isMobile && (
            <div 
              className="flex"
              style={{ animation: "marquee 30s linear infinite" }}
              aria-hidden
            >
              {[...services, ...services].map((service, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 sm:gap-8 mx-4 sm:mx-8 shrink-0"
                >
                  <span className="text-lg sm:text-2xl md:text-3xl font-bold text-white/15 whitespace-nowrap">
                    {service}
                  </span>
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gradient-to-r from-[#00F2FE] to-[#4FACFE]" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      {/* Bottom line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00F2FE]/40 to-transparent" />
    </section>
  );
}
