"use client";

import { useId, useState } from "react";
import { Check, MessageCircle, PenTool, Plus, Sparkles } from "lucide-react";
import { useCart } from "@/components/CartContext";
import {
  formatPrice,
  getInstallmentPrice,
  getTransferPrice,
  type ProductMaterialTone,
} from "@/data/products";
import { STORE } from "@/data/store";

type PieceType = "mate" | "bombilla";
type MateModelId = "imperial" | "torpedo";
type LeatherOptionId = "negro" | "bordo" | "crudo";
type EngravingFont = "editorial" | "sans" | "monograma";
type EngravingMotif = "ninguno" | "estrella" | "sol" | "rombo";

const MATE_MODELS: Record<
  MateModelId,
  { label: string; basePrice: number; laminaNumber: string }
> = {
  imperial: {
    label: "Imperial Uruguayo",
    basePrice: 69000,
    laminaNumber: "02",
  },
  torpedo: {
    label: "Torpedo Alpaca",
    basePrice: 69000,
    laminaNumber: "03",
  },
};

const BOMBILLA_MODEL = {
  id: "bombilla-pico-loro",
  label: "Bombilla Pico de Loro",
  basePrice: 49000,
  laminaNumber: "04",
};

const LEATHER_OPTIONS: Record<
  LeatherOptionId,
  {
    label: string;
    ringFill: string;
    ringStroke: string;
    swatch: string;
    tone: ProductMaterialTone;
  }
> = {
  negro: {
    label: "Cuero negro",
    ringFill: "#1A1A1A",
    ringStroke: "#3A3733",
    swatch: "bg-[#1A1A1A]",
    tone: "negro",
  },
  bordo: {
    label: "Bordó",
    ringFill: "#6E1F2B",
    ringStroke: "#943544",
    swatch: "bg-[#6E1F2B]",
    tone: "bordo",
  },
  crudo: {
    label: "Cuero crudo",
    ringFill: "#B97A3E",
    ringStroke: "#D49B63",
    swatch: "bg-[#B97A3E]",
    tone: "caramelo",
  },
};

const FONT_OPTIONS: Record<
  EngravingFont,
  {
    label: string;
    fontFamily: string;
    letterSpacing: string;
    uppercase?: boolean;
  }
> = {
  editorial: {
    label: "Clásica Serif",
    fontFamily: "var(--font-playfair), Georgia, serif",
    letterSpacing: "1.8",
  },
  sans: {
    label: "Moderna",
    fontFamily: "var(--font-jakarta), system-ui, sans-serif",
    letterSpacing: "2.4",
    uppercase: true,
  },
  monograma: {
    label: "Iniciales",
    fontFamily: "var(--font-playfair), Georgia, serif",
    letterSpacing: "4.2",
    uppercase: true,
  },
};

const MOTIF_OPTIONS: { id: EngravingMotif; label: string; symbol: string }[] = [
  { id: "ninguno", label: "Solo texto", symbol: "" },
  { id: "estrella", label: "Estrella", symbol: "✦" },
  { id: "sol", label: "Sol criollo", symbol: "☀" },
  { id: "rombo", label: "Rombo", symbol: "◆" },
];

