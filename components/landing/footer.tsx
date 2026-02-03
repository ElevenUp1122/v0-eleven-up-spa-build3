"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Mail, Phone, MapPin, Instagram } from "lucide-react";
import Image from "next/image";

export function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <footer id="contato" className="relative overflow-hidden">
      {/* CTA Section */}
      <div ref={ref} className="py-24 sm:py-32 relative">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-gradient-to-r from-[#00F2FE]/10 to-[#4FACFE]/10 rounded-full blur-[120px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-balance">
            Pronto para <span className="gradient-text">escalar</span> seu negócio?
          </h2>
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            Entre em contato e receba uma proposta personalizada para transformar seu atendimento e presença digital.
          </p>
          <a
            href="https://wa.me/5511976087714"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-[#050505] font-bold text-lg rounded-full glow-button"
          >
            Solicitar proposta
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>

      {/* Footer Content */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Brand */}
            <div>
              <Image
                src="/logo-elevenup.png"
                alt="ElevenUP"
                width={150}
                height={40}
                className="h-10 w-auto"
              />
              <p className="mt-4 text-white/60 leading-relaxed">
                Automacao inteligente e sites de alta performance para escalar seu negocio.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold text-white mb-4">Links rápidos</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#beneficios" className="text-white/60 hover:text-[#00F2FE] transition-colors">
                    Benefícios
                  </a>
                </li>
                <li>
                  <a href="#servicos" className="text-white/60 hover:text-[#00F2FE] transition-colors">
                    Serviços
                  </a>
                </li>
                <li>
                  <a href="#como-funciona" className="text-white/60 hover:text-[#00F2FE] transition-colors">
                    Como Funciona
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-white/60 hover:text-[#00F2FE] transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-white mb-4">Contato</h4>
              <ul className="space-y-3">
                <li>
                  <a href="mailto:elevenup.agencia@gmail.com" className="flex items-center gap-3 text-white/60 hover:text-[#00F2FE] transition-colors">
                    <Mail className="w-4 h-4 text-[#00F2FE]" />
                    elevenup.agencia@gmail.com
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/5511976087714" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/60 hover:text-[#00F2FE] transition-colors">
                    <Phone className="w-4 h-4 text-[#00F2FE]" />
                    (11) 97608-7714
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/elevenupagencia/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/60 hover:text-[#00F2FE] transition-colors">
                    <Instagram className="w-4 h-4 text-[#00F2FE]" />
                    @elevenupagencia
                  </a>
                </li>
                <li className="flex items-center gap-3 text-white/60">
                  <MapPin className="w-4 h-4 text-[#00F2FE]" />
                  Brasil
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 pt-8 border-t border-white/5 text-center">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} ElevenUP. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
