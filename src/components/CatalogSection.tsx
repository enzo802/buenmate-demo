"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { useCart } from "@/components/CartContext";
import ProductArtwork from "@/components/ProductArtwork";
import {
  CATEGORIES,
  PRODUCTS,
  formatPrice,
  getInstallmentPrice,
  getTransferPrice,
  type Product,
  type ProductCategory,
} from "@/data/products";

interface CatalogSectionProps {
  selectedCategory: "Todos" | ProductCategory;
  onSelectCategory: (category: "Todos" | ProductCategory) => void;
}

export default function CatalogSection({
  selectedCategory,
  onSelectCategory,
}: CatalogSectionProps) {
  const { addItem } = useCart();
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, string>
  >({});

  const filteredProducts =
    selectedCategory === "Todos"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === selectedCategory);

  const getActiveVariant = (product: Product) =>
    selectedVariants[product.id] ?? product.variants?.[0];

  const handleSelectVariant = (productId: string, variant: string) => {
    setSelectedVariants((prev) => ({ ...prev, [productId]: variant }));
  };

  const handleAddToCart = (product: Product) => {
    const variant = getActiveVariant(product);
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      tone: product.tone,
      laminaNumber: product.laminaNumber,
      variant,
    });

    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) =>
        current === product.id ? null : current
      );
    }, 1200);
  };

  return (
    <section
      id="catalogo"
      className="border-t border-[#DFD5C3] bg-[#EAE1D0]/65 py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Encabezado y filtros */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B97A3E]">
              Láminas del catálogo
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold leading-[1.08] text-[#0F0F0F]">
              Piezas en cuero, bordó y alpaca.
            </h2>
            <p className="text-sm sm:text-base text-[#4A4640]">
              Elegí el color de cuero y sumá al carrito. Todos los productos
              tienen{" "}
              <span className="font-semibold text-[#0F0F0F]">
                10% OFF por transferencia
              </span>{" "}
              y 3 cuotas sin interés.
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
                  onClick={() => onSelectCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#0F0F0F] text-[#F3ECDF] shadow-sm"
                      : "bg-[#FAF6EE] text-[#3B3732] border border-[#D4C9B6] hover:border-[#0F0F0F] hover:text-[#0F0F0F]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grilla asimétrica con protagonista */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const isAdded = recentlyAddedId === product.id;
            const activeVariant = getActiveVariant(product);
            const installment = getInstallmentPrice(product.price);
            const transfer = getTransferPrice(product.price);

            const isFeaturedWide =
              selectedCategory === "Todos" && product.layout === "featured";
            const isClosingWide =
              selectedCategory === "Todos" && product.layout === "wide";

            if (isFeaturedWide || isClosingWide) {
              return (
                <article
                  key={product.id}
                  className={`group rounded-3xl bg-[#FAF6EE] border border-[#D8CEBC] overflow-hidden grid grid-cols-1 md:grid-cols-12 transition-all duration-300 hover:shadow-xl ${
                    isFeaturedWide
                      ? "md:col-span-2 lg:col-span-2"
                      : "md:col-span-2 lg:col-span-3"
                  }`}
                >
                  {/* Lámina izquierda */}
                  <div
                    className={`relative min-h-[260px] ${
                      isClosingWide ? "md:col-span-5" : "md:col-span-6"
                    }`}
                  >
                    {product.badge && (
                      <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#B97A3E] text-[#0F0F0F] text-[11px] font-bold uppercase tracking-wider shadow-sm">
                        {product.badge}
                      </span>
                    )}
                    <ProductArtwork
                      artwork={product.artwork}
                      tone={product.tone}
                      laminaNumber={product.laminaNumber}
                    />
                  </div>

                  {/* Detalle derecha */}
                  <div
                    className={`p-6 sm:p-8 flex flex-col justify-between ${
                      isClosingWide ? "md:col-span-7" : "md:col-span-6"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#6E1F2B] font-semibold">
                        <span>{product.category}</span>
                        <span>Lámina Nº {product.laminaNumber}</span>
                      </div>

                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F0F0F]">
                        {product.name}
                      </h3>

                      <p className="text-xs font-semibold text-[#8A5A2B]">
                        {product.materialLabel}
                      </p>

                      <p className="text-sm sm:text-base text-[#4A4640] leading-relaxed">
                        {product.description}
                      </p>

                      {product.variants && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {product.variants.map((variant) => {
                            const selected = activeVariant === variant;
                            return (
                              <button
                                key={variant}
                                type="button"
                                onClick={() =>
                                  handleSelectVariant(product.id, variant)
                                }
                                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                                  selected
                                    ? "bg-[#0F0F0F] text-[#F3ECDF] border-[#0F0F0F]"
                                    : "bg-[#EDE4D3] text-[#2A2723] border-transparent hover:border-[#B97A3E]"
                                }`}
                              >
                                {variant}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#E0D6C4] flex flex-wrap items-end justify-between gap-4">
                      <div className="space-y-1">
                        <p className="font-editorial text-3xl font-semibold text-[#0F0F0F]">
                          {formatPrice(product.price)}
                        </p>
                        <p className="text-xs font-semibold text-[#6E1F2B]">
                          {formatPrice(transfer)} con 10% OFF transferencia
                        </p>
                        <p className="text-xs text-[#4A4640]">
                          3 × {formatPrice(installment)} sin interés
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                          isAdded
                            ? "bg-[#6E1F2B] text-[#F3ECDF]"
                            : "bg-[#0F0F0F] hover:bg-[#262626] text-[#F3ECDF]"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4 text-[#B97A3E]" />
                            Agregado
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4 text-[#B97A3E]" />
                            Agregar al carrito
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <StandardProductCard
                key={product.id}
                product={product}
                activeVariant={activeVariant}
                onSelectVariant={(variant) =>
                  handleSelectVariant(product.id, variant)
                }
                isAdded={isAdded}
                onAdd={() => handleAddToCart(product)}
              />
            );
          })}
        </div>

        <p className="mt-10 text-center text-xs text-[#6B655C]">
          Precios y disponibilidad de referencia para demo · Grabado láser
          disponible con boceto previo por WhatsApp.
        </p>
      </div>
    </section>
  );
}

function StandardProductCard({
  product,
  activeVariant,
  onSelectVariant,
  isAdded,
  onAdd,
}: {
  product: Product;
  activeVariant?: string;
  onSelectVariant: (variant: string) => void;
  isAdded: boolean;
  onAdd: () => void;
}) {
  const installment = getInstallmentPrice(product.price);
  const transfer = getTransferPrice(product.price);

  return (
    <article className="group rounded-3xl bg-[#FAF6EE] border border-[#D8CEBC] overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5">
      {/* Portada ilustrada */}
      <div className="relative h-56">
        {product.badge && (
          <span className="absolute top-3.5 left-3.5 z-10 px-3 py-1 rounded-full bg-[#F3ECDF] text-[#0F0F0F] text-[11px] font-bold tracking-wide shadow-sm">
            {product.badge}
          </span>
        )}
        <span className="absolute top-3.5 right-3.5 z-10 text-[10px] uppercase tracking-[0.18em] text-[#C8C4BA] font-semibold">
          {product.category}
        </span>

        <ProductArtwork
          artwork={product.artwork}
          tone={product.tone}
          laminaNumber={product.laminaNumber}
          compact
        />
      </div>

      {/* Contenido */}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-xs font-semibold text-[#8A5A2B] mb-1.5">
          {product.materialLabel}
        </p>
        <h3 className="font-editorial text-xl font-semibold text-[#0F0F0F] mb-2">
          {product.name}
        </h3>
        <p className="text-sm text-[#4A4640] leading-relaxed flex-1">
          {product.description}
        </p>

        {product.variants && (
          <div className="flex flex-wrap gap-1.5 mt-4">
            {product.variants.map((variant) => {
              const selected = activeVariant === variant;
              return (
                <button
                  key={variant}
                  type="button"
                  onClick={() => onSelectVariant(variant)}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer border ${
                    selected
                      ? "bg-[#0F0F0F] text-[#F3ECDF] border-[#0F0F0F]"
                      : "bg-[#EDE4D3] text-[#2A2723] border-transparent hover:border-[#B97A3E]"
                  }`}
                >
                  {variant}
                </button>
              );
            })}
          </div>
        )}

        {/* Precio con cuotas y transferencia */}
        <div className="mt-5 pt-4 border-t border-[#E0D6C4] flex items-end justify-between gap-3">
          <div className="space-y-0.5">
            <p className="font-editorial text-2xl font-semibold text-[#0F0F0F]">
              {formatPrice(product.price)}
            </p>
            <p className="text-[11px] font-semibold text-[#6E1F2B]">
              {formatPrice(transfer)} transf. (-10%)
            </p>
            <p className="text-[11px] text-[#4A4640]">
              3 × {formatPrice(installment)} s/i
            </p>
          </div>

          <button
            type="button"
            onClick={onAdd}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
              isAdded
                ? "bg-[#6E1F2B] text-[#F3ECDF]"
                : "bg-[#0F0F0F] hover:bg-[#262626] text-[#F3ECDF]"
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#B97A3E]" />
                Agregado
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 text-[#B97A3E]" />
                Agregar
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}