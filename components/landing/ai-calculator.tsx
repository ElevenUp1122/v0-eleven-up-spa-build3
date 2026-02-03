"use client";

import React from "react"

import { useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import {
  Sparkles,
  TrendingUp,
  Clock,
  Users,
  DollarSign,
  BarChart3,
  Loader2,
  ArrowRight,
  CheckCircle2,
  Building2,
} from "lucide-react";

interface AnalysisResult {
  crescimento: number;
  tempoEconomizado: number;
  conversaoLeads: number;
  atendimentoAutomatizado: number;
  insights: string[];
}

const serviceOptions = [
  { value: "automacao", label: "Automacao WhatsApp" },
  { value: "site", label: "Criacao de Site" },
  { value: "ambos", label: "Ambos" },
];

export function AICalculator() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const [formData, setFormData] = useState({
    empresa: "",
    descricao: "",
    temSite: "nao",
    servico: "automacao",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const generateAnalysis = async () => {
    setIsLoading(true);
    
    // Simulate AI analysis with realistic delay
    await new Promise((resolve) => setTimeout(resolve, 2500));

    // Generate realistic results based on inputs
    const hasWebsite = formData.temSite === "sim";
    const wantsAutomation = formData.servico === "automacao" || formData.servico === "ambos";
    const wantsSite = formData.servico === "site" || formData.servico === "ambos";

    let crescimento = 45;
    let tempoEconomizado = 60;
    let conversaoLeads = 35;
    let atendimentoAutomatizado = 85;

    if (wantsAutomation && wantsSite) {
      crescimento = 75;
      conversaoLeads = 55;
    } else if (wantsAutomation) {
      crescimento = 55;
      atendimentoAutomatizado = 90;
    } else if (wantsSite) {
      crescimento = 40;
      tempoEconomizado = 30;
      atendimentoAutomatizado = 0;
    }

    if (!hasWebsite && wantsSite) {
      crescimento += 15;
      conversaoLeads += 20;
    }

    const insights: string[] = [];
    
    if (wantsAutomation) {
      insights.push("Resposta automatica 24/7 para seus clientes");
      insights.push("Reducao drastica no tempo de atendimento");
    }
    if (wantsSite) {
      insights.push("Presenca digital profissional e confiavel");
      insights.push("Captacao de leads qualificados automatizada");
    }
    if (!hasWebsite) {
      insights.push("Seu negocio ganhara visibilidade online imediata");
    }
    insights.push("ROI positivo estimado nos primeiros 3 meses");

    setResult({
      crescimento: Math.min(crescimento, 95),
      tempoEconomizado: Math.min(tempoEconomizado, 80),
      conversaoLeads: Math.min(conversaoLeads, 70),
      atendimentoAutomatizado,
      insights: insights.slice(0, 4),
    });

    setIsLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.empresa && formData.descricao) {
      generateAnalysis();
    }
  };

  const resetCalculator = () => {
    setResult(null);
    setFormData({
      empresa: "",
      descricao: "",
      temSite: "nao",
      servico: "automacao",
    });
  };

  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-gradient-to-r from-[#00F2FE]/8 to-[#4FACFE]/8 rounded-full blur-[120px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#00F2FE]/10 to-[#4FACFE]/10 border border-[#00F2FE]/20 mb-6">
            <Sparkles className="w-4 h-4 text-[#00F2FE]" />
            <span className="text-sm font-medium text-[#00F2FE]">Calculadora IA</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-balance">
            Descubra o <span className="gradient-text">potencial</span> do seu negocio
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Nossa IA analisa seu negocio e mostra como automacao e presenca digital podem impulsionar seus resultados.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative rounded-3xl bg-[#0A0A0A] border border-white/5 overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-6 sm:p-10"
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    {/* Company Name */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/80 flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-[#00F2FE]" />
                        Nome da empresa
                      </label>
                      <input
                        type="text"
                        value={formData.empresa}
                        onChange={(e) =>
                          setFormData({ ...formData, empresa: e.target.value })
                        }
                        placeholder="Ex: Minha Empresa"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-[#00F2FE]/50 focus:ring-1 focus:ring-[#00F2FE]/50 transition-all"
                        required
                      />
                    </div>

                    {/* Has Website */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/80">
                        Possui site atualmente?
                      </label>
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, temSite: "sim" })
                          }
                          className={`flex-1 px-4 py-3 rounded-xl border transition-all ${
                            formData.temSite === "sim"
                              ? "bg-[#00F2FE]/10 border-[#00F2FE]/50 text-[#00F2FE]"
                              : "bg-white/5 border-white/10 text-white/60 hover:border-white/20"
                          }`}
                        >
                          Sim
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, temSite: "nao" })
                          }
                          className={`flex-1 px-4 py-3 rounded-xl border transition-all ${
                            formData.temSite === "nao"
                              ? "bg-[#00F2FE]/10 border-[#00F2FE]/50 text-[#00F2FE]"
                              : "bg-white/5 border-white/10 text-white/60 hover:border-white/20"
                          }`}
                        >
                          Nao
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">
                      Descreva brevemente seu negocio
                    </label>
                    <textarea
                      value={formData.descricao}
                      onChange={(e) =>
                        setFormData({ ...formData, descricao: e.target.value })
                      }
                      placeholder="Ex: Loja de roupas femininas com foco em moda casual..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-[#00F2FE]/50 focus:ring-1 focus:ring-[#00F2FE]/50 transition-all resize-none"
                      required
                    />
                  </div>

                  {/* Service Selection */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">
                      O que voce precisa?
                    </label>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {serviceOptions.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, servico: option.value })
                          }
                          className={`px-4 py-3 rounded-xl border transition-all text-sm font-medium ${
                            formData.servico === option.value
                              ? "bg-gradient-to-r from-[#00F2FE]/20 to-[#4FACFE]/20 border-[#00F2FE]/50 text-[#00F2FE]"
                              : "bg-white/5 border-white/10 text-white/60 hover:border-white/20"
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading || !formData.empresa || !formData.descricao}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-[#050505] font-bold text-lg glow-button disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Analisando com IA...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        Gerar Analise Gratuita
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="p-6 sm:p-10"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <p className="text-sm text-[#00F2FE] font-medium mb-1">
                      Analise para
                    </p>
                    <h3 className="text-2xl font-bold text-white">
                      {formData.empresa}
                    </h3>
                  </div>
                  <button
                    onClick={resetCalculator}
                    className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-white/20 transition-all text-sm"
                  >
                    Nova analise
                  </button>
                </div>

                {/* Stats Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  <StatCard
                    icon={TrendingUp}
                    label="Potencial de Crescimento"
                    value={result.crescimento}
                    suffix="%"
                    color="from-[#00F2FE] to-[#4FACFE]"
                  />
                  <StatCard
                    icon={Clock}
                    label="Tempo Economizado"
                    value={result.tempoEconomizado}
                    suffix="%"
                    color="from-[#4FACFE] to-[#00d4aa]"
                  />
                  <StatCard
                    icon={Users}
                    label="Conversao de Leads"
                    value={result.conversaoLeads}
                    suffix="%"
                    color="from-[#00d4aa] to-[#00F2FE]"
                  />
                  <StatCard
                    icon={DollarSign}
                    label="Atendimento Automatizado"
                    value={result.atendimentoAutomatizado}
                    suffix="%"
                    color="from-[#00F2FE] to-[#4FACFE]"
                  />
                </div>

                {/* Before/After Chart */}
                <div className="bg-white/5 rounded-2xl p-6 mb-8 border border-white/5">
                  <div className="flex items-center gap-2 mb-6">
                    <BarChart3 className="w-5 h-5 text-[#00F2FE]" />
                    <h4 className="font-semibold text-white">
                      Projecao: Antes vs Depois
                    </h4>
                  </div>
                  <div className="space-y-4">
                    <ComparisonBar
                      label="Atendimentos/dia"
                      before={20}
                      after={80}
                    />
                    <ComparisonBar
                      label="Tempo de resposta"
                      before={85}
                      after={15}
                      inverted
                    />
                    <ComparisonBar
                      label="Leads qualificados"
                      before={25}
                      after={70}
                    />
                    <ComparisonBar
                      label="Satisfacao do cliente"
                      before={60}
                      after={95}
                    />
                  </div>
                </div>

                {/* Insights */}
                <div className="bg-gradient-to-r from-[#00F2FE]/5 to-[#4FACFE]/5 rounded-2xl p-6 border border-[#00F2FE]/10 mb-8">
                  <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#00F2FE]" />
                    Insights da IA
                  </h4>
                  <ul className="space-y-3">
                    {result.insights.map((insight, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-white/70"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#00F2FE] flex-shrink-0 mt-0.5" />
                        {insight}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <a
                  href="https://wa.me/5511976087714"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-[#050505] font-bold text-lg glow-button flex items-center justify-center gap-2"
                >
                  Quero esses resultados
                  <ArrowRight className="w-5 h-5" />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  suffix,
  color,
}: {
  icon: typeof TrendingUp;
  label: string;
  value: number;
  suffix: string;
  color: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="p-5 rounded-2xl bg-white/5 border border-white/5"
    >
      <div
        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-3`}
      >
        <Icon className="w-5 h-5 text-[#050505]" />
      </div>
      <p className="text-sm text-white/60 mb-1">{label}</p>
      <p className="text-3xl font-bold text-white">
        {value}
        <span className="text-lg text-[#00F2FE]">{suffix}</span>
      </p>
    </motion.div>
  );
}

function ComparisonBar({
  label,
  before,
  after,
  inverted = false,
}: {
  label: string;
  before: number;
  after: number;
  inverted?: boolean;
}) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <span className="text-white/60">{label}</span>
        <div className="flex gap-4">
          <span className="text-white/40">
            Antes: {inverted ? `${before}min` : before}
          </span>
          <span className="text-[#00F2FE] font-medium">
            Depois: {inverted ? `${after}min` : after}
          </span>
        </div>
      </div>
      <div className="flex gap-2 h-3">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${before}%` }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-full rounded-full bg-white/20"
        />
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${after}%` }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="h-full rounded-full bg-gradient-to-r from-[#00F2FE] to-[#4FACFE]"
        />
      </div>
    </div>
  );
}
