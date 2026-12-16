"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Film,
  Gift,
  MessageCircle,
  Package,
  PenTool,
  Plus,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useCart } from "@/components/CartContext";
import ProductArtwork from "@/components/ProductArtwork";
import {
  PRODUCTS,
  formatPrice,
  getDiscountPercent,
  getInstallmentPrice,
  getTransferPrice,
  type Product,
  type ProductArtworkType,
  type ProductCategory,
  type ProductMaterialTone,
} from "@/data/products";
import { STORE } from "@/data/store";

interface CategoryCardItem {
  category: ProductCategory;
  slug: string;
  label: string;
  artwork: ProductArtworkType;
  tone: ProductMaterialTone;
  laminaNumber: string;
}

const CATEGORY_CARDS: CategoryCardItem[] = [
  {
    category: "Imperiales",
    slug: "imperiales",
    label: "Imperiales",
    artwork: "imperial",
    tone: "bordo",
    laminaNumber: "02",
  },
  {
    category: "Camioneros",
    slug: "camioneros",
    label: "Camioneros",
    artwork: "camionero",
    tone: "negro",
    laminaNumber: "03",
  },
  {
    category: "Torpedos",
    slug: "torpedos",
    label: "Torpedos",
    artwork: "torpedo",
    tone: "bordo",
    laminaNumber: "04",
  },
  {
    category: "Combos",
    slug: "combos",
    label: "Combos",
    artwork: "combo",
    tone: "caramelo",
    laminaNumber: "13",
  },
  {
    category: "Bombillas",
    slug: "bombillas",
    label: "Bombillas",
    artwork: "bombilla",
    tone: "alpaca",
    laminaNumber: "07",
  },
  {
    category: "Termos",
    slug: "termos",
    label: "Termos",
    artwork: "termo",
    tone: "negro",
    laminaNumber: "09",
  },
  {
    category: "Materas",
    slug: "materas",
    label: "Materas",
    artwork: "matera",
    tone: "bordo",
    laminaNumber: "11",
  },
  {
    category: "Yerbas",
    slug: "yerbas",
    label: "Yerbas",
    artwork: "yerba",
    tone: "yerba",
    laminaNumber: "12",
  },
];

const FEATURED_IDS = [
  "imperial-uruguayo",
  "torpedo-imperial-alpaca",
  "camionero-cincelado-alpaca",
  "combo-gaucho",
];

const VIDEO_REELS = [
  {
    id: "video-1",
    src: "/videos/video-1.mp4",
    tag: "Taller láser",
    title: "Grabado en virola paso a paso",
    caption: "Así salen los mates personalizados antes de despachar.",
  },
  {
    id: "video-2",
    src: "/videos/video-2.mp4",
    tag: "Regalos de Navidad",
    title: "Combos listos para entregar",
    caption: "Imperiales, bombillas y termos combinados para las fiestas.",
  },
  {
    id: "video-3",
    src: "/videos/video-3.mp4",
    tag: "Nuestros locales",
    title: "Alta Gracia y Nueva Córdoba",
    caption: "Pasá a elegir tu mate en mano o retirá sin costo.",
  },
];

const WHY_US_ROWS = [
  "Garantía de 365 días",
  "Grabado láser personalizado",
  "Despacho en el día",
  "Retiro gratis en Alta Gracia y Nueva Córdoba",
  "Atención por WhatsApp",
];

const FAQ_ITEMS = [
  {
    question: "¿Qué medios de pago aceptan?",
    answer:
      "Podés pagar con todas las tarjetas en hasta 3 cuotas sin interés, o por transferencia bancaria con 10% OFF aplicado sobre el total de tu compra.",
  },
  {
    question: "¿Cuánto demoran los envíos y cuándo es gratis?",
    answer:
      "Despachamos en 24 a 48 horas hábiles y los envíos llegan en 3 a 7 días hábiles a todo el país. Si tu compra supera los $80.000, el envío es gratis.",
  },
  {
    question: "¿Dónde puedo retirar mi pedido sin cargo?",
    answer:
      "Podés retirar gratis en cualquiera de nuestros dos locales: Prudencio Bustos 34 (Alta Gracia, de 9 a 13 h y de 17 a 21 h) o Buenos Aires 415 (Nueva Córdoba, de 10 a 20 h de corrido).",
  },
  {
    question: "¿Cómo funciona el grabado láser personalizado?",
    answer:
      "Grabamos sobre la parte superior de la virola en mates y sobre la caña en bombillas. Antes de pasar la pieza por el láser siempre te mandamos un boceto por WhatsApp para que lo apruebes. Podés probar una idea desde la sección Grabado láser y pedir cotización directa.",
  },
  {
    question: "¿Qué cubre la garantía de 365 días?",
    answer:
      "Revisamos cada mate a mano antes de enviarlo. Si recibís tu compra y no quedás conforme, contás con garantía de 365 días con reintegro del 100%.",
  },
  {
    question: "¿Cómo curo mi mate de calabaza?",
    answer:
      "Antes de estrenarlo conviene curarlo con yerba húmeda usada y agua tibia durante 24 a 48 horas para sellar los poros. En la sección El ritual tenés el paso a paso completo.",
  },
];

