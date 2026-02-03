"use client";

import { useRef, useState, useEffect } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "O que e a ElevenUP?",
    answer: "A ElevenUP e uma empresa especializada em automacao de WhatsApp e criacao de sites de alta performance. Ajudamos negocios a escalar suas operacoes com tecnologia inteligente.",
  },
  {
    question: "Como funciona a seguranca dos dados?",
    answer: "Utilizamos as melhores praticas de seguranca do mercado, incluindo criptografia de ponta a ponta, servidores seguros e conformidade com a LGPD.",
  },
  {
    question: "Quais solucoes voces oferecem?",
    answer: "Oferecemos automacao completa de WhatsApp com chatbots inteligentes, criacao de sites e landing pages, funis de vendas automatizados e integracoes com APIs.",
  },
  {
    question: "Quanto custa implementar as solucoes?",
    answer: "Os valores variam de acordo com a complexidade do projeto. Entre em contato para receber uma proposta personalizada sem compromisso.",
  },
  {
    question: "Quanto tempo leva para implementar?",
    answer: "Sites simples podem ficar prontos em 5-7 dias, enquanto automacoes mais complexas podem levar de 2 a 4 semanas.",
  },
  {
    question: "Preciso ter conhecimento tecnico?",
    answer: "Nao! Cuidamos de toda a parte tecnica para voce. Nossa equipe configura, implementa e ensina voce a usar todas as ferramentas.",
  },
  {
    question: "As solucoes funcionam em dispositivos moveis?",
    answer: "Sim! Todos os nossos sites sao 100% responsivos e otimizados para qualquer dispositivo.",
  },
  {
    question: "Voces oferecem suporte apos a entrega?",
    answer: "Oferecemos suporte completo apos a entrega. Voce tera acesso a nossa equipe para tirar duvidas e fazer ajustes.",
  },
];

export function FAQ() {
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
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="faq" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#00F2FE]/5 rounded-full blur-[100px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-10 sm:mb-14 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight mb-4 sm:mb-6 text-balance">
            Perguntas <span className="gradient-text">frequentes</span>
          </h2>
          <p className="text-base sm:text-lg text-white/60 max-w-xl mx-auto leading-relaxed">
            Tire suas duvidas sobre nossos servicos e solucoes.
          </p>
        </div>

        {/* Accordion */}
        <div
          className={`transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Accordion type="single" collapsible className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-[#0A0A0A] border border-white/5 rounded-xl sm:rounded-2xl px-4 sm:px-6 overflow-hidden data-[state=open]:border-[#00F2FE]/20 transition-colors duration-200"
              >
                <AccordionTrigger className="text-left text-white hover:text-[#00F2FE] transition-colors py-4 sm:py-6 text-sm sm:text-base md:text-lg font-semibold [&[data-state=open]]:text-[#00F2FE]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-white/60 pb-4 sm:pb-6 leading-relaxed text-sm sm:text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
