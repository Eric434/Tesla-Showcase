import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import modelSImg from "@assets/ogImage.jpg";
import modelSAsset from "@/assets/model-s.png";
import modelYAsset from "@/assets/model-y.png";
import cybertruckAsset from "@/assets/cybertruck.png";

const slides = [
  {
    id: "fsd",
    bg: "bg-gradient-to-b from-slate-800 via-slate-700 to-slate-900",
    title: "Full Self-Driving (Supervised)",
    subtitle: "Available for $99/mo",
    ctaPrimary: { label: "Demo FSD", href: "https://www.tesla.com/drive" },
    ctaSecondary: { label: "Learn More", href: "https://www.tesla.com/fsd" },
    image: null,
    bgImage: null,
    overlay: true,
    darkTitle: false,
  },
  {
    id: "lineup",
    bg: "bg-black",
    title: "The Tesla Lineup",
    subtitle: "Every car. Every charger. One mission.",
    ctaPrimary: { label: "Order Now", href: "https://www.tesla.com/models/design" },
    ctaSecondary: { label: "Explore All", href: "#models" },
    image: modelSImg,
    bgImage: modelSImg,
    overlay: true,
    darkTitle: false,
  },
  {
    id: "model-s",
    bg: "bg-black",
    title: "Model S",
    subtitle: "Plaid — 0-60 mph in 1.99 seconds",
    ctaPrimary: { label: "Order", href: "#model-s" },
    ctaSecondary: { label: "Learn", href: "#model-s" },
    image: modelSAsset,
    bgImage: null,
    overlay: false,
    darkTitle: false,
  },
  {
    id: "model-y",
    bg: "bg-zinc-900",
    title: "Model Y",
    subtitle: "America's Best Selling Vehicle",
    ctaPrimary: { label: "Order", href: "#model-y" },
    ctaSecondary: { label: "Learn", href: "#model-y" },
    image: modelYAsset,
    bgImage: null,
    overlay: false,
    darkTitle: false,
  },
  {
    id: "cybertruck",
    bg: "bg-zinc-950",
    title: "Cybertruck",
    subtitle: "Built for any planet",
    ctaPrimary: { label: "Order", href: "#cybertruck" },
    ctaSecondary: { label: "Learn", href: "#cybertruck" },
    image: cybertruckAsset,
    bgImage: null,
    overlay: false,
    darkTitle: false,
  },
];

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [playing, next]);

  const slide = slides[current];

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          className={`absolute inset-0 ${slide.bg}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
        >
          {slide.bgImage && (
            <div className="absolute inset-0">
              <img
                src={slide.bgImage}
                alt="Tesla lineup"
                className="w-full h-full object-cover"
              />
              {slide.overlay && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/60" />
              )}
            </div>
          )}

          {slide.id === "fsd" && (
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-br from-slate-800 via-slate-700 to-slate-950">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-full h-full">
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(62,106,225,0.15)_0%,_transparent_70%)]" />
                      <div className="absolute bottom-0 left-0 right-0 h-2/3 flex items-end justify-center pb-16 px-12">
                        <div className="w-full max-w-3xl aspect-video bg-slate-900/80 rounded-lg border border-white/10 overflow-hidden relative shadow-2xl">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-full h-full bg-gradient-to-b from-slate-600/60 to-slate-900/80" />
                          </div>
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                            <div className="w-32 h-px bg-[#3E6AE1]" />
                            <p className="text-[#3E6AE1] text-xs tracking-widest uppercase font-medium">
                              Autopilot Active
                            </p>
                            <div className="mt-2 w-16 h-16 rounded-full border-2 border-[#3E6AE1]/40 flex items-center justify-center">
                              <div className="w-8 h-8 rounded-full border-2 border-[#3E6AE1] animate-pulse" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          )}

          {slide.image && !slide.bgImage && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center pt-20"
              initial={{ scale: 1.08, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-contain px-8"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 flex flex-col items-center justify-between z-20 pt-28 pb-16 px-6">
        <motion.div
          key={`text-${slide.id}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-tight mb-3">
            {slide.title}
          </h1>
          <p className="text-base md:text-lg text-white/80 font-light">
            {slide.subtitle}
          </p>
        </motion.div>

        <motion.div
          key={`cta-${slide.id}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-col items-center gap-4 w-full max-w-sm"
        >
          <div className="flex gap-3 w-full">
            <a
              href={slide.ctaPrimary.href}
              target={slide.ctaPrimary.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex-1 py-3 text-sm font-semibold text-center text-white bg-[#3E6AE1] hover:bg-[#3E6AE1]/90 rounded-sm transition-colors"
            >
              {slide.ctaPrimary.label}
            </a>
            <a
              href={slide.ctaSecondary.href}
              target={slide.ctaSecondary.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex-1 py-3 text-sm font-semibold text-center text-[#171a20] bg-[#f4f4f4] hover:bg-white rounded-sm transition-colors"
            >
              {slide.ctaSecondary.label}
            </a>
          </div>
        </motion.div>
      </div>

      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 bg-black/20 hover:bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors"
        aria-label="Previous"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 bg-black/20 hover:bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors"
        aria-label="Next"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === current ? "bg-white w-5" : "bg-white/40"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      <button
        onClick={() => setPlaying(!playing)}
        className="absolute bottom-20 left-6 z-30 w-8 h-8 bg-black/30 hover:bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors"
        aria-label={playing ? "Pause" : "Play"}
      >
        {playing ? (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
          </svg>
        ) : (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>
    </section>
  );
}
