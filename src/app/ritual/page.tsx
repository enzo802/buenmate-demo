import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import RitualExperience from "@/components/RitualExperience";

export const metadata: Metadata = {
  title: "Curado y Cebada | Buen Mate",
  description:
    "Aprendé a curar tu mate de calabaza y a cebar a 78 °C con la guía paso a paso de Buen Mate.",
};

export default function RitualPage() {
  return (
    <div className="bg-[#F3ECDF]">
      <div className="border-b border-[#DDD3C2] px-5 sm:px-8 py-4">
        <div className="max-w-6xl mx-auto">
          <nav
            aria-label="Ubicación actual"
            className="text-xs text-[#6B655C] flex items-center gap-2"
          >
            <Link href="/" className="hover:text-[#0F0F0F] transition-colors">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#0F0F0F] font-semibold">
              Curado y cebada
            </span>
          </nav>
        </div>
      </div>

      <RitualExperience />

      {/* Cierre hacia catálogo y personalización */}
      <section className="px-5 sm:px-8 pb-20">
        <div className="max-w-6xl mx-auto rounded-3xl bg-[#0F0F0F] text-[#F3ECDF] p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-[#B97A3E]/30">
          <div className="space-y-1.5 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B97A3E]">
              Listo para estrenar
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold">
              ¿Ya elegiste tu mate o querés grabarlo con tu nombre?
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/productos"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B97A3E] hover:bg-[#A36932] text-[#0F0F0F] text-sm font-bold transition-colors"
            >
              Ver catálogo
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/personalizar"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#C8C4BA]/35 hover:border-[#F3ECDF] text-[#F3ECDF] text-sm font-semibold transition-colors"
            >
              Probar grabado láser
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}