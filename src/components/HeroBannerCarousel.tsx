"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Gift,
  Truck,
} from "lucide-react";

interface BannerSlide {
  id: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  eyebrow: string;
  title: string;
  ribbon: string;
  subtitle: string;
  cta: string;
  bgClass: string;
}

const SLIDES: BannerSlide[] = [
  {
    id: "navidad-1",
    imageSrc: "/banners/navidad-1.jpg",
    imageAlt: "Esta Navidad, regalá Buen Mate — Encontrá el regalo ideal",
    href: "/productos/combos",
    eyebrow: "Edición Fiestas",
    title: "ESTA NAVIDAD",
    ribbon: "REGALÁ BUEN MATE",
    subtitle:
      "Combos listos para regalar, mates en cuero con virola de alpaca y grabado láser personalizado.",
    cta: "Encontrá el regalo ideal",
    bgClass: "from-[#171210] via-[#261417] to-[#0E0D0D]",
  },
  {
    id: "navidad-2",
    imageSrc: "/banners/navidad-2.jpg",
    imageAlt: "Esta Navidad, regalá Buen Mate — Comprar regalos de Navidad",
    href: "/productos",
    eyebrow: "Regalos originales y artesanales",
    title: "ESTA NAVIDAD,",
    ribbon: "REGALÁ BUEN MATE",
    subtitle:
      "Regalos originales, artesanales y con identidad argentina. Retiro gratis en Alta Gracia y Nueva Córdoba.",
    cta: "Comprar regalos de Navidad",
    bgClass: "from-[#1A1612] via-[#131814] to-[#0E0F0E]",
  },
];

export default function HeroBannerCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [missingImages, setMissingImages] = useState<Record<string, boolean>>(
    {}
  );

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = SLIDES[activeIndex];
  const hasRealBanner = !missingImages[currentSlide.id];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <section
      aria-label="Promociones destacadas"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative bg-[#0F0F0F] overflow-hidden border-b border-[#B97A3E]/25"
    >
      {hasRealBanner ? (
        <Link href={currentSlide.href} className="block relative w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={currentSlide.imageSrc}
            src={currentSlide.imageSrc}
            alt={currentSlide.imageAlt}
            onError={() =>
              setMissingImages((prev) => ({
                ...prev,
                [currentSlide.id]: true,
              }))
            }
            className="w-full h-[260px] sm:h-[420px] lg:h-[520px] object-cover object-center block"
          />
        </Link>
      ) : (
        /* Respaldo visual fiel al banner de Navidad hasta que se guarden los JPG en public/banners/ */
        <div
          className={`relative bg-gradient-to-r ${currentSlide.bgClass} text-[#F3ECDF] min-h-[420px] sm:min-h-[480px] flex items-center`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(185,122,62,0.18),transparent_55%)] pointer-events-none" />
          <div className="relative max-w-6xl mx-auto w-full px-6 sm:px-10 py-14 sm:py-20">
            <div className="max-w-2xl space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D49B63]">
                <Gift className="w-4 h-4" />
                {currentSlide.eyebrow}
              </div>

              <div className="space-y-2.5">
                <h1 className="font-editorial text-4xl sm:text-6xl font-semibold tracking-tight leading-none text-[#F3ECDF]">
                  {currentSlide.title}
                </h1>
                <div className="inline-block bg-[#8B1A24] px-5 py-2 rounded-xl shadow-lg border border-[#F3ECDF]/15">
                  <span className="text-xl sm:text-3xl font-extrabold tracking-wide text-[#F3ECDF]">
                    {currentSlide.ribbon}
                  </span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#D7D1C7] max-w-xl leading-relaxed">
                {currentSlide.subtitle}
              </p>

              {/* 3 diferenciales del banner real */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 pt-2 max-w-xl text-xs">
                <div className="flex items-center gap-2.5 text-[#F3ECDF]">
                  <CreditCard className="w-5 h-5 text-[#D49B63] shrink-0" />
                  <span className="font-semibold uppercase leading-tight">
                    Hasta 3 cuotas sin interés
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-[#F3ECDF]">
                  <Truck className="w-5 h-5 text-[#D49B63] shrink-0" />
                  <span className="font-semibold uppercase leading-tight">
                    Envíos a todo el país
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-[#F3ECDF]">
                  <CreditCard className="w-5 h-5 text-[#D49B63] shrink-0" />
                  <span className="font-semibold uppercase leading-tight">
                    Aceptamos todas las tarjetas
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href={currentSlide.href}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#8B1A24] hover:bg-[#70141D] text-[#F3ECDF] text-sm font-bold tracking-wide transition-colors shadow-lg"
                >
                  {currentSlide.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/personalizar"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#C8C4BA]/35 hover:border-[#F3ECDF] text-[#F3ECDF] text-sm font-semibold transition-colors"
                >
                  Probar grabado láser
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Controles del carrusel */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Banner anterior"
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/55 hover:bg-black/80 text-[#F3ECDF] flex items-center justify-center border border-white/15 transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={handleNext}
        aria-label="Banner siguiente"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/55 hover:bg-black/80 text-[#F3ECDF] flex items-center justify-center border border-white/15 transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Indicador de slide */}
      <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/15">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Ir al banner ${index + 1}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              index === activeIndex
                ? "w-6 bg-[#B97A3E]"
                : "w-2 bg-white/45 hover:bg-white/80"
            }`}
          />
        ))}
        <span className="text-[11px] text-[#E6DFD2] font-medium ml-1">
          {activeIndex + 1} / {SLIDES.length}
        </span>
      </div>
    </section>
  );
}