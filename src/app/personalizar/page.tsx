import type { Metadata } from "next";
import Link from "next/link";
import ComboBuilder from "@/components/ComboBuilder";
import LaserEngravingStudio from "@/components/LaserEngravingStudio";

export const metadata: Metadata = {
  title: "Grabado Láser y Combos a Medida | Buen Mate",
  description:
    "Probá tu grabado láser en la virola superior del mate o en la bombilla, y armá tu combo con 15% OFF automático.",
};

export default function PersonalizarPage() {
  return (
    <div>
      {/* Barra de ubicación y acceso rápido */}
      <div className="bg-[#0F0F0F] border-b border-[#C8C4BA]/15 px-5 sm:px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Ubicación actual"
            className="text-xs text-[#A8A39A] flex items-center gap-2"
          >
            <Link href="/" className="hover:text-[#F3ECDF] transition-colors">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#F3ECDF] font-semibold">Personalizar</span>
          </nav>

          <div className="flex items-center gap-2 text-xs">
            <a
              href="#grabado"
              className="px-3.5 py-1.5 rounded-full bg-[#1D1D1D] hover:bg-[#2A2A2A] text-[#F3ECDF] font-semibold border border-[#C8C4BA]/20 transition-colors"
            >
              Grabado láser
            </a>
            <a
              href="#combos"
              className="px-3.5 py-1.5 rounded-full bg-[#6E1F2B] hover:bg-[#5A1822] text-[#F3ECDF] font-semibold transition-colors"
            >
              Armá tu combo (-15%)
            </a>
          </div>
        </div>
      </div>

      {/* Estudio de grabado láser (vista cenital en virola + bombilla) */}
      <LaserEngravingStudio />

      {/* Armador de combos con precios reales */}
      <ComboBuilder />
    </div>
  );
}