import { useState, useEffect, useRef, useCallback, type TouchEvent, type MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, ChevronDown, X } from "lucide-react";

// @ts-ignore
import depoimento1 from "../assets/images/depoimento_pt_1_1795320135810.jpg";
// @ts-ignore
import depoimento2 from "../assets/images/depoimento_pt_2_v2_1795320398594.jpg";
// @ts-ignore
import depoimento3 from "../assets/images/depoimento_pt_3_v2_1795320398490.jpg";
// @ts-ignore
import depoimento4 from "../assets/images/depoimento_pt_4_1795320134756.jpg";

export interface TestimonialPrint {
  id: string;
  imageUrl: string;
  label: string;
  alt: string;
}

const DEFAULT_PRINTS: TestimonialPrint[] = [
  {
    id: "pt-2",
    imageUrl: depoimento2,
    label: "Testemunho de Aluno",
    alt: "Testemunho de aluno baixista: já comprei uns 15 packs de frases e na primeira aula já me esclareceu imensas coisas"
  },
  {
    id: "pt-1",
    imageUrl: depoimento1,
    label: "Testemunho de Aluno",
    alt: "Testemunho de aluno baixista: Amigo, bom dia. Que investimento tão acertado"
  },
  {
    id: "pt-3",
    imageUrl: depoimento3,
    label: "Testemunho de Aluno",
    alt: "Testemunho de aluno satisfeito com o método e as frases"
  },
  {
    id: "pt-4",
    imageUrl: depoimento4,
    label: "Testemunho de Aluno",
    alt: "Testemunho de aluno baixista: já comprei o meu e estou a adorar todas as frases"
  }
];

