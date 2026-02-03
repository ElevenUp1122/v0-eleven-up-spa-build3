"use client";

import { useRef, useState, useEffect } from "react";
import { ArrowRight, Globe, MessageCircle, BarChart3, Layers } from "lucide-react";
import { WhatsAppChat } from "./whatsapp-chat";

const features = [
  { 
    icon: MessageCircle, 
    label: "WhatsApp",
    title: "Automacao WhatsApp",
    description: "Chatbots inteligentes com IA que atendem seus clientes 24/7, qualificam leads automaticamente e fecham vendas."
  },
  { 
    icon: Globe, 
    label: "Sites",
    title: "Criacao de Sites",
    description: "Sites profissionais de alta performance, landing pages que convertem e lojas virtuais completas."
  },
  { 
    icon: BarChart3, 
    label: "Analytics",
    title: "Analytics e Metricas",
    description: "Dashboards completos com metricas em tempo real. Acompanhe conversoes, leads e ROI."
  },
  { 
    icon: Layers, 
    label: "Integracoes",
    title: "Integracoes Completas",
    description: "Conectamos seu WhatsApp com CRMs, ERPs, sistemas de pagamento e muito mais."
  },
];

export function AllInOne() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 1024);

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
    <section id="servicos" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[900px] h-[400px] md:h-[600px] bg-gradient-to-r from-[#00F2FE]/5 to-[#4FACFE]/5 rounded-full blur-[100px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight mb-4 sm:mb-6 text-balance">
              <span className="gradient-text">Tudo em um</span> so lugar.
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-white/60 mb-6 sm:mb-8 leading-relaxed">
              Automacao WhatsApp, sites profissionais e solucoes digitais integradas para o crescimento do seu negocio.
            </p>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-8 sm:mb-10">
              {features.map((feature, index) => (
                <button
                  key={feature.label}
                  type="button"
                  onClick={() => setSelectedFeature(selectedFeature === index ? null : index)}
                  onMouseEnter={() => !isMobile && setSelectedFeature(index)}
                  onMouseLeave={() => !isMobile && setSelectedFeature(null)}
                  className={`flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg sm:rounded-xl border transition-all duration-200 text-left ${
                    selectedFeature === index 
                      ? "bg-gradient-to-r from-[#00F2FE]/15 to-[#4FACFE]/15 border-[#00F2FE]/40" 
                      : "bg-white/5 border-white/5 hover:bg-white/10"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <feature.icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#00F2FE] flex-shrink-0" />
                  <span className="font-medium text-sm sm:text-base text-white/80">{feature.label}</span>
                </button>
              ))}
            </div>

            <a
              href="#contato"
              className="group inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-[#050505] font-bold text-base sm:text-lg rounded-full shadow-[0_0_15px_rgba(0,242,254,0.25)] active:scale-95 transition-transform"
            >
              Solicitar proposta
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          {/* Right Visual */}
          <div
            className={`relative min-h-[400px] sm:min-h-[480px] transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {selectedFeature !== null ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/10 max-w-md mx-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#00F2FE] to-[#4FACFE] flex items-center justify-center mb-4 sm:mb-6">
                    {(() => {
                      const IconComponent = features[selectedFeature].icon;
                      return <IconComponent className="w-6 h-6 sm:w-8 sm:h-8 text-[#050505]" />;
                    })()}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                    {features[selectedFeature].title}
                  </h3>
                  <p className="text-white/70 text-sm sm:text-base leading-relaxed">
                    {features[selectedFeature].description}
                  </p>
                  <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-white/10">
                    <a 
                      href="https://wa.me/5511976087714" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#00F2FE] font-semibold text-sm sm:text-base"
                    >
                      Saiba mais
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <WhatsAppChat />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
