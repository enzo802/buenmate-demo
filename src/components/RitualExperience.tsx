"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { getCategorySlug, type ProductCategory } from "@/data/products";

type RitualStepId = "curar" | "llenar" | "montanita" | "despertar" | "cebar";

interface RitualStep {
  id: RitualStepId;
  number: string;
  shortTitle: string;
  headline: string;
  body: string;
  note: string;
  tempLabel: string;
  targetCategory: ProductCategory;
  ctaLabel: string;
}

const RITUAL_STEPS: RitualStep[] = [
  {
    id: "curar",
    number: "01",
    shortTitle: "Curar la calabaza",
    headline: "Antes de estrenarlo, curá bien la calabaza.",
    body: "Llená el mate con yerba usada (o yerba nueva humedecida con agua tibia, nunca hirviendo) hasta el borde y dejalo reposar 24 horas. Al día siguiente raspá suavemente las paredes internas con una cucharita para sacar las membranas sueltas y repetí el proceso una vez más.",
    note: "Dejalo secar siempre boca arriba en un lugar ventilado y sin sol directo. Evitá mojar el cuero por fuera para que mantenga el color y la firmeza.",
    tempLabel: "24 a 48 hs",
    targetCategory: "Imperiales",
    ctaLabel: "Ver mates de calabaza",
  },
  {
    id: "llenar",
    number: "02",
    shortTitle: "Tres cuartos",
    headline: "Cargá el mate hasta tres cuartos de su capacidad.",
    body: "Si lo llenás hasta el borde se tapa rápido y se lava enseguida; si le ponés muy poca yerba queda flojo desde el arranque. Llenarlo hasta tres cuartos deja el espacio justo para que la yerba se hinche al hidratarse.",
    note: "Tapá la boca con la palma, dalo vuelta y sacudilo suave dos o tres veces para que el polvillo quede arriba y no tape el filtro de la bombilla.",
    tempLabel: "Yerba seca",
    targetCategory: "Yerbas",
    ctaLabel: "Ver yerbas disponibles",
  },
  {
    id: "montanita",
    number: "03",
    shortTitle: "La montañita",
    headline: "Incliná el mate a 45° para armar la montañita.",
    body: "Al recostar la yerba sobre uno de los lados queda una parte seca de reserva y un hueco libre para el agua. Así la yerba va entregando el sabor de a poco y el mate rinde todo el termo sin lavarse a mitad de camino.",
    note: "Cebá siempre sobre el lado húmedo y evitá inundar la parte seca: esa reserva es la que te mantiene el sabor parejo.",
    tempLabel: "Inclinación 45°",
    targetCategory: "Torpedos",
    ctaLabel: "Ver mates torpedos",
  },
  {
    id: "despertar",
    number: "04",
    shortTitle: "Agua tibia",
    headline: "Humedecé primero con agua tibia y colocá la bombilla.",
    body: "Echá un chorrito de agua tibia en el hueco para hinchar la yerba sin quemarla. Esperá unos segundos, tapá la boquilla de la bombilla con el pulgar y apoyala firme en la base. Una vez acomodada, dejala quieta.",
    note: "Acomodar la bombilla con la yerba ya hidratada evita que se mueva o se tape durante la ronda.",
    tempLabel: "45 °C · Tibia",
    targetCategory: "Bombillas",
    ctaLabel: "Ver bombillas",
  },
  {
    id: "cebar",
    number: "05",
    shortTitle: "78 °C y cebar",
    headline: "Agua a 78 °C, chorro suave y siempre junto a la bombilla.",
    body: "El agua hervida quema la yerba y la deja amarga de golpe. Cebá despacio, pegado a la caña de la bombilla y sin cubrir la parte seca de arriba, para que cada mate salga con temperatura pareja y buena espuma.",
    note: "Cuando termines de tomar, vaciá la yerba y enjuagá el interior solo con agua, sin detergente ni esponjas abrasivas.",
    tempLabel: "78 °C · Punto justo",
    targetCategory: "Termos",
    ctaLabel: "Ver termos con pico cebador",
  },
];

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

        {stepId === "curar" && (
          <g>
            {/* Reloj / indicador 24-48 h */}
            <g transform="translate(274, 72)">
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
                y="4"
                textAnchor="middle"
                fill="#F3ECDF"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="Georgia, serif"
              >
                24-48h
              </text>
            </g>

            {/* Cucharita para raspar suavemente */}
            <path
              d="M 118 76 L 166 124"
              stroke="#0F0F0F"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <ellipse
              cx="112"
              cy="70"
              rx="12"
              ry="7"
              transform="rotate(45 112 70)"
              fill="#D9D5CC"
              stroke="#0F0F0F"
              strokeWidth="1.8"
            />

            {/* Mate de calabaza lleno con yerba húmeda */}
            <path
              d="M 132 124 C 110 160, 112 222, 146 246 C 164 258, 196 258, 214 246 C 248 222, 250 160, 228 124 Z"
              fill="#FAF6EE"
              stroke="#0F0F0F"
              strokeWidth="2.4"
            />
            {/* Yerba húmeda hasta arriba sellando la calabaza */}
            <path
              d="M 129 130 L 231 130 C 244 172, 238 222, 212 244 C 194 255, 166 255, 148 244 C 122 222, 116 172, 129 130 Z"
              fill="#496039"
              fillOpacity="0.82"
            />
            {/* Gotitas de agua tibia */}
            <circle cx="152" cy="176" r="3" fill="#B97A3E" fillOpacity="0.8" />
            <circle cx="192" cy="196" r="2.8" fill="#B97A3E" fillOpacity="0.8" />
            <circle cx="174" cy="216" r="3.2" fill="#B97A3E" fillOpacity="0.7" />

            <ellipse
              cx="180"
              cy="124"
              rx="48"
              ry="11"
              fill="#5B7348"
              stroke="#0F0F0F"
              strokeWidth="2.2"
            />

            <text
              x="180"
              y="282"
              textAnchor="middle"
              fill="#6E1F2B"
              fontSize="10"
              fontWeight="700"
              letterSpacing="1.6"
            >
              YERBA HÚMEDA + AGUA TIBIA
            </text>
          </g>
        )}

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