export default function TestimonialsSection({
  prints = DEFAULT_PRINTS
}: {
  prints?: TestimonialPrint[];
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const mobileCardRef = useRef<HTMLDivElement | null>(null);

  const [zoomedImage, setZoomedImage] = useState<{ url: string; alt: string } | null>(null);
  const [isEverVisible, setIsEverVisible] = useState(false);
  const [isInViewport, setIsInViewport] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const pauseTimeoutRef = useRef<number | null>(null);
  const hasInitializedScroll = useRef(false);
  const scrollPosRef = useRef(0);

  const [mobileIndex, setMobileIndex] = useState(0);
  const [mobileHeight, setMobileHeight] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const mouseStartX = useRef<number | null>(null);

  useEffect(() => {
    prints.forEach((item) => {
      const img = new Image();
      img.src = item.imageUrl;
    });
  }, [prints]);

  const repeatCount = 4;
  const repeatedPrints = Array.from({ length: repeatCount }, () => prints).flat();

  const initDesktopScroll = useCallback(() => {
    const el = marqueeRef.current;
    if (!el || hasInitializedScroll.current) return;
    const singleSetWidth = el.scrollWidth / repeatCount;
    if (singleSetWidth > 100) {
      el.scrollLeft = singleSetWidth;
      scrollPosRef.current = singleSetWidth;
      hasInitializedScroll.current = true;
    }
  }, [repeatCount]);

  useEffect(() => {
    initDesktopScroll();
    const timer = window.setTimeout(initDesktopScroll, 300);
    return () => window.clearTimeout(timer);
  }, [prints, initDesktopScroll]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setIsEverVisible(true);
      setIsInViewport(true);
      initDesktopScroll();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsEverVisible(true);
            setIsInViewport(true);
            initDesktopScroll();
          } else {
            setIsInViewport(false);
          }
        });
      },
      { threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [initDesktopScroll]);

  const updateMobileHeight = useCallback(() => {
    if (mobileCardRef.current) {
      const h = mobileCardRef.current.offsetHeight;
      if (h > 20) setMobileHeight(h);
    }
  }, []);

  useEffect(() => {
    updateMobileHeight();
    const timer = window.setTimeout(updateMobileHeight, 60);
    if (mobileCardRef.current && typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => updateMobileHeight());
      ro.observe(mobileCardRef.current);
      return () => {
        window.clearTimeout(timer);
        ro.disconnect();
      };
    }
    return () => window.clearTimeout(timer);
  }, [mobileIndex, updateMobileHeight]);

  const pauseTemporarily = (ms = 4500) => {
    setIsPaused(true);
    if (pauseTimeoutRef.current) {
      window.clearTimeout(pauseTimeoutRef.current);
    }
    pauseTimeoutRef.current = window.setTimeout(() => {
      const el = marqueeRef.current;
      if (el) scrollPosRef.current = el.scrollLeft;
      setIsPaused(false);
      pauseTimeoutRef.current = null;
    }, ms);
  };

  const nextMobile = useCallback(() => {
    pauseTemporarily(4500);
    setDirection(1);
    setMobileIndex((prev) => (prev + 1) % prints.length);
  }, [prints.length]);

  const prevMobile = useCallback(() => {
    pauseTemporarily(4500);
    setDirection(-1);
    setMobileIndex((prev) => (prev - 1 + prints.length) % prints.length);
  }, [prints.length]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    pauseTemporarily(5000);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) nextMobile();
      else prevMobile();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    mouseStartX.current = e.clientX;
    pauseTemporarily(5000);
  };

  const handleMouseUp = (e: MouseEvent<HTMLDivElement>) => {
    if (mouseStartX.current !== null) {
      const dx = e.clientX - mouseStartX.current;
      if (Math.abs(dx) > 40) {
        if (dx < 0) nextMobile();
        else prevMobile();
      }
      mouseStartX.current = null;
    }
  };

  useEffect(() => {
    if (!isEverVisible || !isInViewport || isPaused) return;

    if (window.innerWidth >= 768) {
      const el = marqueeRef.current;
      if (!el) return;
      scrollPosRef.current = el.scrollLeft;

      let animId: number;
      let lastTime = performance.now();
      const speed = 24;

      const step = (now: number) => {
        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;
        const container = marqueeRef.current;
        if (container) {
          scrollPosRef.current += speed * dt;
          const singleSetWidth = container.scrollWidth / repeatCount;
          if (singleSetWidth > 0) {
            if (scrollPosRef.current >= singleSetWidth * 2.5) {
              scrollPosRef.current -= singleSetWidth;
            } else if (scrollPosRef.current <= singleSetWidth * 0.5) {
              scrollPosRef.current += singleSetWidth;
            }
          }
          container.scrollLeft = scrollPosRef.current;
        }
        animId = requestAnimationFrame(step);
      };

      animId = requestAnimationFrame(step);
      return () => cancelAnimationFrame(animId);
    } else {
      const interval = window.setInterval(() => {
        setDirection(1);
        setMobileIndex((prev) => (prev + 1) % prints.length);
      }, 5000);
      return () => window.clearInterval(interval);
    }
  }, [isEverVisible, isInViewport, isPaused, prints.length, repeatCount]);

  const scrollDesktopNext = () => {
    pauseTemporarily(3500);
    const el = marqueeRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.85, 360);
    el.scrollBy({ left: step, behavior: "smooth" });
    window.setTimeout(() => {
      if (el) {
        scrollPosRef.current = el.scrollLeft;
        const singleSetWidth = el.scrollWidth / repeatCount;
        if (singleSetWidth > 0 && el.scrollLeft >= singleSetWidth * 2.5) {
          el.scrollLeft -= singleSetWidth;
          scrollPosRef.current = el.scrollLeft;
        }
      }
    }, 350);
  };

  const scrollDesktopPrev = () => {
    pauseTemporarily(3500);
    const el = marqueeRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.85, 360);
    el.scrollBy({ left: -step, behavior: "smooth" });
    window.setTimeout(() => {
      if (el) {
        scrollPosRef.current = el.scrollLeft;
        const singleSetWidth = el.scrollWidth / repeatCount;
        if (singleSetWidth > 0 && el.scrollLeft <= singleSetWidth * 0.5) {
          el.scrollLeft += singleSetWidth;
          scrollPosRef.current = el.scrollLeft;
        }
      }
    }, 350);
  };

  const handlePrevClick = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      prevMobile();
    } else {
      scrollDesktopPrev();
    }
  };

  const handleNextClick = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      nextMobile();
    } else {
      scrollDesktopNext();
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedImage(null);
    };
    if (zoomedImage) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomedImage]);

  const currentMobilePrint = prints[mobileIndex] || prints[0];

  return (
    <section
      ref={sectionRef}
      className="pt-8 pb-6 md:pt-14 md:pb-10 relative z-10 w-full overflow-hidden bg-gradient-to-b from-[#090d20] via-[#111938] to-[#090d20] border-y border-brand-orange/20 shadow-[inset_0_1px_0_rgba(249,115,22,0.15),inset_0_-1px_0_rgba(249,115,22,0.15)] my-6"
    >
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-brand-orange/60 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-brand-orange/40 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] max-w-full h-[260px] bg-gradient-to-b from-brand-orange/20 via-amber-500/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-indigo-600/15 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[160px] bg-brand-orange/10 blur-2xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(249,115,22,0.15)_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col">
        <div className="text-center max-w-4xl mx-auto space-y-1.5 md:space-y-2">
          <h3 className="text-2xl sm:text-3xl md:text-5xl font-display font-black text-white uppercase italic tracking-tight leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
            QUEM JÁ ENTROU, RECOMENDA.
          </h3>
          <p className="text-sm sm:text-base md:text-xl font-bold uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-brand-orange via-amber-300 to-brand-amber">
            VEJA O QUE DIZEM OS BAIXISTAS
          </p>
        </div>
      </div>

      {/* Mobile Swipe Carousel */}
      <div className="block md:hidden relative w-full mt-5 select-none px-4">
        <div
          className="relative w-full max-w-[340px] xs:max-w-[360px] mx-auto"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevMobile();
            }}
            aria-label="Testemunho anterior"
            className="absolute -left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/85 hover:bg-brand-orange border border-white/20 text-white flex items-center justify-center backdrop-blur-md shadow-xl transition-all active:scale-90 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextMobile();
            }}
            aria-label="Testemunho seguinte"
            className="absolute -right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/85 hover:bg-brand-orange border border-white/20 text-white flex items-center justify-center backdrop-blur-md shadow-xl transition-all active:scale-90 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <motion.div
            className="overflow-hidden w-full transition-[height] duration-300 ease-out"
            animate={{ height: mobileHeight || "auto" }}
            transition={{ duration: 0.32, ease: "easeOut" }}
          >
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={mobileIndex}
                ref={mobileCardRef}
                custom={direction}
                initial={{ opacity: 0, x: direction * 35 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -35 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="w-full flex items-center justify-center cursor-zoom-in"
                onClick={() =>
                  setZoomedImage({
                    url: currentMobilePrint.imageUrl,
                    alt: currentMobilePrint.alt
                  })
                }
              >
                <img
                  src={currentMobilePrint.imageUrl}
                  alt={currentMobilePrint.alt || "Testemunho de aluno"}
                  onLoad={updateMobileHeight}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block rounded-xl shadow-lg shadow-black/50 object-contain border border-white/[0.08]"
                  draggable={false}
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Desktop Auto-Scrolling Marquee */}
      <div className="hidden md:block relative w-full overflow-hidden mt-6 md:mt-8 select-none group">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-r from-[#090d20] via-[#111938]/90 to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-l from-[#090d20] via-[#111938]/90 to-transparent z-10" />

        <button
          type="button"
          onClick={scrollDesktopPrev}
          aria-label="Testemunho anterior"
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/75 hover:bg-brand-orange border border-white/20 hover:border-brand-orange text-white flex items-center justify-center backdrop-blur-md shadow-2xl transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          type="button"
          onClick={scrollDesktopNext}
          aria-label="Testemunho seguinte"
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/75 hover:bg-brand-orange border border-white/20 hover:border-brand-orange text-white flex items-center justify-center backdrop-blur-md shadow-2xl transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <div
          ref={marqueeRef}
          className="overflow-x-auto scrollbar-none flex items-start gap-4 md:gap-6 py-2 px-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            if (pauseTimeoutRef.current) {
              window.clearTimeout(pauseTimeoutRef.current);
              pauseTimeoutRef.current = null;
            }
            if (marqueeRef.current) {
              scrollPosRef.current = marqueeRef.current.scrollLeft;
            }
            setIsPaused(false);
          }}
          onMouseDown={() => pauseTemporarily(3500)}
          onScroll={() => {
            if (isPaused && marqueeRef.current) {
              scrollPosRef.current = marqueeRef.current.scrollLeft;
            }
          }}
        >
          {repeatedPrints.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="w-[320px] md:w-[360px] lg:w-[390px] shrink-0 cursor-zoom-in transition-transform duration-300 hover:scale-[1.02]"
              onClick={() => setZoomedImage({ url: item.imageUrl, alt: item.alt })}
            >
              <img
                src={item.imageUrl}
                alt={item.alt || "Testemunho de aluno"}
                onLoad={initDesktopScroll}
                referrerPolicy="no-referrer"
                className="w-full h-auto block rounded-xl shadow-lg shadow-black/40 border border-white/[0.08]"
                loading="eager"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-center gap-3 mt-4 sm:mt-5 px-3">
        <button
          type="button"
          onClick={handlePrevClick}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-brand-orange text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-white border border-white/10 hover:border-brand-orange transition-all duration-200 active:scale-95 cursor-pointer"
          aria-label="Testemunho anterior"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Anterior</span>
        </button>

        <div className="flex flex-col items-center">
          <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-400 select-none">
            Deslize ou utilize as setas
          </span>
          <div className="flex md:hidden items-center gap-1.5 mt-1">
            {prints.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  pauseTemporarily(5000);
                  setDirection(idx > mobileIndex ? 1 : -1);
                  setMobileIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === mobileIndex
                    ? "w-4 bg-brand-orange"
                    : "w-1.5 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Ir para o testemunho ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleNextClick}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-brand-orange text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-white border border-white/10 hover:border-brand-orange transition-all duration-200 active:scale-95 cursor-pointer"
          aria-label="Avançar testemunho"
        >
          <span>Seguinte</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Bottom CTA Footer inside Testimonials */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col mt-4 md:mt-6 text-center">
        <div className="inline-flex flex-col items-center gap-1.5 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 w-full">
            <div className="h-[1px] flex-1 max-w-[80px] bg-gradient-to-r from-transparent via-brand-orange/40 to-transparent" />
            <div className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
            <div className="h-[1px] flex-1 max-w-[80px] bg-gradient-to-r from-transparent via-brand-orange/40 to-transparent" />
          </div>
          <p className="text-lg sm:text-xl md:text-2xl font-display font-extrabold uppercase italic tracking-tight text-white drop-shadow-[0_2px_12px_rgba(249,115,22,0.25)]">
            AGORA É A SUA VEZ!
          </p>
          <a
            href="#cta-section"
            className="inline-flex items-center gap-1.5 text-xs md:text-sm font-mono uppercase tracking-wider text-brand-orange hover:text-brand-amber transition-colors group cursor-pointer"
          >
            <span>APROVEITE ESTA OFERTA ESPECIAL!</span>
            <ChevronDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform" />
          </a>
        </div>
      </div>

      {/* Zoomed Lightbox Modal */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedImage(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md p-4 md:p-8 flex items-center justify-center cursor-pointer"
          >
            <div
              className="relative max-w-4xl max-h-[90vh] w-full flex flex-col items-center justify-center cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setZoomedImage(null)}
                className="absolute -top-12 right-0 p-2 text-slate-300 hover:text-white bg-white/10 rounded-full transition-colors cursor-pointer"
                aria-label="Fechar ampliação"
              >
                <X className="w-6 h-6" />
              </button>
              <img
                src={zoomedImage.url}
                alt={zoomedImage.alt || "Testemunho ampliado"}
                referrerPolicy="no-referrer"
                className="max-h-[85vh] w-auto max-w-full object-contain rounded-xl shadow-2xl border border-white/10"
              />
              <p className="mt-3 text-xs font-mono text-slate-400">
                Toque fora ou prima o X para fechar
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