export default function LaserEngravingStudio() {
  const { addItem, openCart } = useCart();
  const svgUid = useId();

  const [pieceType, setPieceType] = useState<PieceType>("mate");
  const [model, setModel] = useState<MateModelId>("imperial");
  const [leather, setLeather] = useState<LeatherOptionId>("bordo");
  const [font, setFont] = useState<EngravingFont>("editorial");
  const [motif, setMotif] = useState<EngravingMotif>("estrella");
  const [topText, setTopText] = useState("BUEN MATE");
  const [bottomText, setBottomText] = useState("");
  const [added, setAdded] = useState(false);

  const activeMate = MATE_MODELS[model];
  const activeLeather = LEATHER_OPTIONS[leather];
  const activeFont = FONT_OPTIONS[font];
  const activeMotif =
    MOTIF_OPTIONS.find((item) => item.id === motif) ?? MOTIF_OPTIONS[0];

  const basePrice =
    pieceType === "mate" ? activeMate.basePrice : BOMBILLA_MODEL.basePrice;
  const transferPrice = getTransferPrice(basePrice);
  const installmentPrice = getInstallmentPrice(basePrice);

  const rawTop = topText.trim() || "TU NOMBRE";
  const displayTop = activeFont.uppercase ? rawTop.toUpperCase() : rawTop;

  const rawBottom = bottomText.trim();
  const displayBottom = activeFont.uppercase
    ? rawBottom.toUpperCase()
    : rawBottom;

  const decoratedTop = activeMotif.symbol
    ? `${activeMotif.symbol} ${displayTop} ${activeMotif.symbol}`
    : displayTop;

  const virolaTopFontSize =
    displayTop.length > 13 ? 11.5 : displayTop.length > 9 ? 13 : 14.5;
  const virolaBottomFontSize = displayBottom.length > 10 ? 11 : 12.5;
  const bombillaFontSize =
    displayTop.length > 13 ? 10 : displayTop.length > 9 ? 11.5 : 13;

  const topArcId = `${svgUid}-virola-top`;
  const bottomArcId = `${svgUid}-virola-bottom`;
  const alpacaGradId = `${svgUid}-alpaca-grad`;
  const innerGradId = `${svgUid}-inner-grad`;

  const pieceLabel =
    pieceType === "mate"
      ? `${activeMate.label} (${activeLeather.label})`
      : BOMBILLA_MODEL.label;

  const engravingAreaLabel =
    pieceType === "mate"
      ? "Cara superior de la virola"
      : "Caña de alpaca de la bombilla";

  const handleAddToCart = () => {
    const engravingNote =
      pieceType === "mate" && displayBottom
        ? `Grabado a cotizar en virola superior: «${displayTop}» / «${displayBottom}» (${activeFont.label})`
        : `Grabado a cotizar en ${
            pieceType === "mate" ? "virola superior" : "caña de bombilla"
          }: «${displayTop}» (${activeFont.label}${
            motif !== "ninguno" ? ` + ${activeMotif.label}` : ""
          })`;

    addItem({
      id:
        pieceType === "mate"
          ? `grabado-${model}`
          : `grabado-${BOMBILLA_MODEL.id}`,
      name:
        pieceType === "mate"
          ? `${activeMate.label} + grabado láser`
          : `${BOMBILLA_MODEL.label} + grabado láser`,
      price: basePrice,
      tone: pieceType === "mate" ? activeLeather.tone : "alpaca",
      laminaNumber:
        pieceType === "mate"
          ? activeMate.laminaNumber
          : BOMBILLA_MODEL.laminaNumber,
      variant: pieceType === "mate" ? activeLeather.label : "Alpaca",
      note: engravingNote,
    });

    setAdded(true);
    openCart();
    window.setTimeout(() => setAdded(false), 1400);
  };

  const handleRequestSketchWhatsApp = () => {
    const lines = [
      "Hola Buen Mate! Quiero pedir un boceto y cotización de grabado láser:",
      "",
      `• Pieza: ${pieceLabel}`,
      `• Zona: ${engravingAreaLabel}`,
      `• Texto principal: «${displayTop}»`,
      ...(pieceType === "mate" && displayBottom
        ? [`• Texto inferior: «${displayBottom}»`]
        : []),
      `• Tipografía: ${activeFont.label} · Detalle: ${activeMotif.label}`,
      `• Precio base de la pieza: ${formatPrice(basePrice)} (grabado láser a cotizar)`,
    ];

    const url = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="grabado"
      className="relative bg-[#0F0F0F] text-[#F3ECDF] dark-grain py-20 sm:py-28 px-5 sm:px-8 border-t border-[#B97A3E]/25"
    >
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <div className="max-w-2xl space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#B97A3E]">
            <PenTool className="w-3.5 h-3.5" />
            Grabado láser en mates y bombillas
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold leading-[1.08] text-[#F3ECDF]">
            Probá tu grabado{" "}
            <span className="text-[#B97A3E]">mirándolo desde arriba.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#C8C4BA] leading-relaxed">
            Personalizamos la cara superior de la virola en mates y la caña de
            nuestras bombillas. Armá una vista previa rápida y te mandamos el
            boceto real por WhatsApp antes de grabar.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Izquierda: Vista previa cenital / bombilla */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#161616] border border-[#C8C4BA]/20 p-5 sm:p-6 shadow-2xl">
              <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em] text-[#C8C4BA] mb-4">
                <span>
                  {pieceType === "mate"
                    ? "Vista desde arriba"
                    : "Vista de frente"}
                </span>
                <span className="text-[#B97A3E] font-semibold">
                  {pieceType === "mate"
                    ? "Virola superior"
                    : "Caña de alpaca"}
                </span>
              </div>

              <div className="rounded-2xl bg-gradient-to-b from-[#1B1A19] via-[#121212] to-[#0A0A0A] border border-[#B97A3E]/30 p-4 overflow-hidden">
                {pieceType === "mate" ? (
                  /* VISTA CENITAL DE LA VIROLA SUPERIOR */
                  <svg
                    viewBox="0 0 360 360"
                    className="w-full h-auto"
                    role="img"
                    aria-label={`Vista superior de la virola de ${activeMate.label} en ${activeLeather.label} grabada con ${displayTop}`}
                  >
                    <defs>
                      <linearGradient
                        id={alpacaGradId}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#ECE9E2" />
                        <stop offset="48%" stopColor="#CFCBC2" />
                        <stop offset="100%" stopColor="#E6E2D9" />
                      </linearGradient>

                      <radialGradient id={innerGradId} cx="50%" cy="45%" r="55%">
                        <stop offset="0%" stopColor="#26201A" />
                        <stop offset="75%" stopColor="#171310" />
                        <stop offset="100%" stopColor="#0C0A08" />
                      </radialGradient>

                      {/* Arco superior sobre el plano superior de la virola */}
                      <path
                        id={topArcId}
                        d="M 96,180 A 84,84 0 0,1 264,180"
                      />
                      {/* Arco inferior sobre el plano superior de la virola */}
                      <path
                        id={bottomArcId}
                        d="M 85,180 A 95,95 0 0,0 275,180"
                      />
                    </defs>

                    {/* Marco circular fino de plano técnico */}
                    <circle
                      cx="180"
                      cy="180"
                      r="156"
                      fill="none"
                      stroke="#B97A3E"
                      strokeOpacity="0.22"
                      strokeWidth="1"
                      strokeDasharray="3 5"
                    />

                    {/* Etiqueta limpia arriba (sin superposición) */}
                    <text
                      x="180"
                      y="32"
                      fill="#B97A3E"
                      fontSize="9"
                      letterSpacing="2.4"
                      fontWeight="600"
                      textAnchor="middle"
                    >
                      LÁSER EN VIROLA SUPERIOR
                    </text>

                    {/* Silueta exterior del cuero vista desde arriba */}
                    <circle
                      cx="180"
                      cy="180"
                      r="128"
                      fill={activeLeather.ringFill}
                      stroke={activeLeather.ringStroke}
                      strokeWidth="1.8"
                    />
                    {/* Costura perimetral sutil del cuero */}
                    <circle
                      cx="180"
                      cy="180"
                      r="119"
                      fill="none"
                      stroke="#F3ECDF"
                      strokeOpacity="0.25"
                      strokeWidth="1.1"
                      strokeDasharray="3 5"
                    />

                    {/* Cara superior plana de la virola de alpaca */}
                    <circle
                      cx="180"
                      cy="180"
                      r="108"
                      fill={`url(#${alpacaGradId})`}
                      stroke="#0F0F0F"
                      strokeWidth="1.6"
                    />
                    {/* Biseles finos de alpaca */}
                    <circle
                      cx="180"
                      cy="180"
                      r="103"
                      fill="none"
                      stroke="#7D7870"
                      strokeOpacity="0.45"
                      strokeWidth="0.9"
                    />
                    <circle
                      cx="180"
                      cy="180"
                      r="74"
                      fill="none"
                      stroke="#7D7870"
                      strokeOpacity="0.55"
                      strokeWidth="0.9"
                    />

                    {/* Boca interior de la calabaza */}
                    <circle
                      cx="180"
                      cy="180"
                      r="70"
                      fill={`url(#${innerGradId})`}
                      stroke="#3C352E"
                      strokeWidth="2"
                    />
                    <circle
                      cx="180"
                      cy="180"
                      r="63"
                      fill="none"
                      stroke="#5A4634"
                      strokeOpacity="0.35"
                      strokeWidth="1.2"
                    />

                    {/* Referencia muy sutil al centro */}
                    <text
                      x="180"
                      y="177"
                      fill="#C8C4BA"
                      fillOpacity="0.28"
                      fontSize="8.5"
                      letterSpacing="2.4"
                      textAnchor="middle"
                    >
                      BOCA DEL MATE
                    </text>
                    <text
                      x="180"
                      y="192"
                      fill="#B97A3E"
                      fillOpacity="0.36"
                      fontSize="8"
                      letterSpacing="1.8"
                      textAnchor="middle"
                    >
                      {activeMate.label.toUpperCase()}
                    </text>

                    {/* GRABADO LÁSER CURVO — ARCO SUPERIOR */}
                    <text
                      fill="#191714"
                      fontSize={virolaTopFontSize}
                      fontWeight="700"
                      letterSpacing={activeFont.letterSpacing}
                      style={{ fontFamily: activeFont.fontFamily }}
                    >
                      <textPath
                        href={`#${topArcId}`}
                        startOffset="50%"
                        textAnchor="middle"
                      >
                        {decoratedTop}
                      </textPath>
                    </text>

                    {/* GRABADO LÁSER CURVO — ARCO INFERIOR (texto opcional o detalle) */}
                    {displayBottom ? (
                      <text
                        fill="#191714"
                        fontSize={virolaBottomFontSize}
                        fontWeight="700"
                        letterSpacing={activeFont.letterSpacing}
                        style={{ fontFamily: activeFont.fontFamily }}
                      >
                        <textPath
                          href={`#${bottomArcId}`}
                          startOffset="50%"
                          textAnchor="middle"
                        >
                          {displayBottom}
                        </textPath>
                      </text>
                    ) : (
                      activeMotif.symbol && (
                        <text
                          x="180"
                          y="273"
                          fill="#191714"
                          fontSize="13"
                          textAnchor="middle"
                        >
                          {activeMotif.symbol}
                        </text>
                      )
                    )}

                    {/* Pie de lámina */}
                    <text
                      x="180"
                      y="344"
                      fill="#B97A3E"
                      fontSize="9"
                      letterSpacing="2.6"
                      textAnchor="middle"
                    >
                      BOCETO DIGITAL · TALLER BUEN MATE
                    </text>
                  </svg>
                ) : (
                  /* VISTA DE BOMBILLA DE ALPACA */
                  <svg
                    viewBox="0 0 360 360"
                    className="w-full h-auto"
                    role="img"
                    aria-label={`Vista previa de grabado láser en bombilla de alpaca con ${displayTop}`}
                  >
                    <defs>
                      <linearGradient
                        id={alpacaGradId}
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#F0EDE6" />
                        <stop offset="50%" stopColor="#CFCBC2" />
                        <stop offset="100%" stopColor="#B8B3A9" />
                      </linearGradient>
                    </defs>

                    <path
                      d="M 28 334 L 28 164 A 152 152 0 0 1 332 164 L 332 334 Z"
                      fill="none"
                      stroke="#B97A3E"
                      strokeOpacity="0.22"
                      strokeWidth="1"
                    />

                    {/* Etiqueta limpia arriba */}
                    <text
                      x="180"
                      y="92"
                      fill="#B97A3E"
                      fontSize="9"
                      letterSpacing="2.4"
                      fontWeight="600"
                      textAnchor="middle"
                    >
                      LÁSER EN CAÑA DE ALPACA
                    </text>
                    <line
                      x1="180"
                      y1="104"
                      x2="180"
                      y2="154"
                      stroke="#B97A3E"
                      strokeOpacity="0.6"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    <circle cx="180" cy="154" r="2.5" fill="#B97A3E" />

                    {/* Filtro pala izquierdo */}
                    <ellipse
                      cx="66"
                      cy="182"
                      rx="26"
                      ry="18"
                      fill={`url(#${alpacaGradId})`}
                      stroke="#0F0F0F"
                      strokeWidth="1.4"
                    />
                    <g fill="#1B1917">
                      <circle cx="56" cy="176" r="1.7" />
                      <circle cx="65" cy="174" r="1.7" />
                      <circle cx="74" cy="177" r="1.7" />
                      <circle cx="54" cy="184" r="1.7" />
                      <circle cx="63" cy="183" r="1.7" />
                      <circle cx="72" cy="185" r="1.7" />
                      <circle cx="60" cy="191" r="1.7" />
                      <circle cx="69" cy="191" r="1.7" />
                    </g>

                    {/* Caña central de alpaca */}
                    <rect
                      x="88"
                      y="167"
                      width="176"
                      height="30"
                      rx="4"
                      fill={`url(#${alpacaGradId})`}
                      stroke="#0F0F0F"
                      strokeWidth="1.4"
                    />
                    {/* Brillo superior */}
                    <line
                      x1="92"
                      y1="172"
                      x2="258"
                      y2="172"
                      stroke="#FFFFFF"
                      strokeOpacity="0.65"
                      strokeWidth="1.2"
                    />

                    {/* Aro disipador en bronce/caramelo */}
                    <rect
                      x="252"
                      y="163"
                      width="11"
                      height="38"
                      rx="5"
                      fill="#B97A3E"
                      stroke="#0F0F0F"
                      strokeWidth="1.2"
                    />

                    {/* Boquilla pico de loro a la derecha */}
                    <path
                      d="M 263 169 L 288 168 Q 304 166 320 156 L 327 170 Q 308 184 288 193 L 263 195 Z"
                      fill={`url(#${alpacaGradId})`}
                      stroke="#0F0F0F"
                      strokeWidth="1.4"
                    />

                    {/* Texto grabado sobre la caña */}
                    <text
                      x="171"
                      y="186"
                      textAnchor="middle"
                      fill="#191714"
                      fontSize={bombillaFontSize}
                      fontWeight="700"
                      letterSpacing={activeFont.letterSpacing}
                      style={{ fontFamily: activeFont.fontFamily }}
                    >
                      {decoratedTop}
                    </text>

                    <text
                      x="180"
                      y="246"
                      fill="#A8A39A"
                      fontSize="9"
                      letterSpacing="1.6"
                      textAnchor="middle"
                    >
                      DETALLE AMPLIADO · PICO DE LORO
                    </text>

                    <text
                      x="180"
                      y="314"
                      fill="#B97A3E"
                      fontSize="9"
                      letterSpacing="2.6"
                      textAnchor="middle"
                    >
                      BOCETO DIGITAL · TALLER BUEN MATE
                    </text>
                  </svg>
                )}
              </div>

              <p className="mt-4 text-xs text-[#A8A39A] leading-relaxed">
                Vista previa orientativa. También grabamos escudos, logos y
                fechas especiales: nos pasás la idea por WhatsApp y te enviamos
                el boceto antes de pasarlo al láser.
              </p>
            </div>
          </div>

          {/* Derecha: Controles */}
          <div className="lg:col-span-7 rounded-3xl bg-[#161616] border border-[#C8C4BA]/20 p-6 sm:p-8 space-y-6">
            {/* 1. Qué pieza grabar */}
            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B97A3E]">
                1. ¿Qué querés grabar?
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPieceType("mate")}
                  className={`p-3.5 rounded-xl text-left border transition-colors cursor-pointer ${
                    pieceType === "mate"
                      ? "bg-[#F3ECDF] text-[#0F0F0F] border-[#F3ECDF]"
                      : "bg-[#1E1E1E] text-[#E6DFD2] border-[#C8C4BA]/20 hover:border-[#B97A3E]"
                  }`}
                >
                  <p className="text-sm font-bold">Mate (virola superior)</p>
                  <p
                    className={`text-xs mt-0.5 ${
                      pieceType === "mate" ? "text-[#6E1F2B]" : "text-[#A8A39A]"
                    }`}
                  >
                    Grabado curvo en el aro de alpaca
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setPieceType("bombilla")}
                  className={`p-3.5 rounded-xl text-left border transition-colors cursor-pointer ${
                    pieceType === "bombilla"
                      ? "bg-[#F3ECDF] text-[#0F0F0F] border-[#F3ECDF]"
                      : "bg-[#1E1E1E] text-[#E6DFD2] border-[#C8C4BA]/20 hover:border-[#B97A3E]"
                  }`}
                >
                  <p className="text-sm font-bold">Bombilla de alpaca</p>
                  <p
                    className={`text-xs mt-0.5 ${
                      pieceType === "bombilla"
                        ? "text-[#6E1F2B]"
                        : "text-[#A8A39A]"
                    }`}
                  >
                    Grabado fino sobre la caña
                  </p>
                </button>
              </div>
            </div>

            {/* 2. Modelo y color (solo cuando es Mate) */}
            {pieceType === "mate" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B97A3E]">
                    2. Modelo de mate
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {(["imperial", "torpedo"] as const).map((id) => {
                      const active = model === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setModel(id)}
                          className={`p-3 rounded-xl text-left border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#B97A3E] text-[#0F0F0F] border-[#B97A3E]"
                              : "bg-[#1E1E1E] text-[#E6DFD2] border-[#C8C4BA]/20 hover:border-[#B97A3E]"
                          }`}
                        >
                          <p className="text-xs font-bold leading-snug">
                            {MATE_MODELS[id].label}
                          </p>
                          <p
                            className={`text-[11px] mt-0.5 ${
                              active
                                ? "text-[#0F0F0F]/80 font-semibold"
                                : "text-[#A8A39A]"
                            }`}
                          >
                            {formatPrice(MATE_MODELS[id].basePrice)}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B97A3E]">
                    3. Color del cuero
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {(["negro", "bordo", "crudo"] as const).map((id) => {
                      const opt = LEATHER_OPTIONS[id];
                      const active = leather === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setLeather(id)}
                          className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
                            active
                              ? "bg-[#24211E] border-[#B97A3E] text-[#F3ECDF]"
                              : "bg-[#1A1A1A] border-[#C8C4BA]/20 text-[#C8C4BA] hover:border-[#C8C4BA]/50"
                          }`}
                        >
                          <span
                            className={`w-5 h-5 rounded-full border border-[#F3ECDF]/50 ${opt.swatch}`}
                          />
                          <span className="text-[11px] font-medium">
                            {opt.label.replace("Cuero ", "")}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Textos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                className={`space-y-2 ${
                  pieceType === "bombilla" ? "sm:col-span-2" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="engraving-top-text"
                    className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B97A3E]"
                  >
                    {pieceType === "mate"
                      ? "Texto superior"
                      : "Texto en la bombilla"}
                  </label>
                  <span className="text-[11px] text-[#A8A39A]">
                    {topText.length}/16
                  </span>
                </div>
                <input
                  id="engraving-top-text"
                  type="text"
                  maxLength={16}
                  value={topText}
                  onChange={(e) => setTopText(e.target.value)}
                  placeholder="Ej: J. GÓMEZ"
                  className="w-full px-4 py-3 rounded-xl bg-[#0F0F0F] border border-[#C8C4BA]/30 focus:border-[#B97A3E] focus:outline-none text-[#F3ECDF] placeholder:text-[#6E6A63] text-sm font-medium"
                />
              </div>

              {pieceType === "mate" && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="engraving-bottom-text"
                      className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B97A3E]"
                    >
                      Texto inferior (opcional)
                    </label>
                    <span className="text-[11px] text-[#A8A39A]">
                      {bottomText.length}/12
                    </span>
                  </div>
                  <input
                    id="engraving-bottom-text"
                    type="text"
                    maxLength={12}
                    value={bottomText}
                    onChange={(e) => setBottomText(e.target.value)}
                    placeholder="Ej: 18 · 12 · 22"
                    className="w-full px-4 py-3 rounded-xl bg-[#0F0F0F] border border-[#C8C4BA]/30 focus:border-[#B97A3E] focus:outline-none text-[#F3ECDF] placeholder:text-[#6E6A63] text-sm font-medium"
                  />
                </div>
              )}
            </div>

            {/* Tipografía y Detalle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B97A3E]">
                  Tipografía
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["editorial", "sans", "monograma"] as const).map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setFont(id)}
                      className={`py-2.5 px-2 rounded-xl text-[11px] font-semibold border transition-colors cursor-pointer ${
                        font === id
                          ? "bg-[#F3ECDF] text-[#0F0F0F] border-[#F3ECDF]"
                          : "bg-[#1E1E1E] text-[#C8C4BA] border-[#C8C4BA]/20 hover:border-[#B97A3E]"
                      }`}
                    >
                      {FONT_OPTIONS[id].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B97A3E]">
                  Detalle opcional
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {MOTIF_OPTIONS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMotif(item.id)}
                      className={`px-3 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        motif === item.id
                          ? "bg-[#6E1F2B] text-[#F3ECDF] border-[#B97A3E]/60"
                          : "bg-[#1E1E1E] text-[#C8C4BA] border-[#C8C4BA]/20 hover:border-[#B97A3E]"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Precio base + Grabado a cotizar */}
            <div className="pt-6 border-t border-[#C8C4BA]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div className="space-y-1">
                <p className="text-xs text-[#A8A39A]">
                  Pieza base: {pieceLabel}
                </p>
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <p className="font-editorial text-3xl font-semibold text-[#F3ECDF]">
                    {formatPrice(basePrice)}
                  </p>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#6E1F2B] text-[#F3ECDF] text-[11px] font-semibold">
                    + Grabado a cotizar
                  </span>
                </div>
                <p className="text-xs text-[#B97A3E] font-semibold">
                  {formatPrice(transferPrice)} con 10% OFF transferencia · 3 ×{" "}
                  {formatPrice(installmentPrice)} s/i
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleRequestSketchWhatsApp}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#B97A3E] hover:bg-[#A36932] text-[#0F0F0F] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Pedir boceto y cotizar
                </button>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#C8C4BA]/35 hover:border-[#F3ECDF] text-[#F3ECDF] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4 text-[#B97A3E]" />
                      Sumado
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 text-[#B97A3E]" />
                      Sumar al carrito
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#A8A39A]">
              <Sparkles className="w-3.5 h-3.5 text-[#B97A3E] shrink-0" />
              <span>
                En combos seleccionados el grabado láser viene de regalo.
                Consultanos por WhatsApp para escudos o logos.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}