import type { ProductArtworkType, ProductMaterialTone } from "@/data/products";

interface ProductArtworkProps {
  artwork: ProductArtworkType;
  tone: ProductMaterialTone;
  laminaNumber: string;
  compact?: boolean;
}

const TONE_PALETTE: Record<
  ProductMaterialTone,
  { bg: string; accent: string; line: string; glow: string }
> = {
  bordo: {
    bg: "from-[#4A141D] via-[#2B0C12] to-[#120709]",
    accent: "#D49B63",
    line: "#F3ECDF",
    glow: "#6E1F2B",
  },
  negro: {
    bg: "from-[#1D1D1D] via-[#131313] to-[#0A0A0A]",
    accent: "#B97A3E",
    line: "#F3ECDF",
    glow: "#B97A3E",
  },
  alpaca: {
    bg: "from-[#2A2926] via-[#1C1B19] to-[#11100F]",
    accent: "#E3DFD6",
    line: "#F3ECDF",
    glow: "#C8C4BA",
  },
  caramelo: {
    bg: "from-[#472D17] via-[#2B1B0E] to-[#140D07]",
    accent: "#E3B27D",
    line: "#F3ECDF",
    glow: "#B97A3E",
  },
  yerba: {
    bg: "from-[#273320] via-[#1A2316] to-[#10150E]",
    accent: "#A8C094",
    line: "#F3ECDF",
    glow: "#5B7348",
  },
};

