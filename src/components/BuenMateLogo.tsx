"use client";

import { useId } from "react";

interface BuenMateLogoProps {
  className?: string;
  showCircleBg?: boolean;
}

export default function BuenMateLogo({
  className = "w-12 h-12",
  showCircleBg = true,
}: BuenMateLogoProps) {
  const uid = useId();
  const topArcId = `${uid}-top`;
  const bottomArcId = `${uid}-bottom`;

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label="Logo de Buen Mate"
    >
      <defs>
        {/* Arco superior: BUEN de izquierda a derecha */}
        <path id={topArcId} d="M 38,100 A 62,62 0 0,1 162,100" />
        {/* Arco inferior: MATE de izquierda a derecha */}
        <path id={bottomArcId} d="M 20,100 A 80,80 0 0,0 180,100" />
      </defs>

      {showCircleBg && (
        <circle
          cx="100"
          cy="100"
          r="96"
          fill="#0F0F0F"
          stroke="#C8C4BA"
          strokeOpacity="0.28"
          strokeWidth="2"
        />
      )}

      {/* Tipografía circular superior */}
      <text
        fill="#FFFFFF"
        fontSize="24"
        fontWeight="700"
        letterSpacing="8"
        style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          BUEN
        </textPath>
      </text>

      {/* Tipografía circular inferior */}
      <text
        fill="#FFFFFF"
        fontSize="24"
        fontWeight="700"
        letterSpacing="8"
        style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
      >
        <textPath
          href={`#${bottomArcId}`}
          startOffset="50%"
          textAnchor="middle"
        >
          MATE
        </textPath>
      </text>

      {/* Dos puntos laterales del sello */}
      <circle cx="29" cy="100" r="5" fill="#FFFFFF" />
      <circle cx="171" cy="100" r="5" fill="#FFFFFF" />

      {/* Ilustración central: mate + bombilla + BM */}
      <g
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Bombilla */}
        <path d="M 103 77 L 108 63 L 122 57" />
        <path d="M 110 77 L 114 68 L 125 63" />
        <line x1="122" y1="57" x2="125" y2="63" />

        {/* Virola superior */}
        <rect x="78" y="77" width="44" height="10" rx="5" />
        <line x1="84" y1="82" x2="105" y2="82" strokeWidth="2.4" />
        <line x1="110" y1="82" x2="115" y2="82" strokeWidth="2.4" />

        {/* Cuerpo del mate */}
        <path d="M 81 87 C 79 91, 77 93, 75 96" />
        <path d="M 73 102 C 67 120, 79 138, 100 138 C 122 138, 134 118, 125 97 C 123 93, 121 90, 119 87" />
      </g>

      {/* Siglas BM en serif gruesa */}
      <text
        x="100"
        y="119"
        fill="#FFFFFF"
        fontSize="24"
        fontWeight="700"
        textAnchor="middle"
        letterSpacing="1"
        style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
      >
        BM
      </text>
    </svg>
  );
}