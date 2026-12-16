"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Gift, Plus } from "lucide-react";
import { useCart } from "@/components/CartContext";
import ProductMedia from "@/components/ProductMedia";
import {
  CATEGORIES,
  PRODUCTS,
  formatPrice,
  getCategorySlug,
  getDiscountPercent,
  getInstallmentPrice,
  getTransferPrice,
  type Product,
  type ProductCategory,
} from "@/data/products";

type SortOption = "relevancia" | "menor-precio" | "mayor-precio";

interface CatalogBrowserProps {
  activeCategory: "Todos" | ProductCategory;
}

export default function CatalogBrowser({
  activeCategory,
}: CatalogBrowserProps) {
  const { addItem } = useCart();
  const [sortBy, setSortBy] = useState<SortOption>("relevancia");
  const [addedId, setAddedId] = useState<string | null>(null);

  const visibleProducts = useMemo(() => {
    const base =
      activeCategory === "Todos"
        ? [...PRODUCTS]
        : PRODUCTS.filter((product) => product.category === activeCategory);

    if (sortBy === "menor-precio") {
      return base.sort((a, b) => a.price - b.price);
    }
    if (sortBy === "mayor-precio") {
      return base.sort((a, b) => b.price - a.price);
    }
    return base;
  }, [activeCategory, sortBy]);

  const handleQuickAdd = (product: Product) => {
    const defaultVariant = [
      product.colors?.[0],
      product.sizes?.[0] ? `Tam. ${product.sizes[0]}` : undefined,
    ]
      .filter(Boolean)
      .join(" · ");

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      tone: product.tone,
      laminaNumber: product.laminaNumber,
      variant: defaultVariant || undefined,
      note: product.giftNote,
    });

    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section className="bg-[#F3ECDF] py-10 sm:py-16 px-5 sm:px-8 min-h-[70vh]">
      <div className="max-w-6xl mx-auto">
        {/* Migas de pan */}
        <nav
          aria-label="Ubicación actual"
          className="text-xs text-[#6B655C] flex items-center gap-2 mb-5"
        >
          <Link href="/" className="hover:text-[#0F0F0F] transition-colors">
            Inicio
          </Link>
          <span>/</span>
          {activeCategory === "Todos" ? (
            <span className="text-[#0F0F0F] font-semibold">Productos</span>
          ) : (
            <>
              <Link
                href="/productos"
                className="hover:text-[#0F0F0F] transition-colors"
              >
                Productos
              </Link>
              <span>/</span>
              <span className="text-[#0F0F0F] font-semibold">
                {activeCategory}
              </span>
            </>
          )}
        </nav>

        {/* Encabezado y ordenamiento */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DDD3C2]">
          <div>
            <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#0F0F0F]">
              {activeCategory === "Todos"
                ? "Todos los productos"
                : activeCategory}
            </h1>
            <p className="text-sm text-[#4A4640] mt-1.5">
              {visibleProducts.length}{" "}
              {visibleProducts.length === 1
                ? "producto disponible"
                : "productos disponibles"}{" "}
              · 10% OFF transferencia · 3 cuotas sin interés
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <label
              htmlFor="catalog-sort"
              className="text-xs font-semibold text-[#57524B]"
            >
              Ordenar:
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3.5 py-2 rounded-full bg-[#FAF6EE] border border-[#D4C9B6] text-xs font-semibold text-[#0F0F0F] focus:outline-none focus:border-[#0F0F0F] cursor-pointer"
            >
              <option value="relevancia">Destacados</option>
              <option value="menor-precio">Menor precio</option>
              <option value="mayor-precio">Mayor precio</option>
            </select>
          </div>
        </div>

        {/* Barra de categorías con rutas reales */}
        <div className="flex flex-wrap gap-2 py-6">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const href =
              category === "Todos"
                ? "/productos"
                : `/productos/${getCategorySlug(category)}`;

            return (
              <Link
                key={category}
                href={href}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#0F0F0F] text-[#F3ECDF] shadow-sm"
                    : "bg-[#FAF6EE] text-[#3B3732] border border-[#D4C9B6] hover:border-[#0F0F0F] hover:text-[#0F0F0F]"
                }`}
              >
                {category}
              </Link>
            );
          })}
        </div>

        {/* Grilla comercial */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-2">
          {visibleProducts.map((product) => {
            const discount = getDiscountPercent(
              product.price,
              product.compareAtPrice
            );
            const transfer = getTransferPrice(product.price);
            const installment = getInstallmentPrice(product.price);
            const isAdded = addedId === product.id;

            return (
              <article
                key={product.id}
                className="group rounded-2xl bg-[#FAF6EE] border border-[#D8CEBC] overflow-hidden flex flex-col hover:shadow-xl transition-all"
              >
                <Link
                  href={`/producto/${product.id}`}
                  className="relative h-64 block"
                >
                  <div className="absolute top-3.5 left-3.5 z-10 flex flex-wrap gap-1.5">
                    {discount && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#6E1F2B] text-[#F3ECDF] text-[11px] font-bold uppercase tracking-wider shadow-sm">
                        {discount}% OFF
                      </span>
                    )}
                    {product.badge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F3ECDF] text-[#0F0F0F] text-[11px] font-bold shadow-sm">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  <ProductMedia product={product} compact />
                </Link>

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-[#8A5A2B] font-semibold">
                    <span>{product.category}</span>
                    {product.stock && product.stock <= 4 && (
                      <span className="text-[#6E1F2B] normal-case tracking-normal">
                        Últimas {product.stock} u.
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/producto/${product.id}`}
                    className="font-editorial text-xl font-semibold text-[#0F0F0F] hover:text-[#6E1F2B] transition-colors mt-1 leading-snug"
                  >
                    {product.name}
                  </Link>

                  <p className="text-xs text-[#6B655C] mt-1">
                    {product.materialLabel}
                  </p>

                  {product.giftNote && (
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B7348] mt-2">
                      <Gift className="w-3.5 h-3.5 shrink-0" />
                      {product.giftNote}
                    </p>
                  )}

                  {/* Variantes disponibles (resumen) */}
                  {(product.colors || product.sizes) && (
                    <p className="text-[11px] text-[#57524B] mt-3">
                      {product.colors && `Colores: ${product.colors.join(", ")}`}
                      {product.colors && product.sizes ? " · " : ""}
                      {product.sizes && `Tamaños: ${product.sizes.join(" / ")}`}
                    </p>
                  )}

                  <div className="mt-auto pt-4 space-y-0.5">
                    {product.compareAtPrice && (
                      <p className="text-xs text-[#7D766B] line-through">
                        {formatPrice(product.compareAtPrice)}
                      </p>
                    )}
                    <p className="font-editorial text-2xl font-semibold text-[#0F0F0F]">
                      {formatPrice(product.price)}
                    </p>
                    <p className="text-xs font-semibold text-[#6E1F2B]">
                      {formatPrice(transfer)} con 10% OFF transferencia
                    </p>
                    <p className="text-xs text-[#4A4640]">
                      3 × {formatPrice(installment)} sin interés
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-[#E0D6C4] flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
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

                    <Link
                      href={`/producto/${product.id}`}
                      className="py-2.5 px-4 rounded-full border border-[#D4C9B6] hover:border-[#0F0F0F] text-xs font-semibold text-[#2A2723] transition-colors"
                    >
                      Elegir opciones
                    </Link>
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