export default function HomeShowcase() {
  const { addItem } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [missingVideos, setMissingVideos] = useState<Record<string, boolean>>(
    {}
  );
  const [mutedVideos, setMutedVideos] = useState<Record<string, boolean>>({
    "video-1": true,
    "video-2": true,
    "video-3": true,
  });

  const featuredProducts = FEATURED_IDS.map((id) =>
    PRODUCTS.find((product) => product.id === id)
  ).filter((item): item is Product => Boolean(item));

  const handleQuickAdd = (product: Product) => {
    const defaultVariant = [
      product.colors?.[0],
      product.sizes?.[0] ? `Tam. ${product.sizes[0]}` : undefined,
    ]
      .filter(Boolean)
      .join(" · ");

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      tone: product.tone,
      laminaNumber: product.laminaNumber,
      variant: defaultVariant || undefined,
      note: product.giftNote,
    });

    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <>
      {/* 1. GRILLA VISUAL DE CATEGORÍAS */}
      <section className="bg-[#F3ECDF] py-14 sm:py-20 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B97A3E]">
                Tienda online
              </p>
              <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-[#0F0F0F] mt-1">
                Buscá por categoría
              </h2>
            </div>

            <Link
              href="/productos"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6E1F2B] hover:text-[#0F0F0F] transition-colors"
            >
              Ver todo el catálogo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5">
            {CATEGORY_CARDS.map((item) => {
              const count = PRODUCTS.filter(
                (p) => p.category === item.category
              ).length;

              return (
                <Link
                  key={item.slug}
                  href={`/productos/${item.slug}`}
                  className="group rounded-2xl bg-[#FAF6EE] border border-[#D8CEBC] overflow-hidden hover:border-[#0F0F0F] hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="h-32 sm:h-40 relative">
                    <ProductArtwork
                      artwork={item.artwork}
                      tone={item.tone}
                      laminaNumber={item.laminaNumber}
                      compact
                    />
                  </div>
                  <div className="px-4 py-3 flex items-center justify-between gap-2 bg-[#FAF6EE]">
                    <div>
                      <p className="font-editorial text-base sm:text-lg font-semibold text-[#0F0F0F] leading-tight">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-[#6B655C]">
                        {count} {count === 1 ? "opción" : "opciones"}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#B97A3E] group-hover:translate-x-0.5 transition-transform shrink-0" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. PRODUCTOS DESTACADOS (VIDRIERA COMPACTA) */}
      <section className="bg-[#EAE1D0]/65 border-y border-[#DFD5C3] py-14 sm:py-20 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E1F2B]">
                Destacados
              </p>
              <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-[#0F0F0F] mt-1">
                Los más elegidos para regalar
              </h2>
            </div>

            <Link
              href="/productos"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F0F0F] hover:bg-[#242424] text-[#F3ECDF] text-xs sm:text-sm font-semibold transition-colors self-start sm:self-auto"
            >
              Ver los {PRODUCTS.length} productos
              <ArrowRight className="w-4 h-4 text-[#B97A3E]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product) => {
              const discount = getDiscountPercent(
                product.price,
                product.compareAtPrice
              );
              const transfer = getTransferPrice(product.price);
              const installment = getInstallmentPrice(product.price);
              const isAdded = addedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group rounded-2xl bg-[#FAF6EE] border border-[#D8CEBC] overflow-hidden flex flex-col hover:shadow-xl transition-all"
                >
                  <Link
                    href={`/producto/${product.id}`}
                    className="relative h-52 block"
                  >
                    {discount && (
                      <span className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full bg-[#6E1F2B] text-[#F3ECDF] text-[10px] font-bold uppercase tracking-wider">
                        {discount}% OFF
                      </span>
                    )}
                    <ProductArtwork
                      artwork={product.artwork}
                      tone={product.tone}
                      laminaNumber={product.laminaNumber}
                      compact
                    />
                  </Link>

                  <div className="p-4 sm:p-5 flex flex-col flex-1">
                    <p className="text-[11px] uppercase tracking-wider text-[#8A5A2B] font-semibold">
                      {product.category}
                    </p>
                    <Link
                      href={`/producto/${product.id}`}
                      className="font-editorial text-lg font-semibold text-[#0F0F0F] hover:text-[#6E1F2B] transition-colors mt-0.5 leading-snug"
                    >
                      {product.name}
                    </Link>

                    {product.giftNote && (
                      <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5B7348] mt-1.5">
                        <Gift className="w-3.5 h-3.5 shrink-0" />
                        {product.giftNote}
                      </p>
                    )}

                    <div className="mt-auto pt-4 space-y-0.5">
                      {product.compareAtPrice && (
                        <p className="text-xs text-[#7D766B] line-through">
                          {formatPrice(product.compareAtPrice)}
                        </p>
                      )}
                      <p className="font-editorial text-2xl font-semibold text-[#0F0F0F]">
                        {formatPrice(product.price)}
                      </p>
                      <p className="text-[11px] font-semibold text-[#6E1F2B]">
                        {formatPrice(transfer)} transf. (-10%)
                      </p>
                      <p className="text-[11px] text-[#4A4640]">
                        3 × {formatPrice(installment)} sin interés
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E0D6C4] flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          isAdded
                            ? "bg-[#6E1F2B] text-[#F3ECDF]"
                            : "bg-[#0F0F0F] hover:bg-[#262626] text-[#F3ECDF]"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#B97A3E]" />
                            Agregado
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 text-[#B97A3E]" />
                            Agregar
                          </>
                        )}
                      </button>

                      <Link
                        href={`/producto/${product.id}`}
                        className="py-2.5 px-3 rounded-full border border-[#D4C9B6] hover:border-[#0F0F0F] text-xs font-semibold text-[#2A2723] transition-colors"
                      >
                        Ver
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ACCESOS A GRABADO LÁSER Y ARMADOR DE COMBOS */}
      <section className="bg-[#0F0F0F] text-[#F3ECDF] py-14 sm:py-20 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Grabado láser */}
          <div className="rounded-3xl bg-[#171717] border border-[#B97A3E]/30 p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B97A3E]">
                <PenTool className="w-4 h-4" />
                Personalización en vivo
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F3ECDF] leading-tight">
                Probá tu grabado láser en virola o bombilla
              </h3>
              <p className="text-sm text-[#C8C4BA] leading-relaxed">
                Escribí el nombre o fecha, mirá cómo queda desde arriba en la
                virola de alpaca y pedinos el boceto real por WhatsApp antes de
                grabar.
              </p>
            </div>
            <div>
              <Link
                href="/personalizar"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B97A3E] hover:bg-[#A36932] text-[#0F0F0F] text-sm font-bold transition-colors"
              >
                Abrir simulador de grabado
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Armá tu combo */}
          <div className="rounded-3xl bg-gradient-to-br from-[#3D1219] via-[#260C11] to-[#14080A] border border-[#B97A3E]/30 p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D49B63]">
                <Package className="w-4 h-4" />
                15% OFF armando tu set
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F3ECDF] leading-tight">
                Armá tu combo a medida para estas fiestas
              </h3>
              <p className="text-sm text-[#E6DFD2]/85 leading-relaxed">
                Elegí Imperial, Camionero o Torpedo, sumá bombilla, termo o
                matera y calculá el ahorro al instante con envío gratis.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/personalizar#combos"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F3ECDF] hover:bg-white text-[#0F0F0F] text-sm font-bold transition-colors"
              >
                Armar mi combo
                <ArrowRight className="w-4 h-4 text-[#6E1F2B]" />
              </Link>
              <Link
                href="/ritual"
                className="text-xs sm:text-sm font-semibold text-[#D49B63] hover:text-[#F3ECDF] underline underline-offset-4 transition-colors"
              >
                Guía de curado y cebada →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECCIÓN DE VIDEOS (REELS / SHOWROOM) */}
      <section className="bg-[#151515] text-[#F3ECDF] py-14 sm:py-20 px-5 sm:px-8 border-t border-[#C8C4BA]/15">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B97A3E] inline-flex items-center gap-2">
                <Film className="w-3.5 h-3.5" />
                En video
              </p>
              <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-[#F3ECDF] mt-1">
                Mirá los mates y grabados de cerca
              </h2>
            </div>

            <a
              href={STORE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-[#B97A3E] hover:text-[#F3ECDF] transition-colors"
            >
              Ver más en {STORE.instagramHandle} →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {VIDEO_REELS.map((reel) => {
              const hasVideo = !missingVideos[reel.id];
              const isMuted = mutedVideos[reel.id] ?? true;

              return (
                <div
                  key={reel.id}
                  className="rounded-3xl bg-[#0F0F0F] border border-[#C8C4BA]/20 overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[9/14] bg-gradient-to-b from-[#241E1A] via-[#151311] to-[#0B0B0B] overflow-hidden">
                    {hasVideo ? (
                      <>
                        <video
                          src={reel.src}
                          autoPlay
                          loop
                          muted={isMuted}
                          playsInline
                          onError={() =>
                            setMissingVideos((prev) => ({
                              ...prev,
                              [reel.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setMutedVideos((prev) => ({
                              ...prev,
                              [reel.id]: !isMuted,
                            }))
                          }
                          aria-label={isMuted ? "Activar sonido" : "Silenciar"}
                          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-[#F3ECDF] flex items-center justify-center border border-white/15 cursor-pointer"
                        >
                          {isMuted ? (
                            <VolumeX className="w-4 h-4" />
                          ) : (
                            <Volume2 className="w-4 h-4 text-[#B97A3E]" />
                          )}
                        </button>
                      </>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                        <div className="w-14 h-14 rounded-full bg-[#B97A3E]/15 border border-[#B97A3E]/40 flex items-center justify-center text-[#B97A3E]">
                          <Film className="w-6 h-6" />
                        </div>
                        <p className="text-xs uppercase tracking-[0.2em] text-[#B97A3E] font-semibold">
                          {reel.tag}
                        </p>
                        <p className="font-editorial text-xl font-semibold text-[#F3ECDF]">
                          {reel.title}
                        </p>
                        <a
                          href={STORE.instagramUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-semibold text-[#C8C4BA] hover:text-[#F3ECDF] underline underline-offset-4 pt-1"
                        >
                          Ver en {STORE.instagramHandle}
                        </a>
                      </div>
                    )}

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 pointer-events-none">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#6E1F2B] text-[#F3ECDF] text-[10px] font-bold uppercase tracking-wider mb-2">
                        {reel.tag}
                      </span>
                      <p className="font-editorial text-lg font-semibold text-[#F3ECDF] leading-snug">
                        {reel.title}
                      </p>
                      <p className="text-xs text-[#C8C4BA] mt-1">
                        {reel.caption}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. COMPARATIVO «¿POR QUÉ ELEGIRNOS?» (FIEL AL SITIO ACTUAL) */}
      <section className="bg-[#F7F5F2] text-[#141414] py-16 sm:py-24 px-5 sm:px-8 border-t border-[#E3DDD2]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F0F0F]">
              ¿Por qué elegirnos?
            </h2>
            <p className="text-sm sm:text-base text-[#4A4640] leading-relaxed">
              Cada mate pasa por nuestras manos antes de salir: lo revisamos
              como si fuera para nosotros. Y si no quedás conforme, lo podés
              devolver. Así de seguros estamos de lo que vendemos.
            </p>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[460px] grid grid-cols-12 items-stretch">
              {/* Encabezado de columnas */}
              <div className="col-span-6 pb-4" />
              <div className="col-span-3 bg-[#0F0F0F] text-[#F3ECDF] rounded-t-2xl py-5 px-3 text-center font-semibold text-sm sm:text-base">
                Buen Mate
              </div>
              <div className="col-span-3 py-5 px-3 text-center font-semibold text-sm sm:text-base text-[#9A958E]">
                Otros
              </div>

              {/* Filas */}
              {WHY_US_ROWS.map((label, idx) => {
                const isLast = idx === WHY_US_ROWS.length - 1;
                return (
                  <div
                    key={label}
                    className="col-span-12 grid grid-cols-12 items-center border-t border-[#E4E0D8]"
                  >
                    <div className="col-span-6 py-5 pr-4 text-sm sm:text-base font-medium text-[#1F1D1A]">
                      {label}
                    </div>

                    <div
                      className={`col-span-3 bg-[#0F0F0F] py-5 flex items-center justify-center ${
                        isLast ? "rounded-b-2xl" : ""
                      }`}
                    >
                      <span className="w-8 h-8 rounded-full bg-[#FFFFFF] text-[#0F0F0F] flex items-center justify-center shadow-sm">
                        <Check className="w-4 h-4 stroke-[2.6]" />
                      </span>
                    </div>

                    <div className="col-span-3 py-5 flex items-center justify-center">
                      <span className="w-8 h-8 rounded-full bg-[#EAE7E1] text-[#9A958E] flex items-center justify-center">
                        <X className="w-4 h-4 stroke-[2.2]" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. PREGUNTAS FRECUENTES (ACORDEÓN) */}
      <section className="bg-[#F3ECDF] py-16 sm:py-24 px-5 sm:px-8 border-t border-[#DFD5C3]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center space-y-2 mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B97A3E]">
              Dudas comunes
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F0F0F]">
              Preguntas frecuentes
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={item.question}
                  className="rounded-2xl bg-[#FAF6EE] border border-[#DDD3C2] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaqIndex(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-semibold text-sm sm:text-base text-[#0F0F0F]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#B97A3E] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-sm text-[#4A4640] leading-relaxed border-t border-[#ECE3D3] pt-3">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <a
              href={`https://wa.me/${STORE.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0F0F0F] hover:bg-[#242424] text-[#F3ECDF] text-xs sm:text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#B97A3E]" />
              ¿Tenés otra consulta? Escribinos por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}