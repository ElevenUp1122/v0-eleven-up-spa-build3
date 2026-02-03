"use client";

import { useState, useEffect } from "react";
import { Menu, X, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#beneficios", label: "Beneficios" },
  { href: "#servicos", label: "Servicos" },
  { href: "#como-funciona", label: "Como Funciona" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass py-2 sm:py-3" : "py-3 sm:py-5 bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-2">
            <Image
              src="/logo-elevenup.png"
              alt="ElevenUP"
              width={150}
              height={40}
              className="h-7 sm:h-10 w-auto"
              priority
            />
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-white/70 hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            <Link
              href="/portal/login"
              className="flex items-center gap-2 px-3 lg:px-4 py-2 text-white/70 hover:text-white border border-white/10 hover:border-white/30 rounded-full text-sm font-medium transition-colors"
            >
              <User className="w-4 h-4" />
              Portal
            </Link>
            <a
              href="#contato"
              className="px-4 lg:px-6 py-2 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-[#050505] font-semibold text-sm rounded-full shadow-[0_0_15px_rgba(0,242,254,0.25)]"
            >
              Solicitar proposta
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden p-2 text-white active:scale-95 transition-transform"
            aria-label="Abrir menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </nav>
      </header>

      {/* Mobile Fullscreen Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] bg-[#050505] md:hidden">
          <div className="flex flex-col h-full p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <Image
                src="/logo-elevenup.png"
                alt="ElevenUP"
                width={150}
                height={40}
                className="h-7 w-auto"
              />
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-white active:scale-95 transition-transform"
                aria-label="Fechar menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 flex flex-col items-center justify-center gap-6 sm:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-xl sm:text-2xl font-semibold text-white active:text-[#00F2FE] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="space-y-3 sm:space-y-4">
              <Link
                href="/portal/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-6 sm:px-8 py-3 text-white border border-white/20 rounded-full font-semibold active:bg-white/10 transition-colors"
              >
                <User className="w-5 h-5" />
                Portal do Cliente
              </Link>
              <a
                href="#contato"
                onClick={() => setIsOpen(false)}
                className="block w-full px-6 sm:px-8 py-3 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-[#050505] font-semibold rounded-full text-center active:scale-95 transition-transform"
              >
                Solicitar proposta
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
