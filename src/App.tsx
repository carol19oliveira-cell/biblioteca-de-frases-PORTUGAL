/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Check, 
  Sparkles, 
  Music, 
  FileText, 
  Zap, 
  Layers, 
  Clock, 
  ShieldCheck, 
  CreditCard, 
  Lock, 
  ThumbsUp,
  Hash,
  ArrowRight,
  Flame,
  Sliders,
  Target
} from "lucide-react";

// @ts-ignore
import packCover from "./assets/images/cover.webp";
// @ts-ignore
import demoCover from "./assets/images/demo.webp";
import VideoPlayerMock from "./components/VideoPlayerMock";
import FaqSection from "./components/FaqSection";
import SocialProofToast from "./components/SocialProofToast";
import CheckoutModal from "./components/CheckoutModal";
import TestimonialsSection from "./components/TestimonialsSection";
import { BenefitCard } from "./types";

const benefitsData: BenefitCard[] = [
  {
    id: "frases",
    title: "FRASES MUSICAIS",
    description: "Frases musicais cuidadosamente selecionadas para enriquecer as suas linhas com mais musicalidade, criatividade e bom gosto.",
    label: "Direto ao Ponto",
    iconName: "music"
  },
  {
    id: "impacto",
    title: "FRASES DE IMPACTO",
    description: "Frases mais elaboradas e marcantes para criar momentos de destaque, surpreender e elevar o nível das suas linhas.",
    label: "Destaque e Técnica",
    iconName: "flame"
  },
  {
    id: "ritmicas",
    title: "🥁 FRASES RÍTMICAS",
    description: "Frases focadas em groove e acentuação rítmica para deixar as suas linhas muito mais firmes e marcantes.",
    label: "Groove e Precisão",
    iconName: "target"
  },
  {
    id: "tablaturas",
    title: "TABLATURAS COMPLETAS EM PDF",
    description: "Todas as frases incluem tablaturas em PDF para facilitar o estudo, a compreensão e a aplicação no teu baixo.",
    label: "ACESSO EM PDF",
    iconName: "fileText"
  },
  {
    id: "versoes",
    title: "TRÊS VERSÕES DE ESTUDO",
    description: "Cada frase inclui:\n\n• Playback para ouvir a aplicação musical.\n• Metrónomo para compreender o tempo exato da entrada.\n• Versão lenta para facilitar a aprendizagem.",
    label: "Acelerador de Resultados",
    iconName: "sliders"
  },
  {
    id: "acesso",
    title: "ACESSO IMEDIATO",
    description: "Após a confirmação do pagamento, recebe acesso imediato à biblioteca diretamente no seu e-mail.",
    label: "Acesso Vitalício",
    iconName: "clock"
  },
  {
    id: "membros",
    title: "ÁREA DE MEMBROS EXCLUSIVA",
    description: "Assista às aulas das frases e aceda a todos os materiais e tablaturas completas em PDF, organizados num portal moderno, seguro e interativo.",
    label: "Área de Membros",
    iconName: "lock"
  }
];

function AnimatedClock({ className = "w-4 h-4 text-brand-orange" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="12" x2="12" y2="8" className="clock-hand-hour" />
      <line x1="12" y1="12" x2="12" y2="5.5" className="clock-hand-minute" />
    </svg>
  );
}

