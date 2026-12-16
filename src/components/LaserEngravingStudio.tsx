"use client";

import { useState } from "react";
import {
  Check,
  MessageCircle,
  PenTool,
  Plus,
  Sparkles,
} from "lucide-react";
import { useCart } from "@/components/CartContext";
import {
  formatPrice,
  getInstallmentPrice,
  getTransferPrice,
  type ProductMaterialTone,
} from "@/data/products";

type MateModelId = "imperial" | "torpedo";
type LeatherOptionId = "negro" | "bordo" | "crudo";
type EngravingZone = "virola" | "cuero";
type EngravingFont = "editorial" | "sans" | "monograma";
type EngravingMotif = "ninguno" | "estrella" | "sol" | "rombo";

const WHATSAPP_NUMBER = "5493510000000";
const ENGRAVING_PRICE = 6500;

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
    label: "Torpedo Cuero",
    basePrice: 54000,
    laminaNumber: "03",
  },
};

const LEATHER_OPTIONS: Record<
  LeatherOptionId,
  {
    label: string;
    fill: string;
    shade: string;
    swatch: string;
    engraveColor: string;
    tone: ProductMaterialTone;
  }
> = {
  negro: {
    label: "Cuero negro",
    fill: "#1B1B1B",
    shade: "#0D0D0D",
    swatch: "bg-[#1B1B1B]",
    engraveColor: "#DFC39A",
    tone: "negro",
  },
  bordo: {
    label: "Bordó",
    fill: "#6E1F2B",
    shade: "#45111A",
    swatch: "bg-[#6E1F2B]",
    engraveColor: "#F0D7B4",
    tone: "bordo",
  },
  crudo: {
    label: "Cuero crudo",
    fill: "#B97A3E",
    shade: "#885426",
    swatch: "bg-[#B97A3E]",
    engraveColor: "#2C1608",
    tone: "caramelo",
  },
};

const FONT_OPTIONS: Record<
  EngravingFont,
  { label: string; fontFamily: string; letterSpacing: string; uppercase?: boolean }
> = {
  editorial: {
    label: "Clásica Serif",
    fontFamily: "var(--font-playfair), Georgia, serif",
    letterSpacing: "1.4",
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
    letterSpacing: "4.5",
    uppercase: true,
  },
};

const MOTIF_OPTIONS: { id: EngravingMotif; label: string }[] = [
  { id: "ninguno", label: "Solo texto" },
  { id: "estrella", label: "Estrella" },
  { id: "sol", label: "Sol criollo" },
  { id: "rombo", label: "Rombo" },
];

