"use client";

import { useState } from "react";
import { ArrowRight, Flame, Sparkles } from "lucide-react";
import BuenMateLogo from "@/components/BuenMateLogo";
import type { ProductCategory } from "@/data/products";

type RitualStepId = "llenar" | "montanita" | "despertar" | "cebar";

interface RitualStep {
  id: RitualStepId;
  number: string;
  shortTitle: string;
  headline: string;
  body: string;
  sideNoteTitle: string;
  sideNote: string;
  tempLabel: string;
  targetCategory: ProductCategory;
  ctaLabel: string;
}

const RITUAL_STEPS: RitualStep[] = [
  {
    id: "llenar",
    number: "01",
    shortTitle: "Tres cuartos",
    headline: "Tres cuartos de yerba. Ni un milímetro más.",
    body: "Si lo llenás hasta el borde se ahoga y se lava en dos rondas. Si le ponés de menos queda aguado antes de arrancar la charla. El punto justo se mide a ojo y se respeta por instinto.",
    sideNoteTitle: "Truco del cebador",
    sideNote:
      "Tapá la boca con la palma, dalo vuelta y sacudilo suave tres veces: el polvillo queda arriba y no te tapa la bombilla.",
    tempLabel: "Yerba seca",
    targetCategory: "Yerbas",
    ctaLabel: "Ver yerbas para este paso",
  },
  {
    id: "montanita",
    number: "02",
    shortTitle: "La montañita",
    headline: "La montañita no es pose: es ingeniería criolla.",
    body: "Inclinar el mate a 45° deja una ladera seca de reserva. Así la yerba va entregando el sabor de a poco y te aguanta toda la tarde sin perder cuerpo en el tercer mate.",
    sideNoteTitle: "Regla de oro",
    sideNote:
      "La pared seca no se toca ni se inunda. Es tu seguro de vida para que el termo entero rinda parejo.",
    tempLabel: "Inclinación 45°",
    targetCategory: "Torpedos",
    ctaLabel: "Ver torpedos ideales para montañita",
  },
  {
    id: "despertar",
    number: "03",
    shortTitle: "El despertar",
    headline: "Primero se despierta la hoja, después se ceba.",
    body: "Un chorrito de agua tibia en el huequito hincha la yerba sin quemarla. Esperá medio minuto y recién ahí apoyá la bombilla firme contra la pared. Desde ese instante, no se mueve más.",
    sideNoteTitle: "Paciencia real",
    sideNote:
      "Esos treinta segundos son la diferencia exacta entre un mate amargo con perfume y uno ardido desde el arranque.",
    tempLabel: "45 °C · Tibia",
    targetCategory: "Bombillas",
    ctaLabel: "Ver bombillas de alpaca",
  },
  {
    id: "cebar",
    number: "04",
    shortTitle: "78 °C y a rodar",
    headline: "78 °C exactos. Y el primero es siempre tuyo.",
    body: "El agua hervida quema la hoja y apura la conversación. Cebá despacio, siempre pegado a la bombilla, sin mojar la cumbre. El primer mate lo tomás vos: es derecho adquirido de quien ceba.",
    sideNoteTitle: "Código de ronda",
    sideNote:
      "Se pasa en sentido horario y sin apuro. Decir «gracias» solo vale cuando ya no querés volver a entrar.",
    tempLabel: "78 °C · Punto justo",
    targetCategory: "Termos",
    ctaLabel: "Ver termos para mantener los 78 °C",
  },
];