export default function ProductArtwork({
  artwork,
  tone,
  laminaNumber,
  compact = false,
}: ProductArtworkProps) {
  const palette = TONE_PALETTE[tone];

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-b ${palette.bg} p-4 sm:p-5 flex items-center justify-center overflow-hidden select-none`}
    >
      <svg
        viewBox="0 0 320 270"
        className={`w-full ${
          compact ? "max-w-[260px]" : "max-w-[300px]"
        } h-auto transition-transform duration-500 group-hover:scale-[1.03]`}
        role="img"
        aria-label={`Lámina ilustrada Nº ${laminaNumber}`}
      >
        {/* Marco en arco */}
        <path
          d="M 24 252 L 24 128 A 136 136 0 0 1 296 128 L 296 252 Z"
          fill="none"
          stroke={palette.accent}
          strokeOpacity="0.34"
          strokeWidth="1.1"
        />
        <circle
          cx="160"
          cy="142"
          r="76"
          fill={palette.glow}
          fillOpacity="0.18"
        />

        {/* LÁMINA IMPERIAL */}
        {artwork === "imperial" && (
          <g>
            <g
              stroke={palette.line}
              strokeOpacity="0.35"
              strokeWidth="1.1"
              fill="none"
            >
              <path d="M 105 198 Q 74 160 72 110" />
              <path d="M 80 154 C 58 148, 56 132, 74 132 C 80 140, 82 146, 80 154 Z" />
              <path d="M 215 198 Q 246 160 248 112" />
              <path d="M 240 156 C 262 150, 264 134, 246 134 C 240 142, 238 148, 240 156 Z" />
            </g>

            <path
              d="M 174 92 L 216 42 Q 223 34 236 33"
              fill="none"
              stroke="#E5E1D8"
              strokeWidth="5.2"
              strokeLinecap="round"
            />
            <ellipse
              cx="200"
              cy="61"
              rx="5.5"
              ry="2.6"
              transform="rotate(-50 200 61)"
              fill={palette.accent}
            />

            <g
              fill="#260A10"
              stroke={palette.line}
              strokeOpacity="0.6"
              strokeWidth="1.2"
            >
              <path d="M 126 198 L 120 214 Q 128 218 135 212 L 139 202 Z" />
              <path d="M 194 198 L 200 214 Q 192 218 185 212 L 181 202 Z" />
              <path d="M 148 204 L 146 218 Q 154 221 159 216 L 160 205 Z" />
              <path d="M 172 204 L 174 218 Q 166 221 161 216 L 160 205 Z" />
            </g>

            <path
              d="M 118 106 C 98 134, 100 182, 128 204 C 144 214, 176 214, 192 204 C 220 182, 222 134, 202 106 Z"
              fill="#6E1F2B"
              stroke={palette.line}
              strokeOpacity="0.85"
              strokeWidth="1.6"
            />
            <path
              d="M 136 116 C 125 144, 125 178, 142 205"
              fill="none"
              stroke={palette.accent}
              strokeWidth="1.2"
              strokeDasharray="3 3.5"
            />
            <path
              d="M 184 116 C 195 144, 195 178, 178 205"
              fill="none"
              stroke={palette.accent}
              strokeOpacity="0.65"
              strokeWidth="1.2"
              strokeDasharray="3 3.5"
            />

            <path
              d="M 111 90 C 111 101, 209 101, 209 90 L 203 108 C 203 118, 117 118, 117 108 Z"
              fill="#DCD8CF"
              stroke="#120709"
              strokeWidth="1.2"
            />
            <path
              d="M 119 102 L 127 107 L 135 102 L 143 107 L 151 102 L 159 107 L 167 102 L 175 107 L 183 102 L 191 107 L 199 102"
              fill="none"
              stroke="#645E56"
              strokeWidth="1"
            />

            <ellipse
              cx="160"
              cy="90"
              rx="49"
              ry="11"
              fill="#1E251B"
              stroke="#EAE6DD"
              strokeWidth="1.6"
            />
            <path
              d="M 118 90 Q 136 74 162 86 Q 156 97 124 95 Z"
              fill="#5B7348"
            />

            <g stroke={palette.accent} strokeWidth="0.9">
              <line x1="108" y1="100" x2="54" y2="100" />
              <circle cx="108" cy="100" r="2" fill={palette.accent} />
              <line x1="214" y1="168" x2="266" y2="168" />
              <circle cx="214" cy="168" r="2" fill={palette.accent} />
            </g>
            <text
              x="52"
              y="94"
              fill={palette.accent}
              fontSize="8"
              letterSpacing="1.4"
              fontWeight="600"
            >
              ALPACA
            </text>
            <text
              x="268"
              y="162"
              fill={palette.accent}
              fontSize="8"
              letterSpacing="1.4"
              fontWeight="600"
              textAnchor="end"
            >
              CUERO
            </text>
          </g>
        )}

        {/* LÁMINA CAMIONERO */}
        {artwork === "camionero" && (
          <g>
            {/* Base reforzada de 4 apoyos bajos */}
            <path
              d="M 122 204 L 198 204 Q 202 214 190 216 L 130 216 Q 118 214 122 204 Z"
              fill="#111111"
              stroke={palette.line}
              strokeOpacity="0.6"
              strokeWidth="1.2"
            />

            {/* Cuerpo camionero: más recto arriba y panza firme */}
            <path
              d="M 102 96 C 98 134, 102 184, 126 206 L 194 206 C 218 184, 222 134, 218 96 Z"
              fill={tone === "caramelo" ? "#8E5827" : "#1C1A19"}
              stroke={palette.line}
              strokeOpacity="0.88"
              strokeWidth="1.7"
            />
            {/* Costuras laterales clásicas del camionero */}
            <path
              d="M 126 106 L 136 204"
              fill="none"
              stroke={palette.accent}
              strokeOpacity="0.7"
              strokeWidth="1.2"
              strokeDasharray="3 4"
            />
            <path
              d="M 194 106 L 184 204"
              fill="none"
              stroke={palette.accent}
              strokeOpacity="0.7"
              strokeWidth="1.2"
              strokeDasharray="3 4"
            />

            {/* Virola ancha camionera */}
            <path
              d="M 98 82 C 98 95, 222 95, 222 82 L 218 104 C 218 115, 102 115, 102 104 Z"
              fill="#DEDAD1"
              stroke="#0D0D0D"
              strokeWidth="1.3"
            />
            {/* Guarda cincelada sutil */}
            <path
              d="M 108 98 Q 118 104 128 98 T 148 98 T 168 98 T 188 98 T 212 98"
              fill="none"
              stroke="#6A655D"
              strokeWidth="1"
            />

            {/* Boca bien amplia */}
            <ellipse
              cx="160"
              cy="82"
              rx="62"
              ry="13"
              fill="#192118"
              stroke="#F3ECDF"
              strokeWidth="1.7"
            />
            <path
              d="M 106 82 Q 134 64 166 78 Q 158 90 114 88 Z"
              fill="#5B7348"
            />

            {/* Cota de boca amplia */}
            <g stroke={palette.accent} strokeWidth="0.9">
              <line x1="98" y1="54" x2="222" y2="54" />
              <line x1="98" y1="49" x2="98" y2="59" />
              <line x1="222" y1="49" x2="222" y2="59" />
            </g>
            <text
              x="160"
              y="46"
              fill={palette.accent}
              fontSize="8"
              letterSpacing="1.6"
              fontWeight="600"
              textAnchor="middle"
            >
              BOCA CAMIONERA
            </text>
          </g>
        )}

        {/* LÁMINA TORPEDO */}
        {artwork === "torpedo" && (
          <g>
            <path
              d="M 106 102 C 94 142, 106 196, 140 210 C 152 215, 168 215, 180 210 C 214 196, 226 142, 214 102 Z"
              fill={tone === "bordo" ? "#6E1F2B" : "#191919"}
              stroke={palette.line}
              strokeOpacity="0.88"
              strokeWidth="1.7"
            />
            <path
              d="M 160 112 L 160 212"
              fill="none"
              stroke={palette.accent}
              strokeOpacity="0.55"
              strokeWidth="1.2"
              strokeDasharray="3 4"
            />
            <path
              d="M 122 195 Q 160 210 198 195"
              fill="none"
              stroke={palette.line}
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />
            <path
              d="M 103 92 C 103 103, 217 103, 217 92 L 214 106 C 214 115, 106 115, 106 106 Z"
              fill="#D8D4CB"
              stroke="#0A0A0A"
              strokeWidth="1.2"
            />
            <ellipse
              cx="160"
              cy="92"
              rx="57"
              ry="13"
              fill="#181D16"
              stroke="#EAE6DD"
              strokeWidth="1.6"
            />
            <path
              d="M 110 92 Q 134 73 164 87 Q 156 100 118 98 Z"
              fill="#5B7348"
            />

            <g stroke={palette.accent} strokeWidth="0.9">
              <line x1="103" y1="64" x2="217" y2="64" />
              <line x1="103" y1="59" x2="103" y2="69" />
              <line x1="217" y1="59" x2="217" y2="69" />
            </g>
            <text
              x="160"
              y="56"
              fill={palette.accent}
              fontSize="8"
              letterSpacing="1.6"
              fontWeight="600"
              textAnchor="middle"
            >
              SILUETA TORPEDO
            </text>
          </g>
        )}

        {/* LÁMINA BOMBILLA */}
        {artwork === "bombilla" && (
          <g>
            <path
              d="M 102 204 L 204 72 Q 214 59 236 56 L 238 66 Q 221 69 213 79 L 112 210 Z"
              fill="#DCD8CF"
              stroke="#11100F"
              strokeWidth="1.3"
            />
            <line
              x1="120"
              y1="190"
              x2="202"
              y2="84"
              stroke="#FFFFFF"
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
            <ellipse
              cx="182"
              cy="108"
              rx="9"
              ry="4.2"
              transform="rotate(-52 182 108)"
              fill="#B97A3E"
              stroke="#F3ECDF"
              strokeWidth="1"
            />
            <ellipse
              cx="102"
              cy="208"
              rx="18"
              ry="11"
              transform="rotate(-52 102 208)"
              fill="#C8C4BA"
              stroke="#F3ECDF"
              strokeWidth="1.3"
            />
            <g fill="#1C1B19">
              <circle cx="98" cy="204" r="1.4" />
              <circle cx="105" cy="201" r="1.4" />
              <circle cx="96" cy="211" r="1.4" />
              <circle cx="103" cy="209" r="1.4" />
              <circle cx="109" cy="206" r="1.4" />
              <circle cx="101" cy="216" r="1.4" />
            </g>

            <g stroke="#B97A3E" strokeWidth="0.9">
              <line x1="218" y1="62" x2="268" y2="62" />
              <circle cx="218" cy="62" r="2" fill="#B97A3E" />
              <line x1="120" y1="208" x2="226" y2="208" />
              <circle cx="120" cy="208" r="2" fill="#B97A3E" />
            </g>
            <text
              x="270"
              y="56"
              fill={palette.line}
              fontSize="8"
              letterSpacing="1.4"
              textAnchor="end"
            >
              PICO DE LORO
            </text>
            <text
              x="228"
              y="202"
              fill="#B97A3E"
              fontSize="8"
              letterSpacing="1.4"
              fontWeight="600"
              textAnchor="end"
            >
              FILTRO PALA
            </text>
          </g>
        )}

        {/* LÁMINA TERMO */}
        {artwork === "termo" && (
          <g>
            <path
              d="M 192 98 L 210 98 Q 218 98 218 108 L 218 176 Q 218 186 210 186 L 192 186"
              fill="none"
              stroke={palette.line}
              strokeOpacity="0.8"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 134 86 L 186 86 L 192 104 L 192 210 Q 192 218 182 218 L 138 218 Q 128 218 128 210 L 128 104 Z"
              fill="#191919"
              stroke={palette.line}
              strokeOpacity="0.88"
              strokeWidth="1.6"
            />
            <line
              x1="128"
              y1="106"
              x2="192"
              y2="106"
              stroke="#C8C4BA"
              strokeWidth="1.5"
            />
            <rect
              x="140"
              y="62"
              width="40"
              height="24"
              rx="4"
              fill="#272727"
              stroke={palette.line}
              strokeWidth="1.4"
            />
            <path
              d="M 148 62 L 154 52 L 166 52 L 172 62"
              fill="none"
              stroke={palette.accent}
              strokeWidth="1.5"
            />
            <circle
              cx="160"
              cy="154"
              r="16"
              fill="none"
              stroke={palette.accent}
              strokeOpacity="0.55"
              strokeWidth="1.1"
            />
            <text
              x="160"
              y="158"
              fill={palette.line}
              fontSize="10"
              fontFamily="Georgia, serif"
              fontWeight="700"
              textAnchor="middle"
            >
              BM
            </text>

            <g stroke={palette.accent} strokeWidth="0.9">
              <line x1="138" y1="70" x2="62" y2="70" />
              <circle cx="138" cy="70" r="2" fill={palette.accent} />
            </g>
            <text
              x="60"
              y="64"
              fill={palette.accent}
              fontSize="8"
              letterSpacing="1.4"
              fontWeight="600"
            >
              PICO CEBADOR
            </text>
          </g>
        )}

        {/* LÁMINA MATERA CUERO VAQUETA */}
        {artwork === "matera" && (
          <g>
            {/* Correa superior en arco */}
            <path
              d="M 118 108 C 118 54, 202 54, 202 108"
              fill="none"
              stroke={palette.accent}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 118 108 C 118 54, 202 54, 202 108"
              fill="none"
              stroke={palette.line}
              strokeOpacity="0.45"
              strokeWidth="1"
              strokeDasharray="3 4"
            />

            {/* Cuerpo rígido de la matera */}
            <path
              d="M 96 106 L 224 106 L 216 212 Q 215 218 206 218 L 114 218 Q 105 218 104 212 Z"
              fill="#6E1F2B"
              stroke={palette.line}
              strokeOpacity="0.88"
              strokeWidth="1.6"
            />
            {/* Boca interior mostrando divisores */}
            <ellipse
              cx="160"
              cy="106"
              rx="64"
              ry="12"
              fill="#2B0C12"
              stroke={palette.line}
              strokeWidth="1.4"
            />
            <line
              x1="160"
              y1="94"
              x2="160"
              y2="118"
              stroke={palette.accent}
              strokeWidth="1.3"
            />
            <line
              x1="100"
              y1="106"
              x2="220"
              y2="106"
              stroke={palette.accent}
              strokeOpacity="0.7"
              strokeWidth="1.1"
            />

            {/* Costura central frontal y remaches */}
            <line
              x1="160"
              y1="118"
              x2="160"
              y2="216"
              stroke={palette.accent}
              strokeOpacity="0.65"
              strokeWidth="1.2"
              strokeDasharray="3 4"
            />
            <circle cx="116" cy="120" r="2.6" fill={palette.accent} />
            <circle cx="204" cy="120" r="2.6" fill={palette.accent} />

            {/* Etiqueta 4 divisiones */}
            <g stroke={palette.accent} strokeWidth="0.9">
              <line x1="224" y1="158" x2="268" y2="158" />
              <circle cx="224" cy="158" r="2" fill={palette.accent} />
            </g>
            <text
              x="270"
              y="152"
              fill={palette.accent}
              fontSize="7.8"
              letterSpacing="1.3"
              fontWeight="600"
              textAnchor="end"
            >
              4 DIVISORES
            </text>
          </g>
        )}

        {/* LÁMINA YERBA BALDO */}
        {artwork === "yerba" && (
          <g>
            <g
              stroke="#97B584"
              strokeOpacity="0.65"
              strokeWidth="1.2"
              fill="#35462B"
            >
              <path d="M 96 196 C 68 180, 62 152, 88 144 C 98 158, 102 178, 96 196 Z" />
              <path d="M 224 196 C 252 180, 258 152, 232 144 C 222 158, 218 178, 224 196 Z" />
              <path d="M 104 128 C 78 118, 76 96, 100 94 C 106 105, 108 116, 104 128 Z" />
              <path d="M 216 128 C 242 118, 244 96, 220 94 C 214 105, 212 116, 216 128 Z" />
            </g>

            <path
              d="M 116 74 L 204 74 L 210 212 Q 210 218 202 218 L 118 218 Q 110 218 110 212 Z"
              fill="#222C1D"
              stroke={palette.line}
              strokeOpacity="0.88"
              strokeWidth="1.6"
            />
            <path
              d="M 116 74 L 122 58 L 198 58 L 204 74 Z"
              fill="#2F3D27"
              stroke={palette.line}
              strokeOpacity="0.7"
              strokeWidth="1.3"
            />
            <line
              x1="122"
              y1="66"
              x2="198"
              y2="66"
              stroke={palette.accent}
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <path
              d="M 130 190 L 130 132 A 30 30 0 0 1 190 132 L 190 190 Z"
              fill="#171E14"
              stroke={palette.accent}
              strokeWidth="1.1"
            />
            <text
              x="160"
              y="146"
              fill={palette.line}
              fontSize="10"
              fontFamily="Georgia, serif"
              fontWeight="700"
              textAnchor="middle"
              letterSpacing="1.5"
            >
              BALDO
            </text>
            <text
              x="160"
              y="162"
              fill={palette.accent}
              fontSize="8"
              letterSpacing="1.2"
              textAnchor="middle"
            >
              URUGUAYA
            </text>
            <text
              x="160"
              y="178"
              fill={palette.line}
              fillOpacity="0.75"
              fontSize="8"
              letterSpacing="1.4"
              textAnchor="middle"
            >
              1 KG
            </text>
          </g>
        )}

        {/* LÁMINA COMBO GAUCHO */}
        {artwork === "combo" && (
          <g>
            <path
              d="M 96 78 L 132 78 L 136 92 L 136 206 L 92 206 L 92 92 Z"
              fill="#1E140B"
              stroke={palette.line}
              strokeOpacity="0.78"
              strokeWidth="1.5"
            />
            <rect
              x="100"
              y="60"
              width="28"
              height="18"
              rx="3"
              fill="#2B1C0F"
              stroke={palette.line}
              strokeWidth="1.3"
            />
            <path
              d="M 136 96 L 146 96 L 146 164 L 136 164"
              fill="none"
              stroke={palette.line}
              strokeOpacity="0.6"
              strokeWidth="2.6"
            />

            <rect
              x="184"
              y="108"
              width="48"
              height="98"
              rx="4"
              fill="#25301F"
              stroke={palette.line}
              strokeOpacity="0.7"
              strokeWidth="1.4"
            />
            <text
              x="208"
              y="162"
              fill="#A8C094"
              fontSize="7.5"
              letterSpacing="1"
              textAnchor="middle"
            >
              1 KG
            </text>

            <path
              d="M 164 134 L 194 94 Q 200 88 210 87"
              fill="none"
              stroke="#E5E1D8"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M 132 142 C 118 164, 120 198, 140 212 C 152 218, 174 218, 186 212 C 206 198, 208 164, 194 142 Z"
              fill="#B97A3E"
              stroke={palette.line}
              strokeWidth="1.6"
            />
            <path
              d="M 127 132 C 127 140, 199 140, 199 132 L 194 146 C 194 152, 132 152, 132 146 Z"
              fill="#E3DFD6"
              stroke="#140D07"
              strokeWidth="1.1"
            />
            <ellipse
              cx="163"
              cy="132"
              rx="36"
              ry="8"
              fill="#1E251B"
              stroke="#F3ECDF"
              strokeWidth="1.4"
            />

            <text
              x="160"
              y="46"
              fill={palette.accent}
              fontSize="8.5"
              letterSpacing="2"
              fontWeight="600"
              textAnchor="middle"
            >
              SET COMPLETO BUEN MATE
            </text>
          </g>
        )}

        {/* Pie de lámina */}
        <text
          x="160"
          y="244"
          fill={palette.accent}
          fontSize="8.5"
          letterSpacing="2.6"
          textAnchor="middle"
        >
          LÁMINA Nº {laminaNumber}
        </text>
      </svg>
    </div>
  );
}