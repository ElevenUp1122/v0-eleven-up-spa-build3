"use client";

import { useRef, useState, useEffect } from "react";
import { MessageSquare, Zap, TrendingUp, Palette } from "lucide-react";

const benefits = [
  {
    icon: MessageSquare,
    title: "Automacao WhatsApp Profissional",
    description: "Atendimento automatico, respostas inteligentes e funis de venda rodando 24/7 no WhatsApp.",
  },
  {
    icon: Zap,
    title: "Respostas Instantaneas",
    description: "Seus clientes recebem respostas imediatas, sem espera e sem perder oportunidades.",
  },
  {
    icon: TrendingUp,
    title: "Reducao de Custos",
    description: "Menos equipe operacional, mais eficiencia e maior ROI com automacao.",
  },
  {
    icon: Palette,
    title: "Sites Premium e Conversivos",
    description: "Design profissional, rapido e focado em conversao, nivel agencia premium.",
  },
];

export function WhyChoose() {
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
    <section id="beneficios" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] md:w-[800px] h-[300px] md:h-[400px] bg-gradient-to-b from-[#00F2FE]/5 to-transparent rounded-full blur-[80px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-12 sm:mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight mb-4 sm:mb-6 text-balance">
            Por que escolher a <span className="gradient-text">ElevenUP</span>?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            Solucoes pensadas para gerar mais leads, mais vendas e menos trabalho manual no seu dia a dia.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={`group relative p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#0A0A0A] border border-white/5 overflow-hidden hover:border-[#00F2FE]/20 transition-all duration-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="relative mb-4 sm:mb-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#00F2FE]/20 to-[#4FACFE]/20 flex items-center justify-center">
                  <benefit.icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#00F2FE]" />
                </div>
              </div>

              {/* Content */}
              <div className="relative">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 text-white">
                  {benefit.title}
                </h3>
                <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                  {benefit.description}
                </p>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-br from-[#00F2FE]/5 to-transparent rounded-bl-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
