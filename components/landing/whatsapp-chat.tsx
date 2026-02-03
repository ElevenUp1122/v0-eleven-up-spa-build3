"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Check, CheckCheck, Bot } from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "customer" | "bot";
  time: string;
}

const chatMessages: Message[] = [
  { id: 1, text: "Ola! Gostaria de saber mais sobre os servicos de voces", sender: "customer", time: "10:30" },
  { id: 2, text: "Ola! Seja bem-vindo(a) a ElevenUP! Sou a assistente virtual e estou aqui para ajudar. O que voce procura hoje?", sender: "bot", time: "10:30" },
  { id: 3, text: "Preciso de um site para minha empresa", sender: "customer", time: "10:31" },
  { id: 4, text: "Perfeito! Criamos sites profissionais e de alta performance. Posso agendar uma conversa com nosso especialista?", sender: "bot", time: "10:31" },
  { id: 5, text: "Amanha as 14h seria otimo", sender: "customer", time: "10:32" },
  { id: 6, text: "Agendado! Voce recebera um lembrete amanha. Obrigada por escolher a ElevenUP!", sender: "bot", time: "10:32" },
];

export function WhatsAppChat() {
  const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimeouts = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  useEffect(() => {
    let messageIndex = 0;

    const showNextMessage = () => {
      if (messageIndex < chatMessages.length) {
        const currentMessage = chatMessages[messageIndex];
        
        if (currentMessage.sender === "bot") {
          setIsTyping(true);
          timeoutRef.current = setTimeout(() => {
            setIsTyping(false);
            setVisibleMessages((prev) => [...prev, currentMessage]);
            messageIndex++;
            timeoutRef.current = setTimeout(showNextMessage, 1000);
          }, 1200);
        } else {
          setVisibleMessages((prev) => [...prev, currentMessage]);
          messageIndex++;
          timeoutRef.current = setTimeout(showNextMessage, 700);
        }
      } else {
        timeoutRef.current = setTimeout(() => {
          setVisibleMessages([]);
          setAnimationKey((prev) => prev + 1);
        }, 10000);
      }
    };

    timeoutRef.current = setTimeout(showNextMessage, 800);

    return clearTimeouts;
  }, [animationKey, clearTimeouts]);

  // Auto scroll to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [visibleMessages, isTyping]);

  return (
    <div className="relative w-full max-w-xs sm:max-w-sm mx-auto">
      {/* Phone Frame */}
      <div className="relative rounded-[2rem] sm:rounded-[2.5rem] bg-[#0A0A0A] p-1.5 sm:p-2 shadow-xl border border-white/10">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 sm:w-32 h-5 sm:h-6 bg-[#0A0A0A] rounded-b-xl z-20" />
        
        {/* Screen */}
        <div className="rounded-[1.75rem] sm:rounded-[2rem] overflow-hidden bg-[#0B141A]">
          {/* WhatsApp Header */}
          <div className="bg-[#1F2C34] px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#00F2FE] to-[#4FACFE] flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-[#050505]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white font-semibold text-xs sm:text-sm truncate">ElevenUP Bot</div>
              <div className="text-[#8696A0] text-[10px] sm:text-xs flex items-center gap-1">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#25D366] rounded-full flex-shrink-0" />
                Online
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div 
            ref={containerRef}
            className="relative h-[320px] sm:h-[400px] overflow-y-auto bg-[#0B141A]"
            style={{ scrollBehavior: "smooth" }}
          >
            <div className="p-2 sm:p-3 space-y-2">
              {visibleMessages.map((message) => (
                <div
                  key={`${animationKey}-${message.id}`}
                  className={`flex ${message.sender === "customer" ? "justify-end" : "justify-start"} animate-[fadeIn_0.3s_ease-out]`}
                  style={{ opacity: 1 }}
                >
                  <div
                    className={`relative max-w-[85%] px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg ${
                      message.sender === "customer"
                        ? "bg-[#005C4B] text-white rounded-tr-none"
                        : "bg-[#1F2C34] text-white rounded-tl-none"
                    }`}
                  >
                    <p className="text-[12px] sm:text-[13px] leading-relaxed">{message.text}</p>
                    <div className="flex items-center justify-end gap-1 mt-0.5 sm:mt-1">
                      <span className="text-[9px] sm:text-[10px] text-white/50">{message.time}</span>
                      {message.sender === "customer" && (
                        <CheckCheck className="w-3 h-3 sm:w-4 sm:h-4 text-[#53BDEB]" />
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start animate-[fadeIn_0.2s_ease-out]">
                  <div className="bg-[#1F2C34] px-3 sm:px-4 py-2 sm:py-3 rounded-lg rounded-tl-none">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#8696A0] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#8696A0] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#8696A0] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Input Bar */}
          <div className="bg-[#1F2C34] px-2 py-1.5 sm:py-2 flex items-center gap-2">
            <div className="flex-1 bg-[#2A3942] rounded-full px-3 sm:px-4 py-1.5 sm:py-2">
              <span className="text-[#8696A0] text-xs sm:text-sm">Mensagem</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Glow - reduced on mobile */}
      <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-[#00F2FE]/10 to-[#4FACFE]/10 rounded-[2.5rem] sm:rounded-[3rem] blur-xl -z-10" />
    </div>
  );
}