function BlackFridayMarquee({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full bg-black border-y border-yellow-400/45 py-2.5 overflow-hidden select-none shadow-lg shadow-black/50 ${className}`}>
      <div className="animate-blackfriday-marquee">
        {[0, 1].map((group) => (
          <div key={group} className="flex items-center shrink-0">
            {Array.from({ length: 10 }).map((_, idx) => (
              <span
                key={`${group}-${idx}`}
                className="inline-flex items-center gap-3 px-4 font-display font-black text-xs sm:text-sm uppercase tracking-[0.22em]"
              >
                <span className="text-yellow-400">BLACK FRIDAY</span>
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block" />
                <span className="text-white">ÚLTIMO DIA</span>
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 inline-block" />
                <span className="text-white">50% OFF</span>
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Countdown Timer of 15 minutes
  const [timeLeft, setTimeLeft] = useState(() => {
    const saved = localStorage.getItem("bass_countdown_time");
    if (saved) {
      const parsed = parseInt(saved, 10);
      if (!isNaN(parsed) && parsed > 0) return parsed;
    }
    return 15 * 60;
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const nextTime = prev <= 1 ? 15 * 60 : prev - 1;
        localStorage.setItem("bass_countdown_time", nextTime.toString());
        return nextTime;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Helper to render lucide icons dynamically
  const renderIcon = (name: string) => {
    const props = { className: "w-6 h-6 text-brand-orange" };
    switch (name) {
      case "music": return <Music {...props} />;
      case "flame": return <Flame {...props} />;
      case "sliders": return <Sliders {...props} />;
      case "hash": return <Hash {...props} />;
      case "fileText": return <FileText {...props} />;
      case "zap": return <Zap {...props} />;
      case "layers": return <Layers {...props} />;
      case "clock": return <Clock {...props} />;
      case "target": return <Target {...props} />;
      case "lock": return <Lock {...props} />;
      default: return <Music {...props} />;
    }
  };

  const handleOpenCheckout = () => {
    setIsCheckoutOpen(true);
  };

  const handleScrollToOffer = () => {
    const ctaSection = document.getElementById("cta-section");
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleInitiateCheckout = () => {
    try {
      // 1. Disparo de Intenção de Compra (InitiateCheckout) no Meta / Facebook Pixel (Gerenciador de Anúncios)
      if (typeof (window as any).fbq === "function") {
        (window as any).fbq("track", "InitiateCheckout", {
          content_name: "Biblioteca de Frases para Contrabaixo",
          currency: "EUR",
          value: 17.00
        });
      }

      // 2. Disparo no Google Analytics / Google Ads (Gerenciador)
      if (typeof (window as any).gtag === "function") {
        (window as any).gtag("event", "begin_checkout", {
          currency: "EUR",
          value: 17.00,
          items: [{ item_name: "Biblioteca de Frases para Contrabaixo", price: 17.00 }]
        });
      }

      // 3. Disparo no Google Tag Manager DataLayer
      if (Array.isArray((window as any).dataLayer)) {
        (window as any).dataLayer.push({
          event: "InitiateCheckout",
          ecommerce: {
            currency: "EUR",
            value: 17.00,
            items: [{ item_name: "Biblioteca de Frases para Contrabaixo", price: 17.00 }]
          }
        });
      }

      // 4. Disparo no TikTok Pixel
      if (typeof (window as any).ttq?.track === "function") {
        (window as any).ttq.track("InitiateCheckout", {
          content_name: "Biblioteca de Frases para Contrabaixo",
          currency: "EUR",
          value: 17.00
        });
      }

      // 5. Disparo explícito na Utmify se tracker estiver disponível
      if (typeof (window as any).utmify?.track === "function") {
        (window as any).utmify.track("InitiateCheckout", {
          currency: "EUR",
          value: 17.00
        });
      }
    } catch (e) {
      console.error("Tracking error:", e);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark text-slate-100 font-sans selection:bg-brand-orange selection:text-white relative overflow-hidden">
      
      {/* Decorative ambient background glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] ambient-glow-orange pointer-events-none opacity-40" />
      <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] ambient-glow-amber pointer-events-none opacity-30" />
      <div className="absolute bottom-[20%] left-[-15%] w-[600px] h-[600px] ambient-glow-orange pointer-events-none opacity-30" />

      {/* Header Announcement Badge */}
      <div className="w-full bg-gradient-to-r from-[#090d20] via-[#2b1407] to-[#090d20] border-b border-brand-orange/40 py-2.5 px-2 sm:px-4 text-center relative z-50">
        <p className="text-[9.5px] sm:text-xs md:text-sm font-display font-extrabold tracking-[0.04em] sm:tracking-[0.14em] uppercase text-white flex items-center justify-center gap-1.5 sm:gap-2.5 flex-wrap sm:flex-nowrap">
          <AnimatedClock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-orange flex-shrink-0" />
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true">🔴</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-100 to-brand-amber">
              ÚLTIMO DIA DA BLACK FRIDAY — TERMINA ESTA NOITE!
            </span>
          </span>
          <AnimatedClock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-orange flex-shrink-0" />
        </p>
      </div>
      <BlackFridayMarquee className="relative z-40 border-t-0" />

      <main className="w-full space-y-24 py-12 md:py-20">
        
        {/* ================= HERO SECTION ================= */}
        <section id="hero-section" className="text-center space-y-12 max-w-6xl mx-auto px-6">
          {/* Main Headings */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h2 className="text-lg md:text-xl font-mono uppercase tracking-[0.25em] text-slate-400 font-medium">
              Todo o grande baixista tem um segredo:
            </h2>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-extrabold italic tracking-tight text-white uppercase leading-none">
              um repertório enorme de <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-amber drop-shadow-[0_2px_15px_rgba(249,115,22,0.3)] px-2">FRASES</span> na cabeça.
            </h1>
          </div>

          {/* Cover Artwork directly below headline */}
          <div className="w-full max-w-sm md:max-w-md mx-auto aspect-square relative group">
            {/* Glowing border frame */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-orange to-brand-amber rounded-2xl blur opacity-35 group-hover:opacity-60 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-orange/40 via-white/5 to-brand-amber/40 rounded-2xl p-[1px]">
              <div className="h-full w-full bg-brand-dark rounded-2xl overflow-hidden relative">
                <img
                  src={packCover || "/images/cover.webp"}
                  alt="Biblioteca de Frases para Contrabaixo"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== window.location.origin + "/images/cover.webp") {
                      target.src = "/images/cover.webp";
                    }
                  }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Headline description paragraph, now below the image */}
          <div className="space-y-6">
            <p className="text-base md:text-lg text-slate-300 max-w-2xl mx-auto font-sans leading-relaxed px-4">
              Uma biblioteca de frases <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-amber font-extrabold">EXCLUSIVAS</span> e de alto impacto com <span className="text-white font-bold">tablaturas completas em PDF</span> para estudares, adaptares e desenvolveres linhas de baixo que realmente chamam a atenção.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 text-xs md:text-sm font-semibold text-slate-300">
              <span className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-brand-orange" />
                Tablaturas em PDF
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center gap-1.5">
                <Music className="w-3.5 h-3.5 text-brand-orange" />
                Aulas em vídeo
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-brand-orange" />
                Playbacks + Metrónomo
              </span>
            </div>
            
            <div className="flex flex-col justify-center items-center gap-2">
              <button 
                onClick={handleScrollToOffer}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-brand-orange to-brand-amber font-extrabold text-white text-sm tracking-wide uppercase hover:opacity-90 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-brand-orange/25 group"
              >
                Garantir a Minha Biblioteca
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <p className="text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-wide text-brand-amber">
                ⚠ 50% DE DESCONTO — TERMINA ESTA NOITE!
              </p>
            </div>
          </div>
        </section>

        {/* ================= DEMO VIDEO SECTION ================= */}
        <section id="video-section" className="text-center space-y-10 py-10 max-w-6xl mx-auto px-6">
          <div className="space-y-3">
            <h2 className="text-3xl md:text-5xl font-display font-extrabold italic tracking-tight text-white uppercase">
              Frases prontas a <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-amber px-2">estudar e aplicar</span>
            </h2>
          </div>

          {/* Styled Demo Image */}
          <div className="relative w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border border-white/[0.08] bg-brand-card shadow-2xl shadow-brand-orange/5 group">
            {/* Glowing border effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-orange to-brand-amber rounded-2xl blur opacity-10 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none" />
            <img
              src={demoCover || "/images/demo.webp"}
              alt="Frases de Exemplo"
              loading="lazy"
              decoding="async"
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src !== window.location.origin + "/images/demo.webp") {
                  target.src = "/images/demo.webp";
                }
              }}
              className="w-full h-auto object-cover rounded-2xl relative z-10 transition-transform duration-500 hover:scale-[1.01]"
            />
          </div>
        </section>

        {/* ================= GRID / BENEFITS SECTION ================= */}
        <section className="space-y-14 py-10 relative max-w-6xl mx-auto px-6">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] ambient-glow-orange pointer-events-none opacity-20" />
          
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-orange">
              Videoaulas + Tablaturas em PDF + Apoio via WhatsApp
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold italic tracking-tight text-white uppercase">
              O que <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-amber px-2">recebe</span>
            </h2>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {benefitsData.map((item) => (
              <div
                key={item.id}
                className="group relative p-6 md:p-8 rounded-2xl bg-brand-card/40 border border-white/[0.05] hover:border-brand-orange/30 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-6 hover:shadow-xl hover:shadow-brand-orange/5"
              >
                {/* Accent line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-orange/0 via-brand-orange/30 to-brand-orange/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="space-y-4">
                  {/* Icon Container */}
                  <div className="w-12 h-12 rounded-xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center shadow-inner">
                    {renderIcon(item.iconName)}
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-lg font-bold text-white uppercase font-display tracking-tight group-hover:text-brand-orange transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-400 leading-relaxed whitespace-pre-line">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Badge Bottom label */}
                <div className="pt-2 border-t border-white/[0.04] flex items-center justify-between">
                  <span className="text-xs font-mono text-brand-amber font-semibold tracking-wide uppercase flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-brand-orange" />
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= TESTIMONIALS SECTION ================= */}
        <TestimonialsSection />

        {/* ================= WHY STUDY PHRASES SECTION ================= */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="py-16 md:py-24 relative z-10 border-t border-b border-white/[0.04] overflow-hidden w-full bg-gradient-to-b from-brand-dark via-brand-orange/[0.04] to-brand-dark"
        >
          {/* Subtle background ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] ambient-glow-orange pointer-events-none opacity-10 blur-3xl" />
          
          <div className="max-w-3xl mx-auto px-6 space-y-8 relative z-10">
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-orange flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-ping" />
                PORQUÊ ESTUDAR FRASES?
              </span>
              
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-white uppercase italic tracking-tight leading-none">
                O ATALHO PARA UMA <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-amber drop-shadow-[0_2px_10px_rgba(249,115,22,0.2)] px-2">EXECUÇÃO PROFISSIONAL</span>
              </h3>

              <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed pt-2">
                <p>
                  Os grandes baixistas não criam todas as ideias do zero.
                </p>
                <p>
                  Desenvolvem o seu repertório ao estudar frases, adaptar ideias e incorporar novos recursos na sua própria forma de tocar.
                </p>
                <p>
                  Quanto maior for o repertório de frases, mais natural se torna criar linhas interessantes, improvisar com segurança e tocar com mais criatividade.
                </p>
                <p className="text-white font-semibold border-l-2 border-brand-orange pl-3 py-0.5">
                  A Biblioteca de Frases para Contrabaixo foi criada exatamente para acelerar este processo, reunindo ideias práticas que poderá estudar, adaptar e aplicar no seu próprio estilo.
                </p>
              </div>
            </div>

            {/* Três pequenos benefícios com ícones */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-brand-orange/15 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center shrink-0 shadow-inner">
                  <Music className="w-5 h-5 text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm md:text-base uppercase font-display tracking-wide">
                    Amplie o seu repertório musical
                  </h4>
                  <p className="text-xs md:text-sm text-slate-400 mt-0.5">
                    Descubra caminhos melódicos e rítmicos que transformam grooves simples em linhas profissionais.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-brand-orange/15 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center shrink-0 shadow-inner">
                  <Zap className="w-5 h-5 text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm md:text-base uppercase font-display tracking-wide">
                    Tenha novas ideias para criar linhas de baixo
                  </h4>
                  <p className="text-xs md:text-sm text-slate-400 mt-0.5">
                    Nunca mais fique sem ideias ou bloqueado na hora de criar ou improvisar uma condução.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-brand-orange/15 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center shrink-0 shadow-inner">
                  <Target className="w-5 h-5 text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm md:text-base uppercase font-display tracking-wide">
                    Estude frases prontas e adapte-as ao seu estilo
                  </h4>
                  <p className="text-xs md:text-sm text-slate-400 mt-0.5">
                    Absorva a linguagem musical de forma prática e aplique-a na sua sonoridade de imediato.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ================= CTA BUY SECTION ================= */}
        <section id="cta-section" className="py-12 relative z-10 w-full">
          <BlackFridayMarquee className="py-3 mb-10" />

          <div className="max-w-xl mx-auto px-6 text-center relative">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-orange to-brand-amber rounded-3xl blur-2xl opacity-10 -z-10" />

            {/* Golden Badge Border styling */}
            <div className="relative rounded-2xl bg-gradient-to-b from-[#121634]/90 to-brand-card/90 border border-brand-orange/30 shadow-2xl">
              <div className="p-7 sm:p-8 md:p-12 space-y-8">
                <div className="flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap">
                  <span className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-brand-orange text-white font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider shadow-md shadow-brand-orange/20 shrink-0">
                    ÚLTIMO DIA — BLACK FRIDAY
                  </span>
                  <span className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-mono text-[10px] sm:text-xs font-extrabold uppercase tracking-wider shrink-0">
                    50% OFF
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white tracking-tight leading-snug">
                    Desbloqueie a sua Biblioteca de Frases!
                  </h3>
                  <p className="text-sm sm:text-base font-mono uppercase tracking-[0.2em] text-brand-amber font-bold pt-1">
                    ÚLTIMAS HORAS!
                  </p>

                  <div className="pt-2 space-y-1">
                    <p className="text-slate-400 text-sm font-medium flex items-center justify-center gap-2">
                      <span>Preço Normal</span>
                      <span className="line-through text-red-400 font-bold text-base">34,00 €</span>
                      <span>— 50% OFF</span>
                    </p>
                    <div className="flex items-baseline justify-center gap-1.5 pt-1">
                      <span className="text-3xl md:text-4xl font-extrabold text-brand-orange">€</span>
                      <span className="text-6xl sm:text-7xl md:text-8xl font-black font-display text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 leading-none drop-shadow-md">
                        17,00
                      </span>
                      <span className="text-lg md:text-xl font-bold font-mono text-brand-orange tracking-wider ml-1">
                        EUR
                      </span>
                    </div>
                    <p className="text-2xs font-mono text-brand-amber uppercase tracking-widest pt-2">
                      ACESSO VITALÍCIO, SEM MENSALIDADES.
                    </p>
                  </div>

                  <div className="pt-6 pb-4 border-t border-white/[0.05] text-left max-w-xs md:max-w-sm mx-auto space-y-2.5">
                    {[
                      "Biblioteca de Frases para Contrabaixo",
                      "Tablaturas completas em PDF",
                      "Acesso à Área de Membros",
                      "Frases Musicais",
                      "Frases de Impacto",
                      "Frases Rítmicas",
                      "Playbacks de todas as frases",
                      "Versão com metrónomo",
                      "Versão lenta",
                      "Acesso imediato",
                      "Apoio via WhatsApp"
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-slate-300 text-sm">
                        <span className="text-brand-orange font-bold text-base select-none leading-none shrink-0">✔</span>
                        <span className="font-medium text-slate-200 leading-tight">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

            {/* Big Action Button */}
            <div className="space-y-4">
              <motion.a
                href="https://pay.hotmart.com/J107931845W?off=a5d51or1"
                onClick={handleInitiateCheckout}
                target="_blank"
                rel="noopener noreferrer"
                animate={{
                  scale: [1, 1.03, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-full py-5 rounded-2xl bg-gradient-to-r from-brand-orange to-brand-amber font-extrabold text-white text-base tracking-wider uppercase hover:opacity-95 transition-all cursor-pointer shadow-xl shadow-brand-orange/25 flex justify-center items-center gap-2 group relative overflow-hidden"
              >
                {/* Simple shine effect */}
                <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:animate-shine" />
                
                QUERO O MEU ACESSO AGORA
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </motion.a>

              <p className="text-xs sm:text-sm font-mono font-extrabold uppercase tracking-wider text-brand-amber bg-brand-amber/10 border border-brand-amber/25 rounded-xl py-2.5 px-4">
                ⚠ O PREÇO DE BLACK FRIDAY TERMINA ESTA NOITE!
              </p>

              {/* Secure checkout seals */}
              <div className="flex justify-center items-center gap-6 text-[10px] font-mono text-slate-400 pt-2 border-t border-white/[0.04]">
                <span className="flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-brand-orange" />
                  Compra 100% Segura
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-brand-orange" />
                  Acesso Imediato
                </span>
                <span className="flex items-center gap-1">
                  <ThumbsUp className="w-3.5 h-3.5 text-brand-orange" />
                  Garantia de Satisfação
                </span>
              </div>
            </div>
            </div>
            </div>
          </div>
        </section>

        {/* ================= FAQ SECTION ================= */}
        <FaqSection />

      </main>

      {/* ================= FOOTER ================= */}
      <footer className="w-full border-t border-white/[0.05] bg-black/40 py-10 px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-1.5 text-slate-400 text-sm">
          <p className="font-bold text-white font-display tracking-wider uppercase">BIBLIOTECA DE FRASES PARA CONTRABAIXO</p>
          <p className="text-xs text-slate-500">Todos os direitos reservados © 2026</p>
        </div>
      </footer>

      {/* ================= POPUP / PORTAL WIDGETS ================= */}
      <SocialProofToast />
      
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        price={17.00}
      />
    </div>
  );
}
