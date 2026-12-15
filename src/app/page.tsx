import {
  ArrowRight,
  Leaf,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Barra superior de aviso */}
      <div className="bg-[#2D4F38] text-[#FAF8F5] text-xs sm:text-sm py-2.5 px-4 text-center tracking-wide">
        Envíos a todo el país · 3 cuotas sin interés en mates artesanales
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E6DFD5]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="w-8 h-8 rounded-full bg-[#2D4F38] text-[#FAF8F5] flex items-center justify-center transition-transform group-hover:scale-105">
              <Leaf className="w-4 h-4" />
            </span>
            <span className="font-editorial text-xl font-semibold tracking-tight text-[#1F2421]">
              Buen Mate
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4A524D]">
            <a href="#catalogo" className="hover:text-[#2D4F38] transition-colors">
              Catálogo
            </a>
            <a href="#catalogo" className="hover:text-[#2D4F38] transition-colors">
              Combos
            </a>
            <a href="#nosotros" className="hover:text-[#2D4F38] transition-colors">
              Nuestra historia
            </a>
          </nav>

          <button
            type="button"
            aria-label="Abrir carrito"
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#D8CFC2] bg-white hover:border-[#2D4F38] text-sm font-medium text-[#1F2421] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#2D4F38]" />
            <span className="hidden sm:inline">Carrito</span>
            <span className="w-5 h-5 rounded-full bg-[#2D4F38] text-[#FAF8F5] text-xs flex items-center justify-center font-semibold">
              0
            </span>
          </button>
        </div>
      </header>

      {/* Hero principal */}
      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-20 lg:pt-20 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Columna izquierda: texto y botones */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE9DF] text-[#8F4F2E] text-xs font-semibold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                Artesanía argentina
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-[#1F2421]">
                El ritual de todos los días,{" "}
                <span className="text-[#2D4F38]">hecho para durar.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#555E58] max-w-xl leading-relaxed">
                Mates de calabaza seleccionada forrados en cuero vacuno,
                bombillas de alpaca maciza y yerba de estacionamiento natural.
                Cada pieza está terminada a mano.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#catalogo"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#2D4F38] hover:bg-[#233E2C] text-[#FAF8F5] text-sm font-semibold transition-colors"
                >
                  Ver catálogo
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#nosotros"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#CFC5B7] hover:border-[#2D4F38] text-[#1F2421] text-sm font-semibold transition-colors"
                >
                  Conocé el taller
                </a>
              </div>

              {/* Diferenciales */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#E6DFD5]">
                <div className="flex items-center gap-2.5 text-sm text-[#4A524D]">
                  <ShieldCheck className="w-4 h-4 text-[#B86B43] shrink-0" />
                  <span>Virola de alpaca real</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-[#4A524D]">
                  <Leaf className="w-4 h-4 text-[#2D4F38] shrink-0" />
                  <span>Calabaza seleccionada</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-[#4A524D]">
                  <Truck className="w-4 h-4 text-[#B86B43] shrink-0" />
                  <span>Envíos a todo el país</span>
                </div>
              </div>
            </div>

            {/* Columna derecha: tarjeta editorial destacada */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-gradient-to-br from-[#2D4F38] via-[#24402E] to-[#192D20] p-8 sm:p-10 text-[#FAF8F5] shadow-xl overflow-hidden">
                <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#B86B43]/25 blur-2xl" />
                <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-[#FAF8F5]/10 blur-2xl" />

                <div className="relative space-y-6">
                  <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#D5E2D8]">
                    <span>Edición destacada</span>
                    <span className="px-2.5 py-1 rounded-full bg-white/10 text-[#FAF8F5]">
                      Más elegido
                    </span>
                  </div>

                  <div className="py-8 flex flex-col items-center text-center border-y border-white/15">
                    <div className="w-24 h-24 rounded-full bg-[#FAF8F5]/10 border border-white/20 flex items-center justify-center mb-5">
                      <Leaf className="w-10 h-10 text-[#E7C2A8]" />
                    </div>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold">
                      Imperial Criollo
                    </h2>
                    <p className="text-sm text-[#D5E2D8] mt-2 max-w-xs">
                      Calabaza gruesa, cuero suela cosido a mano y virola de
                      alpaca cincelada.
                    </p>
                  </div>

                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs text-[#C4D6C9]">Precio contado</p>
                      <p className="font-editorial text-2xl font-semibold">
                        $48.500
                      </p>
                    </div>
                    <a
                      href="#catalogo"
                      className="px-4 py-2.5 rounded-full bg-[#FAF8F5] text-[#1F2421] hover:bg-[#EFE9DF] text-xs font-semibold transition-colors"
                    >
                      Ver detalle
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Espacio listo para la Etapa 2 */}
        <section
          id="catalogo"
          className="border-t border-[#E6DFD5] bg-[#F4EFE7]/60 py-16 px-5 sm:px-8"
        >
          <div className="max-w-6xl mx-auto text-center space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B86B43]">
              Próxima etapa
            </p>
            <h2 className="font-editorial text-3xl font-semibold text-[#1F2421]">
              Catálogo de productos
            </h2>
            <p className="text-sm text-[#555E58]">
              Acá vamos a sumar la grilla con filtros por categoría y botón para
              agregar al carrito.
            </p>
          </div>
        </section>
      </main>

      {/* Footer simple */}
      <footer
        id="nosotros"
        className="border-t border-[#E6DFD5] py-8 px-5 sm:px-8 text-center text-xs text-[#6B736E]"
      >
        © 2026 Buen Mate · Demo boutique desarrollada con Next.js y Tailwind CSS
      </footer>
    </div>
  );
}