export function HeroMateArtwork() {
  return (
    <div className="relative mx-auto w-full max-w-[440px] select-none">
      {/* Sello real de la marca en vector nítido */}
      <div className="hidden sm:flex absolute -top-5 -right-5 z-20 w-28 h-28 items-center justify-center rounded-full bg-[#0F0F0F] p-1.5 border border-[#B97A3E]/60 shadow-2xl">
        <BuenMateLogo className="w-full h-full" showCircleBg={false} />
      </div>

      {/* Marco editorial negro con ilustración en línea clara */}
      <div className="relative rounded-t-[220px] rounded-b-3xl bg-[#151515] p-4 sm:p-5 shadow-2xl border border-[#C8C4BA]/20">
        <div className="rounded-t-[204px] rounded-b-2xl border border-[#B97A3E]/35 bg-gradient-to-b from-[#171717] via-[#111111] to-[#0B0B0B] px-4 pt-6 pb-5 overflow-hidden">
          <svg
            viewBox="0 0 420 440"
            className="w-full h-auto"
            role="img"
            aria-label="Ilustración artesanal de un Mate Imperial en línea clara sobre fondo negro"
          >
            <path
              d="M 38 416 L 38 190 A 172 172 0 0 1 382 190 L 382 416 Z"
              fill="none"
              stroke="#C8C4BA"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            <circle
              cx="210"
              cy="258"
              r="114"
              fill="#B97A3E"
              fillOpacity="0.08"
            />

            <g
              stroke="#C8C4BA"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              fill="none"
              strokeLinecap="round"
            >
              <path d="M 145 330 Q 95 270 84 182" />
              <path d="M 105 268 C 72 260, 66 236, 94 234 C 102 245, 106 256, 105 268 Z" />
              <path d="M 92 224 C 60 212, 58 188, 86 190 C 92 202, 94 213, 92 224 Z" />
              <path d="M 118 298 C 86 298, 76 278, 102 272 C 110 280, 116 288, 118 298 Z" />
              <path d="M 84 182 C 74 162, 88 144, 100 162 C 98 172, 90 178, 84 182 Z" />

              <path d="M 275 332 Q 328 278 336 198" />
              <path d="M 316 276 C 348 268, 354 244, 326 242 C 318 254, 315 264, 316 276 Z" />
              <path d="M 328 232 C 358 220, 358 196, 330 200 C 326 212, 325 222, 328 232 Z" />
              <path d="M 300 306 C 330 308, 340 288, 314 282 C 306 290, 302 298, 300 306 Z" />
            </g>

            <g fill="none" stroke="#F3ECDF" strokeLinecap="round">
              <path
                className="animate-steam-1"
                d="M 184 164 C 174 142, 196 124, 184 98"
                strokeWidth="1.6"
                strokeOpacity="0.6"
              />
              <path
                className="animate-steam-2"
                d="M 208 158 C 220 134, 196 114, 210 84"
                strokeWidth="1.8"
                strokeOpacity="0.8"
              />
              <path
                className="animate-steam-3"
                d="M 232 166 C 242 146, 224 128, 236 106"
                strokeWidth="1.4"
                strokeOpacity="0.5"
              />
            </g>

            <g strokeLinecap="round" strokeLinejoin="round">
              <path
                d="M 225 188 L 288 106 Q 297 94 314 91"
                fill="none"
                stroke="#EAE6DD"
                strokeWidth="7.5"
              />
              <path
                d="M 225 188 L 288 106 Q 297 94 314 91"
                fill="none"
                stroke="#0F0F0F"
                strokeWidth="1.2"
                strokeOpacity="0.35"
              />
              <ellipse
                cx="266"
                cy="135"
                rx="7"
                ry="3.5"
                transform="rotate(-52 266 135)"
                fill="#B97A3E"
                stroke="#0F0F0F"
                strokeWidth="1"
              />
            </g>

            <g
              fill="#1D1917"
              stroke="#F3ECDF"
              strokeOpacity="0.65"
              strokeWidth="1.3"
            >
              <path d="M 164 342 L 156 364 Q 166 369 175 362 L 180 347 Z" />
              <path d="M 256 342 L 264 364 Q 254 369 245 362 L 240 347 Z" />
              <path d="M 192 350 L 189 370 Q 198 374 206 368 L 207 352 Z" />
              <path d="M 228 350 L 231 370 Q 222 374 214 368 L 213 352 Z" />
            </g>

            <path
              d="M 155 212 C 130 250, 128 318, 166 350 C 188 364, 232 364, 254 350 C 292 318, 290 250, 265 212 Z"
              fill="#1E1815"
              stroke="#F3ECDF"
              strokeOpacity="0.82"
              strokeWidth="1.7"
            />
            <path
              d="M 160 220 C 142 256, 142 312, 174 346 C 184 352, 196 356, 208 357 C 184 328, 176 270, 188 220 Z"
              fill="#6E1F2B"
              fillOpacity="0.32"
            />
            <path
              d="M 177 224 C 162 262, 162 314, 184 352"
              fill="none"
              stroke="#B97A3E"
              strokeOpacity="0.8"
              strokeWidth="1.3"
              strokeDasharray="3 4"
            />
            <path
              d="M 243 224 C 258 262, 258 314, 236 352"
              fill="none"
              stroke="#B97A3E"
              strokeOpacity="0.55"
              strokeWidth="1.3"
              strokeDasharray="3 4"
            />

            <path
              d="M 146 190 C 146 204, 274 204, 274 190 L 267 215 C 267 228, 153 228, 153 215 Z"
              fill="#D9D5CC"
              stroke="#0F0F0F"
              strokeWidth="1.3"
            />
            <path
              d="M 155 207 L 165 214 L 175 207 L 185 214 L 195 207 L 205 214 L 215 207 L 225 214 L 235 207 L 245 214 L 255 207 L 265 214"
              fill="none"
              stroke="#5A5650"
              strokeWidth="1.1"
            />

            <ellipse
              cx="210"
              cy="190"
              rx="64"
              ry="15"
              fill="#192118"
              stroke="#EAE6DD"
              strokeWidth="2"
            />
            <path
              d="M 154 190 Q 176 168 212 184 Q 204 199 162 197 Z"
              fill="#5B7348"
            />
            <circle cx="176" cy="184" r="1.4" fill="#D5DEC9" />
            <circle cx="188" cy="180" r="1.2" fill="#D5DEC9" />
            <circle cx="198" cy="187" r="1.3" fill="#D5DEC9" />

            <g stroke="#B97A3E" strokeWidth="1" strokeOpacity="0.85">
              <line x1="142" y1="205" x2="70" y2="205" />
              <circle cx="142" cy="205" r="2.5" fill="#B97A3E" />
              <line x1="286" y1="294" x2="354" y2="294" />
              <circle cx="286" cy="294" r="2.5" fill="#B97A3E" />
            </g>
            <text
              x="68"
              y="198"
              fill="#B97A3E"
              fontSize="9.5"
              letterSpacing="1.8"
              fontWeight="600"
              textAnchor="start"
            >
              ALPACA
            </text>
            <text
              x="354"
              y="287"
              fill="#B97A3E"
              fontSize="9.5"
              letterSpacing="1.8"
              fontWeight="600"
              textAnchor="end"
            >
              CUERO
            </text>

            <text
              x="210"
              y="402"
              fill="#B97A3E"
              fontSize="10"
              letterSpacing="3"
              textAnchor="middle"
            >
              IMPERIAL URUGUAYO · LÁMINA Nº 01
            </text>
          </svg>
        </div>

        <div className="mt-4 flex items-center justify-between px-2 text-xs text-[#C8C4BA]">
          <span>Cuero negro, bordó o crudo · Grabado láser</span>
          <span className="font-editorial text-sm text-[#F3ECDF]">
            3 cuotas s/i
          </span>
        </div>
      </div>
    </div>
  );
}

