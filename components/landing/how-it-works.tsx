"use client";

import { useRef, useState, useEffect } from "react";
import { Search, Wrench, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Diagnostico do negocio",
    description: "Entendemos seu negocio, seu publico e seus objetivos.",
  },
  {
    number: "02",
    icon: Wrench,
    title: "Criacao da solucao",
    description: "Desenvolvemos o site e a automacao sob medida para sua empresa.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Escala e otimizacao",
    description: "Sua operacao comeca a rodar no automatico, gerando leads e vendas.",
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="como-funciona" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-[#00F2FE]/5 rounded-full blur-[100px]" />
        <div className="absolute top-0 right-0 w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-[#4FACFE]/5 rounded-full blur-[80px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-12 sm:mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight mb-4 sm:mb-6 text-balance">
            Como <span className="gradient-text">funciona</span>?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            Um processo simples e eficiente para transformar seu negocio.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-10">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`relative transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Connector Line - desktop only */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-14 left-[60%] w-[70%] h-px bg-gradient-to-r from-[#00F2FE]/30 to-transparent" />
              )}

              <div className="group relative p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#0A0A0A] border border-white/5 text-center hover:border-[#00F2FE]/20 transition-colors duration-300">
                {/* Step Number */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] rounded-full">
                  <span className="text-xs sm:text-sm font-bold text-[#050505]">{step.number}</span>
                </div>

                {/* Icon */}
                <div className="mt-3 mb-4 sm:mb-6 flex justify-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#00F2FE]/20 to-[#4FACFE]/20 flex items-center justify-center">
                    <step.icon className="w-6 h-6 sm:w-8 sm:h-8 text-[#00F2FE]" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-white">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
