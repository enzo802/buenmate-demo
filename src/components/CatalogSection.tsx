"use client";

import { useState } from "react";
import {
  Check,
  Coffee,
  Flame,
  Gift,
  Leaf,
  Plus,
  Sparkles,
} from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  formatPrice,
  type Product,
  type ProductCategory,
  type ProductIcon,
} from "@/data/products";

function ProductGlyph({ icon }: { icon: ProductIcon }) {
  const className = "w-9 h-9";
  switch (icon) {
    case "mate":
      return <Coffee className={className} />;
    case "bombilla":
      return <Sparkles className={className} />;
    case "termo":
      return <Flame className={className} />;
    case "yerba":
      return <Leaf className={className} />;
    case "combo":
      return <Gift className={className} />;
  }
}

const TONE_STYLES: Record<Product["tone"], string> = {
  green: "from-[#2D4F38] to-[#1D3525] text-[#E7D8C5]",
  terracotta: "from-[#9B5836] to-[#6E3B22] text-[#FAF3EA]",
  dark: "from-[#2B302D] to-[#171A18] text-[#DFD5C8]",
  sand: "from-[#E8DFD1] to-[#D6C7B2] text-[#2D4F38]",
};

export default function CatalogSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "Todos" | ProductCategory
  >("Todos");
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts =
    selectedCategory === "Todos"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === selectedCategory);

  const handlePreviewAdd = (id: string) => {
    setRecentlyAddedId(id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === id ? null : current));
    }, 1200);
  };

  return (
    <section
      id="catalogo"
      className="border-t border-[#E6DFD5] bg-[#F4EFE7]/70 py-16 sm:py-24 px-5 sm:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Encabezado y filtros */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B86B43]">
              Colección artesanal
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1F2421]">
              Elegí tu próximo compañero de ronda
            </h2>
            <p className="text-sm sm:text-base text-[#555E58]">
              Piezas pensadas para curar, usar todos los días y conservar por
              años.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar productos por categoría"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#2D4F38] text-[#FAF8F5] shadow-sm"
                      : "bg-white text-[#4A524D] border border-[#DDD4C7] hover:border-[#2D4F38] hover:text-[#1F2421]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grilla de productos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const isAdded = recentlyAddedId === product.id;

            return (
              <article
                key={product.id}
                className="group rounded-3xl bg-[#FAF8F5] border border-[#E6DFD5] overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                {/* Portada visual de la tarjeta */}
                <div
                  className={`relative h-48 bg-gradient-to-br ${TONE_STYLES[product.tone]} flex items-center justify-center p-6 overflow-hidden`}
                >
                  {product.badge && (
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FAF8F5]/95 text-[#1F2421] text-[11px] font-semibold tracking-wide shadow-sm">
                      {product.badge}
                    </span>
                  )}

                  <span className="absolute top-4 right-4 text-[11px] uppercase tracking-widest opacity-80 font-medium">
                    {product.category}
                  </span>

                  <div className="w-20 h-20 rounded-full bg-white/15 border border-white/25 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    <ProductGlyph icon={product.icon} />
                  </div>
                </div>

                {/* Contenido y precio */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-medium text-[#8F4F2E] mb-1.5">
                    {product.details}
                  </p>
                  <h3 className="font-editorial text-xl font-semibold text-[#1F2421] mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-[#555E58] leading-relaxed flex-1">
                    {product.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#E6DFD5] flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#6B736E]">
                        Contado
                      </p>
                      <p className="font-editorial text-2xl font-semibold text-[#1F2421]">
                        {formatPrice(product.price)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handlePreviewAdd(product.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        isAdded
                          ? "bg-[#B86B43] text-[#FAF8F5]"
                          : "bg-[#2D4F38] hover:bg-[#233E2C] text-[#FAF8F5]"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Agregado
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          Agregar
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}