function RitualStepIllustration({ stepId }: { stepId: RitualStepId }) {
  return (
    <div className="relative rounded-3xl bg-[#FAF6EE] border border-[#DDD3C2] p-6 sm:p-8 flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 paper-grain opacity-60 pointer-events-none" />

      <svg
        viewBox="0 0 360 300"
        className="relative w-full max-w-[330px] h-auto"
        role="img"
        aria-label={`Ilustración del paso ${stepId}`}
      >
        <circle
          cx="180"
          cy="158"
          r="112"
          fill="#EDE4D4"
          stroke="#0F0F0F"
          strokeOpacity="0.16"
          strokeDasharray="4 4"
        />

        {stepId === "llenar" && (
          <g>
            <g fill="#5B7348" opacity="0.9">
              <circle cx="172" cy="54" r="3" />
              <circle cx="186" cy="44" r="2.5" />
              <circle cx="195" cy="62" r="3" />
              <circle cx="178" cy="74" r="2.5" />
              <circle cx="168" cy="88" r="2.2" />
              <circle cx="189" cy="86" r="2.8" />
              <ellipse
                cx="180"
                cy="64"
                rx="4.5"
                ry="2"
                transform="rotate(24 180 64)"
              />
            </g>

            <path
              d="M 132 118 C 110 156, 112 220, 146 244 C 164 256, 196 256, 214 244 C 248 220, 250 156, 228 118 Z"
              fill="#FAF6EE"
              stroke="#0F0F0F"
              strokeWidth="2.4"
            />
            <path
              d="M 124 156 L 236 156 C 244 192, 234 226, 212 242 C 194 253, 166 253, 148 242 C 126 226, 116 192, 124 156 Z"
              fill="#5B7348"
              fillOpacity="0.72"
            />
            <line
              x1="120"
              y1="156"
              x2="240"
              y2="156"
              stroke="#0F0F0F"
              strokeWidth="1.6"
              strokeDasharray="4 4"
            />
            <ellipse
              cx="180"
              cy="118"
              rx="48"
              ry="11"
              fill="#E7E2D8"
              stroke="#0F0F0F"
              strokeWidth="2.2"
            />

            <path
              d="M 258 156 L 268 156 L 268 246 L 258 246"
              fill="none"
              stroke="#B97A3E"
              strokeWidth="1.8"
            />
            <text
              x="278"
              y="206"
              fill="#B97A3E"
              fontSize="16"
              fontWeight="700"
              fontFamily="Georgia, serif"
            >
              3/4
            </text>
          </g>
        )}

        {stepId === "montanita" && (
          <g>
            <path
              d="M 248 86 A 70 70 0 0 1 280 144"
              fill="none"
              stroke="#B97A3E"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <path
              d="M 274 139 L 281 146 L 285 137"
              fill="none"
              stroke="#B97A3E"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <text
              x="278"
              y="98"
              fill="#B97A3E"
              fontSize="14"
              fontWeight="700"
              fontFamily="Georgia, serif"
            >
              45°
            </text>

            <g transform="rotate(-30 180 185)">
              <path
                d="M 132 118 C 110 156, 112 220, 146 244 C 164 256, 196 256, 214 244 C 248 220, 250 156, 228 118 Z"
                fill="#FAF6EE"
                stroke="#0F0F0F"
                strokeWidth="2.4"
              />
              <path
                d="M 129 124 L 194 247 C 174 255, 156 251, 146 244 C 112 220, 110 156, 129 124 Z"
                fill="#5B7348"
                fillOpacity="0.78"
              />
              <ellipse
                cx="180"
                cy="118"
                rx="48"
                ry="11"
                fill="#E7E2D8"
                stroke="#0F0F0F"
                strokeWidth="2.2"
              />
            </g>

            <text
              x="246"
              y="222"
              fill="#0F0F0F"
              fontSize="11"
              letterSpacing="1.2"
              fontWeight="600"
            >
              HUEQUITO
            </text>
          </g>
        )}

        {stepId === "despertar" && (
          <g>
            <path
              d="M 272 52 Q 230 62 214 148"
              fill="none"
              stroke="#6E1F2B"
              strokeWidth="2.4"
              strokeDasharray="6 4"
              strokeLinecap="round"
            />
            <text
              x="278"
              y="56"
              fill="#6E1F2B"
              fontSize="12"
              fontWeight="700"
            >
              45 °C
            </text>

            <g transform="rotate(-10 180 185)">
              <path
                d="M 132 118 C 110 156, 112 220, 146 244 C 164 256, 196 256, 214 244 C 248 220, 250 156, 228 118 Z"
                fill="#FAF6EE"
                stroke="#0F0F0F"
                strokeWidth="2.4"
              />
              <path
                d="M 130 130 Q 170 144 185 248 C 168 254, 155 250, 146 244 C 112 220, 110 156, 130 130 Z"
                fill="#5B7348"
                fillOpacity="0.75"
              />
              <path
                d="M 183 206 Q 212 204 234 214 C 228 228, 221 238, 212 244 C 202 250, 192 252, 184 250 Z"
                fill="#B97A3E"
                fillOpacity="0.32"
              />
              <line
                x1="202"
                y1="230"
                x2="246"
                y2="68"
                stroke="#0F0F0F"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <ellipse
                cx="199"
                cy="232"
                rx="9"
                ry="6"
                transform="rotate(-15 199 232)"
                fill="#0F0F0F"
              />
              <ellipse
                cx="180"
                cy="118"
                rx="48"
                ry="11"
                fill="none"
                stroke="#0F0F0F"
                strokeWidth="2.2"
              />
            </g>
          </g>
        )}

        {stepId === "cebar" && (
          <g>
            <path
              d="M 326 44 L 274 70 L 268 58 L 320 32 Z"
              fill="#0F0F0F"
            />
            <path
              d="M 271 65 Q 230 82 212 138"
              fill="none"
              stroke="#B97A3E"
              strokeWidth="2.6"
              strokeLinecap="round"
            />

            <path
              className="animate-steam-1"
              d="M 162 96 C 154 80, 170 68, 162 50"
              fill="none"
              stroke="#B97A3E"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              className="animate-steam-2"
              d="M 184 90 C 194 72, 176 58, 186 40"
              fill="none"
              stroke="#6E1F2B"
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            <path
              d="M 132 126 C 110 162, 112 224, 146 248 C 164 260, 196 260, 214 248 C 248 224, 250 162, 228 126 Z"
              fill="#6E1F2B"
              stroke="#0F0F0F"
              strokeWidth="2"
            />
            <path
              d="M 127 116 C 127 128, 233 128, 233 116 L 228 134 C 228 144, 132 144, 132 134 Z"
              fill="#D9D5CC"
              stroke="#0F0F0F"
              strokeWidth="1.8"
            />
            <ellipse
              cx="180"
              cy="116"
              rx="53"
              ry="12"
              fill="#1E241C"
              stroke="#0F0F0F"
              strokeWidth="1.8"
            />
            <path
              d="M 134 116 Q 154 96 184 111 Q 178 124 140 122 Z"
              fill="#5B7348"
            />
            <path
              d="M 198 116 L 236 62 Q 243 53 255 52"
              fill="none"
              stroke="#0F0F0F"
              strokeWidth="5"
              strokeLinecap="round"
            />

            <g transform="translate(86, 228)">
              <circle
                cx="0"
                cy="0"
                r="26"
                fill="#0F0F0F"
                stroke="#B97A3E"
                strokeWidth="1.6"
              />
              <text
                x="0"
                y="5"
                textAnchor="middle"
                fill="#F3ECDF"
                fontSize="13.5"
                fontWeight="700"
                fontFamily="Georgia, serif"
              >
                78 °C
              </text>
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}

interface RitualExperienceProps {
  onSelectCatalogCategory?: (category: ProductCategory) => void;
}

export default function RitualExperience({
  onSelectCatalogCategory,
}: RitualExperienceProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = RITUAL_STEPS[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % RITUAL_STEPS.length);
  };

  const handleGoToRecommended = () => {
    onSelectCatalogCategory?.(currentStep.targetCategory);
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="ritual"
      className="bg-[#F3ECDF] py-20 sm:py-28 px-5 sm:px-8 border-t border-[#DFD5C3]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B97A3E]">
            <Sparkles className="w-3.5 h-3.5" />
            El ritual en cuatro tiempos
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold leading-[1.08] text-[#0F0F0F]">
            Cebar bien no es un secreto.{" "}
            <span className="text-[#6E1F2B]">Es respetar el ritmo.</span>
          </h2>
          <p className="text-base text-[#4A4640] leading-relaxed">
            Tocá cada momento de la cebada para recorrer el paso a paso que
            recomendamos con cada mate que sale de nuestros locales.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {RITUAL_STEPS.map((step, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#0F0F0F] text-[#F3ECDF] border-[#0F0F0F] shadow-md"
                    : "bg-[#FAF6EE] text-[#2A2825] border-[#DDD3C2] hover:border-[#B97A3E]"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`font-editorial text-lg font-semibold ${
                      isActive ? "text-[#B97A3E]" : "text-[#6E1F2B]"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span
                    className={`text-[11px] uppercase tracking-wider ${
                      isActive ? "text-[#C8C4BA]" : "text-[#6E6960]"
                    }`}
                  >
                    {step.tempLabel}
                  </span>
                </div>
                <p className="font-semibold text-sm sm:text-base">
                  {step.shortTitle}
                </p>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <RitualStepIllustration stepId={currentStep.id} />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DEC9] text-[#0F0F0F] text-xs font-semibold tracking-wide">
              <Flame className="w-3.5 h-3.5 text-[#B97A3E]" />
              Paso {currentStep.number} de 04 · {currentStep.tempLabel}
            </div>

            <h3 className="font-editorial text-2xl sm:text-4xl font-semibold leading-tight text-[#0F0F0F]">
              {currentStep.headline}
            </h3>

            <p className="text-base sm:text-lg text-[#45413B] leading-relaxed">
              {currentStep.body}
            </p>

            <blockquote className="p-5 rounded-2xl bg-[#EAE0CE] border-l-4 border-[#6E1F2B] space-y-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#6E1F2B]">
                {currentStep.sideNoteTitle}
              </p>
              <p className="text-sm sm:text-base text-[#1E1C1A] leading-relaxed">
                {currentStep.sideNote}
              </p>
            </blockquote>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F0F0F] hover:bg-[#242424] text-[#F3ECDF] text-sm font-semibold transition-colors cursor-pointer"
              >
                {activeIndex === RITUAL_STEPS.length - 1
                  ? "Volver al paso 01"
                  : `Seguir al paso ${RITUAL_STEPS[activeIndex + 1].number}`}
                <ArrowRight className="w-4 h-4 text-[#B97A3E]" />
              </button>

              <button
                type="button"
                onClick={handleGoToRecommended}
                className="text-sm font-semibold text-[#6E1F2B] hover:text-[#4E141D] underline underline-offset-4 transition-colors cursor-pointer"
              >
                {currentStep.ctaLabel} →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}