export default function LaserEngravingStudio() {
  const { addItem, openCart } = useCart();

  const [model, setModel] = useState<MateModelId>("imperial");
  const [leather, setLeather] = useState<LeatherOptionId>("bordo");
  const [zone, setZone] = useState<EngravingZone>("virola");
  const [font, setFont] = useState<EngravingFont>("editorial");
  const [motif, setMotif] = useState<EngravingMotif>("estrella");
  const [text, setText] = useState("BUEN MATE");
  const [added, setAdded] = useState(false);

  const activeModel = MATE_MODELS[model];
  const activeLeather = LEATHER_OPTIONS[leather];
  const activeFont = FONT_OPTIONS[font];

  const rawText = text.trim() || "TU NOMBRE";
  const displayText = activeFont.uppercase ? rawText.toUpperCase() : rawText;

  const totalPrice = activeModel.basePrice + ENGRAVING_PRICE;
  const transferPrice = getTransferPrice(totalPrice);
  const installmentPrice = getInstallmentPrice(totalPrice);

  const virolaFontSize =
    displayText.length > 13 ? 10 : displayText.length > 9 ? 11.5 : 13;
  const leatherFontSize =
    displayText.length > 13 ? 13 : displayText.length > 9 ? 15 : 18;

  const zoneLabel = zone === "virola" ? "Virola de alpaca" : "Cuerpo de cuero";
  const motifLabel =
    MOTIF_OPTIONS.find((m) => m.id === motif)?.label ?? "Solo texto";

  const handleAddToCart = () => {
    addItem({
      id: `grabado-${model}`,
      name: `${activeModel.label} con grabado láser`,
      price: totalPrice,
      tone: activeLeather.tone,
      laminaNumber: activeModel.laminaNumber,
      variant: activeLeather.label,
      note: `Grabado en ${zoneLabel}: «${displayText}» (${activeFont.label}${
        motif !== "ninguno" ? ` + ${motifLabel}` : ""
      })`,
    });

    setAdded(true);
    openCart();
    window.setTimeout(() => setAdded(false), 1400);
  };

  const handleRequestSketchWhatsApp = () => {
    const lines = [
      "Hola Buen Mate! Quiero pedir un boceto previo de grabado láser:",
      "",
      `• Mate: ${activeModel.label} (${activeLeather.label})`,
      `• Ubicación: ${zoneLabel}`,
      `• Texto a grabar: «${displayText}»`,
      `• Estilo: ${activeFont.label} · Detalle: ${motifLabel}`,
      `• Precio estimado: ${formatPrice(totalPrice)} (${formatPrice(
        transferPrice
      )} con 10% OFF transferencia)`,
    ];

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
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
            Grabado láser con boceto previo
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold leading-[1.08] text-[#F3ECDF]">
            Hacelo tuyo antes de{" "}
            <span className="text-[#B97A3E]">curar la primera cebada.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#C8C4BA] leading-relaxed">
            Probá cómo queda tu nombre, iniciales o fecha en vivo sobre la
            virola de alpaca o el cuero. Antes de grabar en el taller, siempre
            te mandamos el boceto final por WhatsApp para que lo apruebes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Columna izquierda: Vista previa interactiva */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#161616] border border-[#C8C4BA]/20 p-5 sm:p-6 shadow-2xl">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#C8C4BA] mb-4">
                <span>Vista previa en vivo</span>
                <span className="text-[#B97A3E] font-semibold">
                  {zoneLabel}
                </span>
              </div>

              {/* Lámina interactiva SVG */}
              <div className="rounded-2xl bg-gradient-to-b from-[#1C1B1A] via-[#121212] to-[#0B0B0B] border border-[#B97A3E]/30 p-4 overflow-hidden">
                <svg
                  viewBox="0 0 360 340"
                  className="w-full h-auto"
                  role="img"
                  aria-label={`Vista previa de ${activeModel.label} en ${activeLeather.label} grabado con ${displayText}`}
                >
                  {/* Marco en arco */}
                  <path
                    d="M 28 322 L 28 156 A 152 152 0 0 1 332 156 L 332 322 Z"
                    fill="none"
                    stroke="#B97A3E"
                    strokeOpacity="0.28"
                    strokeWidth="1"
                  />
                  <circle
                    cx="180"
                    cy="192"
                    r="96"
                    fill="#B97A3E"
                    fillOpacity="0.08"
                  />

                  {/* Bombilla de alpaca */}
                  <path
                    d="M 196 108 L 246 46 Q 254 36 270 34"
                    fill="none"
                    stroke="#E5E1D8"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                  <ellipse
                    cx="228"
                    cy="69"
                    rx="6"
                    ry="3"
                    transform="rotate(-50 228 69)"
                    fill="#B97A3E"
                  />

                  {/* Patas (solo Imperial) */}
                  {model === "imperial" && (
                    <g
                      fill={activeLeather.shade}
                      stroke="#F3ECDF"
                      strokeOpacity="0.5"
                      strokeWidth="1.2"
                    >
                      <path d="M 136 254 L 128 274 Q 138 279 146 272 L 150 259 Z" />
                      <path d="M 224 254 L 232 274 Q 222 279 214 272 L 210 259 Z" />
                      <path d="M 162 260 L 160 278 Q 168 282 175 276 L 176 262 Z" />
                      <path d="M 198 260 L 200 278 Q 192 282 185 276 L 184 262 Z" />
                    </g>
                  )}

                  {/* Cuerpo del mate */}
                  {model === "imperial" ? (
                    <path
                      d="M 122 132 C 98 168, 98 232, 136 260 C 158 274, 202 274, 224 260 C 262 232, 262 168, 238 132 Z"
                      fill={activeLeather.fill}
                      stroke="#F3ECDF"
                      strokeOpacity="0.72"
                      strokeWidth="1.6"
                    />
                  ) : (
                    <path
                      d="M 114 128 C 100 176, 114 242, 154 260 C 170 267, 190 267, 206 260 C 246 242, 260 176, 246 128 Z"
                      fill={activeLeather.fill}
                      stroke="#F3ECDF"
                      strokeOpacity="0.72"
                      strokeWidth="1.6"
                    />
                  )}

                  {/* Sombra lateral suave */}
                  <path
                    d="M 206 134 C 228 170, 228 228, 202 264 C 212 262, 219 260, 224 257 C 254 232, 256 172, 236 134 Z"
                    fill={activeLeather.shade}
                    fillOpacity="0.48"
                  />

                  {/* Costura sutil */}
                  <path
                    d="M 142 144 C 128 180, 128 226, 148 258"
                    fill="none"
                    stroke="#F3ECDF"
                    strokeOpacity="0.32"
                    strokeWidth="1.2"
                    strokeDasharray="3 4"
                  />

                  {/* Virola de alpaca (más ancha para lucir el grabado) */}
                  <path
                    d="M 112 104 C 112 118, 248 118, 248 104 L 241 136 C 241 149, 119 149, 119 136 Z"
                    fill="#DDD9D0"
                    stroke="#0F0F0F"
                    strokeWidth="1.4"
                  />
                  {/* Línea fina superior/inferior en virola */}
                  <path
                    d="M 116 112 C 138 122, 222 122, 244 112"
                    fill="none"
                    stroke="#969087"
                    strokeWidth="0.9"
                  />

                  {/* Boca del mate */}
                  <ellipse
                    cx="180"
                    cy="104"
                    rx="68"
                    ry="15"
                    fill="#192118"
                    stroke="#EAE6DD"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M 122 104 Q 145 83 182 98 Q 174 112 130 110 Z"
                    fill="#5B7348"
                  />

                  {/* GRABADO EN VIROLA */}
                  {zone === "virola" && (
                    <g>
                      <text
                        x="180"
                        y="132"
                        textAnchor="middle"
                        fill="#1D1A17"
                        fontSize={virolaFontSize}
                        fontWeight="700"
                        letterSpacing={activeFont.letterSpacing}
                        style={{ fontFamily: activeFont.fontFamily }}
                      >
                        {motif === "estrella" && "✦ "}
                        {motif === "sol" && "☀ "}
                        {motif === "rombo" && "◆ "}
                        {displayText}
                        {motif === "estrella" && " ✦"}
                        {motif === "sol" && " ☀"}
                        {motif === "rombo" && " ◆"}
                      </text>
                      {/* Guía sutil apuntando a la virola */}
                      <line
                        x1="248"
                        y1="126"
                        x2="314"
                        y2="126"
                        stroke="#B97A3E"
                        strokeWidth="1"
                      />
                      <circle cx="248" cy="126" r="2.4" fill="#B97A3E" />
                      <text
                        x="314"
                        y="119"
                        fill="#B97A3E"
                        fontSize="8.5"
                        letterSpacing="1.6"
                        fontWeight="600"
                        textAnchor="end"
                      >
                        LÁSER EN ALPACA
                      </text>
                    </g>
                  )}

                  {/* GRABADO EN CUERO */}
                  {zone === "cuero" && (
                    <g>
                      {/* Marco sutil de grabado pirograbado */}
                      <rect
                        x="128"
                        y="174"
                        width="104"
                        height="52"
                        rx="10"
                        fill="none"
                        stroke={activeLeather.engraveColor}
                        strokeOpacity="0.4"
                        strokeWidth="1"
                        strokeDasharray="3 3"
                      />

                      {motif !== "ninguno" && (
                        <text
                          x="180"
                          y="193"
                          textAnchor="middle"
                          fill={activeLeather.engraveColor}
                          fontSize="12"
                        >
                          {motif === "estrella" && "✦"}
                          {motif === "sol" && "☀"}
                          {motif === "rombo" && "◆"}
                        </text>
                      )}

                      <text
                        x="180"
                        y={motif !== "ninguno" ? "214" : "205"}
                        textAnchor="middle"
                        fill={activeLeather.engraveColor}
                        fontSize={leatherFontSize}
                        fontWeight="700"
                        letterSpacing={activeFont.letterSpacing}
                        style={{ fontFamily: activeFont.fontFamily }}
                      >
                        {displayText}
                      </text>

                      {/* Guía sutil apuntando al cuero */}
                      <line
                        x1="238"
                        y1="202"
                        x2="314"
                        y2="202"
                        stroke="#B97A3E"
                        strokeWidth="1"
                      />
                      <circle cx="238" cy="202" r="2.4" fill="#B97A3E" />
                      <text
                        x="314"
                        y="195"
                        fill="#B97A3E"
                        fontSize="8.5"
                        letterSpacing="1.6"
                        fontWeight="600"
                        textAnchor="end"
                      >
                        LÁSER EN CUERO
                      </text>
                    </g>
                  )}

                  {/* Pie de lámina */}
                  <text
                    x="180"
                    y="310"
                    fill="#B97A3E"
                    fontSize="9"
                    letterSpacing="2.6"
                    textAnchor="middle"
                  >
                    BOCETO DIGITAL · TALLER BUEN MATE
                  </text>
                </svg>
              </div>

              <p className="mt-4 text-xs text-[#A8A39A] leading-relaxed">
                Simulación ilustrativa. También grabamos escudos, logos de
                empresas y fechas especiales enviándonos la imagen por WhatsApp.
              </p>
            </div>
          </div>

          {/* Columna derecha: Controles */}
          <div className="lg:col-span-7 rounded-3xl bg-[#161616] border border-[#C8C4BA]/20 p-6 sm:p-8 space-y-6">
            {/* 1. Modelo y Cuero */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B97A3E]">
                  1. Elegí el mate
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
                            ? "bg-[#F3ECDF] text-[#0F0F0F] border-[#F3ECDF]"
                            : "bg-[#1E1E1E] text-[#E6DFD2] border-[#C8C4BA]/20 hover:border-[#B97A3E]"
                        }`}
                      >
                        <p className="text-xs font-bold leading-snug">
                          {MATE_MODELS[id].label}
                        </p>
                        <p
                          className={`text-[11px] mt-0.5 ${
                            active ? "text-[#6E1F2B] font-semibold" : "text-[#A8A39A]"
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
                  2. Color del cuero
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

            {/* 3. Texto a grabar */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="engraving-text"
                  className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B97A3E]"
                >
                  3. Tu texto o iniciales
                </label>
                <span className="text-[11px] text-[#A8A39A]">
                  {text.length}/16 caracteres
                </span>
              </div>
              <input
                id="engraving-text"
                type="text"
                maxLength={16}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Ej: J. GÓMEZ · 18/12"
                className="w-full px-4 py-3.5 rounded-xl bg-[#0F0F0F] border border-[#C8C4BA]/30 focus:border-[#B97A3E] focus:outline-none text-[#F3ECDF] placeholder:text-[#6E6A63] text-base font-medium"
              />
            </div>

            {/* 4. Ubicación, Tipografía y Detalle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B97A3E]">
                  4. Dónde grabarlo
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      ["virola", "En la virola"],
                      ["cuero", "En el cuero"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setZone(id)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        zone === id
                          ? "bg-[#B97A3E] text-[#0F0F0F] border-[#B97A3E]"
                          : "bg-[#1E1E1E] text-[#C8C4BA] border-[#C8C4BA]/20 hover:border-[#B97A3E]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B97A3E]">
                  5. Tipografía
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
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B97A3E]">
                6. Detalle opcional
              </p>
              <div className="flex flex-wrap gap-2">
                {MOTIF_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMotif(item.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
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

            {/* Precio y botones */}
            <div className="pt-6 border-t border-[#C8C4BA]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div className="space-y-1">
                <p className="text-xs text-[#A8A39A]">
                  Mate {formatPrice(activeModel.basePrice)} + Grabado láser{" "}
                  {formatPrice(ENGRAVING_PRICE)}
                </p>
                <p className="font-editorial text-3xl font-semibold text-[#F3ECDF]">
                  {formatPrice(totalPrice)}
                </p>
                <p className="text-xs text-[#B97A3E] font-semibold">
                  {formatPrice(transferPrice)} con 10% OFF transferencia · 3 ×{" "}
                  {formatPrice(installmentPrice)} s/i
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#B97A3E] hover:bg-[#A36932] text-[#0F0F0F] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" />
                      Sumado
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      Sumar al carrito
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleRequestSketchWhatsApp}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#C8C4BA]/35 hover:border-[#F3ECDF] text-[#F3ECDF] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#B97A3E]" />
                  Pedir boceto
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#A8A39A]">
              <Sparkles className="w-3.5 h-3.5 text-[#B97A3E] shrink-0" />
              <span>
                Tiempo estimado de grabado: 24 a 48 hs hábiles en Alta Gracia y
                Nueva Córdoba.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}