export default function RitualExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = RITUAL_STEPS[activeIndex];
  const categoryHref = `/productos/${getCategorySlug(
    currentStep.targetCategory
  )}`;

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % RITUAL_STEPS.length);
  };

  return (
    <section
      id="ritual"
      className="bg-[#F3ECDF] py-12 sm:py-20 px-5 sm:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <div className="max-w-2xl space-y-3 mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B97A3E]">
            Guía práctica de curado y cebada
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl font-semibold leading-[1.08] text-[#0F0F0F]">
            Cómo curar y cebar tu mate{" "}
            <span className="text-[#6E1F2B]">paso a paso.</span>
          </h1>
          <p className="text-base text-[#4A4640] leading-relaxed">
            Desde el primer curado de la calabaza hasta la temperatura del agua:
            el paso a paso que recomendamos en nuestros locales para que tu mate
            dure años.
          </p>
        </div>

        {/* Selector de 5 pasos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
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
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`font-editorial text-lg font-semibold ${
                      isActive ? "text-[#B97A3E]" : "text-[#6E1F2B]"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span
                    className={`text-[10px] uppercase tracking-wider truncate ${
                      isActive ? "text-[#C8C4BA]" : "text-[#6E6960]"
                    }`}
                  >
                    {step.tempLabel}
                  </span>
                </div>
                <p className="font-semibold text-sm">{step.shortTitle}</p>
              </button>
            );
          })}
        </div>

        {/* Detalle del paso activo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <RitualStepIllustration stepId={currentStep.id} />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DEC9] text-[#0F0F0F] text-xs font-semibold tracking-wide">
              <Flame className="w-3.5 h-3.5 text-[#B97A3E]" />
              Paso {currentStep.number} de 05 · {currentStep.tempLabel}
            </div>

            <h2 className="font-editorial text-2xl sm:text-4xl font-semibold leading-tight text-[#0F0F0F]">
              {currentStep.headline}
            </h2>

            <p className="text-base sm:text-lg text-[#45413B] leading-relaxed">
              {currentStep.body}
            </p>

            <div className="p-5 rounded-2xl bg-[#EAE0CE] border-l-4 border-[#6E1F2B]">
              <p className="text-sm sm:text-base text-[#1E1C1A] leading-relaxed">
                {currentStep.note}
              </p>
            </div>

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

              <Link
                href={categoryHref}
                className="text-sm font-semibold text-[#6E1F2B] hover:text-[#4E141D] underline underline-offset-4 transition-colors"
              >
                {currentStep.ctaLabel} →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}