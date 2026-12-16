import {
  ArrowDownRight,
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
} from "lucide-react";
import BuenMateLogo from "@/components/BuenMateLogo";
import { CartTriggerButton } from "@/components/CartDrawer";
import ComboBuilder from "@/components/ComboBuilder";
import LaserEngravingStudio from "@/components/LaserEngravingStudio";
import RitualAndCatalog from "@/components/RitualAndCatalog";
import { HeroMateArtwork } from "@/components/RitualExperience";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F3ECDF] text-[#141414]">
      {/* Cinta superior de promos reales */}
      <div className="bg-[#181818] text-[#E6DFD2] text-[11px] sm:text-xs py-2.5 px-4 text-center tracking-wide border-b border-[#C8C4BA]/15">
        <span className="text-[#B97A3E] font-semibold">
          10% OFF transferencia
        </span>{" "}
        · 3 cuotas sin interés · Envío gratis desde $80.000
      </div>

      {/* Navbar en negro carbón con logo real */}
      <header className="sticky top-0 z-30 bg-[#0F0F0F]/95 backdrop-blur-md border-b border-[#C8C4BA]/15">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <BuenMateLogo
              className="w-11 h-11 transition-transform group-hover:scale-105"
              showCircleBg={false}
            />
            <div className="leading-none">
              <span className="block font-editorial text-xl font-semibold tracking-tight text-[#F3ECDF]">
                Buen Mate
              </span>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#B97A3E] mt-0.5">
                Córdoba · Oficio matero
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#C8C4BA]">
            <a
              href="#ritual"
              className="hover:text-[#F3ECDF] transition-colors"
            >
              El ritual
            </a>
            <a
              href="#catalogo"
              className="hover:text-[#F3ECDF] transition-colors"
            >
              Catálogo
            </a>
            <a
              href="#grabado"
              className="hover:text-[#F3ECDF] transition-colors"
            >
              Grabado láser
            </a>
            <a
              href="#combos"
              className="hover:text-[#F3ECDF] transition-colors"
            >
              Armá tu combo
            </a>
            <a
              href="#locales"
              className="hover:text-[#F3ECDF] transition-colors"
            >
              Locales
            </a>
          </nav>

          <CartTriggerButton />
        </div>
      </header>

      <main className="flex-1">
        {/* Hero principal en negro carbón */}
        <section className="relative bg-[#0F0F0F] text-[#F3ECDF] dark-grain overflow-hidden">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-20 lg:pt-20 lg:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
              {/* Columna izquierda */}
              <div className="lg:col-span-6 space-y-7">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B97A3E]">
                  Ritual · Cuero & Alpaca · Grabado láser
                </p>

                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.7rem] font-semibold leading-[1.04] tracking-tight text-[#F3ECDF]">
                  No es una bebida. Es una pausa que{" "}
                  <span className="text-[#B97A3E]">pasa de mano en mano.</span>
                </h1>

                <p className="text-base sm:text-lg text-[#C8C4BA] leading-relaxed max-w-lg">
                  Mates en cuero negro, bordó y crudo con virolas de alpaca,
                  grabado láser personalizado con boceto previo y combos listos
                  para salir a la ruta.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href="#ritual"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#B97A3E] hover:bg-[#A36932] text-[#0F0F0F] text-sm font-semibold transition-colors"
                  >
                    Vivir el ritual
                    <ArrowDownRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#grabado"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#C8C4BA]/35 hover:border-[#F3ECDF] text-[#F3ECDF] text-sm font-semibold transition-colors"
                  >
                    Probar grabado láser
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Estadísticas */}
                <div className="grid grid-cols-3 gap-4 pt-7 border-t border-[#C8C4BA]/20">
                  <div>
                    <p className="font-editorial text-2xl font-semibold text-[#F3ECDF]">
                      78 °C
                    </p>
                    <p className="text-xs text-[#A8A39A] mt-0.5">
                      Ni un grado más. El agua hervida arruina la ronda.
                    </p>
                  </div>
                  <div>
                    <p className="font-editorial text-2xl font-semibold text-[#B97A3E]">
                      1 a 1
                    </p>
                    <p className="text-xs text-[#A8A39A] mt-0.5">
                      Calabazas únicas y grabado láser con boceto previo.
                    </p>
                  </div>
                  <div>
                    <p className="font-editorial text-2xl font-semibold text-[#F3ECDF]">
                      24 meses
                    </p>
                    <p className="text-xs text-[#A8A39A] mt-0.5">
                      Estacionamiento natural de nuestras yerbas seleccionadas.
                    </p>
                  </div>
                </div>
              </div>

              {/* Columna derecha */}
              <div className="lg:col-span-6">
                <HeroMateArtwork />
              </div>
            </div>
          </div>
        </section>

        {/* Franja de manifiesto */}
        <section
          id="manifiesto"
          className="bg-[#161616] text-[#F3ECDF] py-14 sm:py-16 px-5 sm:px-8 border-y border-[#B97A3E]/25"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:divide-x md:divide-[#C8C4BA]/20">
            <div className="space-y-1.5 md:pr-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#B97A3E]">
                01 · Sin apuro
              </p>
              <p className="font-editorial text-xl leading-snug">
                «El que ceba marca el tiempo de la mesa.»
              </p>
            </div>
            <div className="space-y-1.5 md:px-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#B97A3E]">
                02 · Con memoria
              </p>
              <p className="font-editorial text-xl leading-snug">
                «Un buen mate de calabaza mejora con cada charla.»
              </p>
            </div>
            <div className="space-y-1.5 md:pl-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#B97A3E]">
                03 · A medida
              </p>
              <p className="font-editorial text-xl leading-snug">
                «El primero es tuyo. El grabado también.»
              </p>
            </div>
          </div>
        </section>

        {/* Ritual + Catálogo conectados (crema hueso) */}
        <RitualAndCatalog />

        {/* Personalizador de grabado láser en vivo (negro carbón) */}
        <LaserEngravingStudio />

        {/* Constructor «Armá tu combo» con ahorro en vivo (crema hueso) */}
        <ComboBuilder />
      </main>

      {/* Footer real con locales en Alta Gracia y Nueva Córdoba */}
      <footer
        id="locales"
        className="bg-[#0F0F0F] text-[#C8C4BA] pt-16 pb-10 px-5 sm:px-8 border-t border-[#B97A3E]/25"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#C8C4BA]/15">
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <BuenMateLogo className="w-14 h-14" showCircleBg={false} />
                <div>
                  <p className="font-editorial text-2xl font-semibold text-[#F3ECDF]">
                    Buen Mate
                  </p>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#B97A3E]">
                    Mates & Accesorios
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#A8A39A] leading-relaxed max-w-xs">
                Cuero negro, bordó y crudo, virolas de alpaca y grabado láser
                personalizado. Envíos a toda Argentina.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B97A3E]">
                Local Alta Gracia
              </p>
              <div className="space-y-2 text-sm">
                <p className="flex items-start gap-2 text-[#F3ECDF]">
                  <MapPin className="w-4 h-4 text-[#B97A3E] shrink-0 mt-0.5" />
                  <span>Zona centro · Alta Gracia, Córdoba</span>
                </p>
                <p className="flex items-start gap-2 text-[#A8A39A]">
                  <Clock className="w-4 h-4 text-[#C8C4BA] shrink-0 mt-0.5" />
                  <span>Lun a Sáb · 9:30 a 13:00 y 17:00 a 20:30</span>
                </p>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B97A3E]">
                Local Nueva Córdoba
              </p>
              <div className="space-y-2 text-sm">
                <p className="flex items-start gap-2 text-[#F3ECDF]">
                  <MapPin className="w-4 h-4 text-[#B97A3E] shrink-0 mt-0.5" />
                  <span>Nueva Córdoba · Córdoba Capital</span>
                </p>
                <p className="flex items-start gap-2 text-[#A8A39A]">
                  <Clock className="w-4 h-4 text-[#C8C4BA] shrink-0 mt-0.5" />
                  <span>Lun a Sáb · 10:00 a 20:00 hs</span>
                </p>
              </div>
            </div>

            <div className="md:col-span-2 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B97A3E]">
                Contacto
              </p>
              <div className="flex flex-col gap-2.5 text-sm">
                <a
                  href="https://wa.me/5493513042115"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[#F3ECDF] hover:text-[#B97A3E] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#B97A3E]" />
                  WhatsApp
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[#F3ECDF] hover:text-[#B97A3E] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 text-[#B97A3E]"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  Instagram
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8D887F]">
            <p>© 2026 Buen Mate · Alta Gracia & Nueva Córdoba</p>
            <p>
              10% OFF transferencia · 3 cuotas sin interés · Envío gratis
              +$80.000
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}