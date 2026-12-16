"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Gift,
  MapPin,
  MessageCircle,
  PenTool,
  Plus,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useCart } from "@/components/CartContext";
import ProductMedia from "@/components/ProductMedia";
import {
  formatPrice,
  getCategorySlug,
  getDiscountPercent,
  getInstallmentPrice,
  getTransferPrice,
  type Product,
} from "@/data/products";
import { STORE } from "@/data/store";

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const { addItem, openCart } = useCart();

  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product.colors?.[0]
  );
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product.sizes?.[0]
  );
  const [selectedExtra, setSelectedExtra] = useState<string | undefined>(
    product.extras?.[0]
  );
  const [added, setAdded] = useState(false);

  const discount = getDiscountPercent(product.price, product.compareAtPrice);
  const transfer = getTransferPrice(product.price);
  const installment = getInstallmentPrice(product.price);
  const categorySlug = getCategorySlug(product.category);
  const canEngrave =
    product.category === "Imperiales" ||
    product.category === "Camioneros" ||
    product.category === "Torpedos" ||
    product.category === "Bombillas";

  const variantSummary = [
    selectedColor,
    selectedSize ? `Tam. ${selectedSize}` : undefined,
  ]
    .filter(Boolean)
    .join(" · ");

  const noteSummary = [
    selectedExtra &&
    selectedExtra !== "Sin grabado" &&
    selectedExtra !== "Sin bombilla"
      ? selectedExtra
      : undefined,
    product.giftNote,
  ]
    .filter(Boolean)
    .join(" · ");

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      tone: product.tone,
      laminaNumber: product.laminaNumber,
      variant: variantSummary || undefined,
      note: noteSummary || undefined,
    });

    setAdded(true);
    openCart();
    window.setTimeout(() => setAdded(false), 1400);
  };

  const handleAskWhatsApp = () => {
    const lines = [
      `Hola Buen Mate! Quiero consultar por *${product.name}* (${formatPrice(
        product.price
      )}):`,
      ...(variantSummary ? [`• Opción elegida: ${variantSummary}`] : []),
      ...(noteSummary ? [`• Detalle: ${noteSummary}`] : []),
    ];

    const url = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-[#F3ECDF] py-8 sm:py-14 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Migas de pan y volver */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
          <nav
            aria-label="Ubicación actual"
            className="text-xs text-[#6B655C] flex flex-wrap items-center gap-2"
          >
            <Link href="/" className="hover:text-[#0F0F0F] transition-colors">
              Inicio
            </Link>
            <span>/</span>
            <Link
              href="/productos"
              className="hover:text-[#0F0F0F] transition-colors"
            >
              Productos
            </Link>
            <span>/</span>
            <Link
              href={`/productos/${categorySlug}`}
              className="hover:text-[#0F0F0F] transition-colors"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-[#0F0F0F] font-semibold">{product.name}</span>
          </nav>

          <Link
            href={`/productos/${categorySlug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A4640] hover:text-[#0F0F0F] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver a {product.category}
          </Link>
        </div>

        {/* Ficha principal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Columna izquierda: Imagen / Lámina grande */}
          <div className="lg:col-span-6 space-y-4">
            <div className="group relative rounded-3xl overflow-hidden border border-[#D8CEBC] bg-[#141414] aspect-square sm:aspect-[4/3] lg:aspect-square shadow-xl">
              <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
                {discount && (
                  <span className="px-3 py-1 rounded-full bg-[#6E1F2B] text-[#F3ECDF] text-xs font-bold uppercase tracking-wider shadow-sm">
                    {discount}% OFF
                  </span>
                )}
                {product.badge && (
                  <span className="px-3 py-1 rounded-full bg-[#F3ECDF] text-[#0F0F0F] text-xs font-bold shadow-sm">
                    {product.badge}
                  </span>
                )}
              </div>

              <ProductMedia product={product} />
            </div>

            {canEngrave && (
              <Link
                href="/personalizar"
                className="flex items-center justify-between gap-3 rounded-2xl bg-[#0F0F0F] text-[#F3ECDF] border border-[#B97A3E]/35 px-5 py-4 hover:border-[#B97A3E] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <PenTool className="w-5 h-5 text-[#B97A3E] shrink-0" />
                  <div>
                    <p className="text-sm font-semibold">
                      ¿Querés sumarle grabado láser?
                    </p>
                    <p className="text-xs text-[#C8C4BA]">
                      Probá cómo queda tu texto en la virola o bombilla antes de
                      encargarlo.
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#B97A3E] shrink-0">
                  Probar →
                </span>
              </Link>
            )}
          </div>

          {/* Columna derecha: Detalle y compra */}
          <div className="lg:col-span-6 rounded-3xl bg-[#FAF6EE] border border-[#DDD3C2] p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A5A2B]">
                {product.category}
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F0F0F] leading-tight">
                {product.name}
              </h1>
              <p className="text-xs font-semibold text-[#57524B]">
                {product.materialLabel}
              </p>

              {product.giftNote && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#E8EFE2] text-[#35462B] text-xs font-semibold mt-1">
                  <Gift className="w-4 h-4 shrink-0" />
                  {product.giftNote}
                </div>
              )}
            </div>

            {/* Bloque de precios */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#F3ECDF] border border-[#E2D8C7] space-y-1.5">
              {product.compareAtPrice && (
                <p className="text-sm text-[#7D766B] line-through">
                  {formatPrice(product.compareAtPrice)}
                </p>
              )}
              <div className="flex flex-wrap items-baseline gap-3">
                <p className="font-editorial text-4xl font-semibold text-[#0F0F0F]">
                  {formatPrice(product.price)}
                </p>
                {discount && (
                  <span className="text-xs font-bold text-[#6E1F2B]">
                    Ahorrás {formatPrice(product.compareAtPrice! - product.price)}
                  </span>
                )}
              </div>
              <p className="text-sm font-semibold text-[#6E1F2B]">
                {formatPrice(transfer)} pagando por transferencia (10% OFF)
              </p>
              <p className="text-xs text-[#4A4640]">
                Hasta 3 cuotas sin interés de {formatPrice(installment)} con
                todas las tarjetas
              </p>
            </div>

            {product.stock && product.stock <= 5 && (
              <p className="text-xs font-semibold text-[#6E1F2B]">
                ¡Solo quedan {product.stock} en stock!
              </p>
            )}

            {/* Selectores de variantes */}
            <div className="space-y-4">
              {product.colors && product.colors.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#57524B]">
                    Color:{" "}
                    <span className="text-[#0F0F0F]">{selectedColor}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => {
                      const active = selectedColor === color;
                      return (
                        <button
                          key={color}
                          type="button"
                          onClick={() => setSelectedColor(color)}
                          className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#0F0F0F] text-[#F3ECDF] border-[#0F0F0F]"
                              : "bg-[#F3ECDF] text-[#2A2723] border-[#D4C9B6] hover:border-[#0F0F0F]"
                          }`}
                        >
                          {color}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {product.sizes && product.sizes.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#57524B]">
                    Tamaño:{" "}
                    <span className="text-[#0F0F0F]">{selectedSize}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#6E1F2B] text-[#F3ECDF] border-[#6E1F2B]"
                              : "bg-[#F3ECDF] text-[#2A2723] border-[#D4C9B6] hover:border-[#6E1F2B]"
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {product.extras && product.extras.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#57524B]">
                    Extras:{" "}
                    <span className="text-[#0F0F0F]">{selectedExtra}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.extras.map((extra) => {
                      const active = selectedExtra === extra;
                      return (
                        <button
                          key={extra}
                          type="button"
                          onClick={() => setSelectedExtra(extra)}
                          className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#B97A3E] text-[#0F0F0F] border-[#B97A3E]"
                              : "bg-[#F3ECDF] text-[#2A2723] border-[#D4C9B6] hover:border-[#B97A3E]"
                          }`}
                        >
                          {extra}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Botones de compra */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 py-3.5 px-6 rounded-full bg-[#0F0F0F] hover:bg-[#242424] text-[#F3ECDF] text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4 text-[#B97A3E]" />
                    Sumado al carrito
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 text-[#B97A3E]" />
                    Agregar al carrito
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleAskWhatsApp}
                className="py-3.5 px-5 rounded-full border border-[#0F0F0F] hover:bg-[#0F0F0F] hover:text-[#F3ECDF] text-[#0F0F0F] text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                Consultar
              </button>
            </div>

            {/* Descripción */}
            <div className="pt-5 border-t border-[#E0D6C4] space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#57524B]">
                Descripción
              </p>
              <p className="text-sm text-[#3F3B36] leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Confianza real del negocio */}
            <div className="pt-5 border-t border-[#E0D6C4] space-y-3 text-xs text-[#4A4640]">
              <p className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#6E1F2B] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#0F0F0F]">
                    Garantía de 365 días:
                  </strong>{" "}
                  revisamos cada mate antes de despachar; si no quedás conforme,
                  te reintegramos el 100%.
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-[#6E1F2B] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#0F0F0F]">
                    Despacho en 24 a 48 h:
                  </strong>{" "}
                  envíos a todo el país (gratis desde $80.000).
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#6E1F2B] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#0F0F0F]">Retiro sin cargo</strong>{" "}
                  en Alta Gracia (Prudencio Bustos 34) y Nueva Córdoba (Buenos
                  Aires 415).
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Productos relacionados */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#DDD3C2]">
            <div className="flex items-end justify-between gap-4 mb-6">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F0F0F]">
                También te puede interesar
              </h2>
              <Link
                href="/productos"
                className="text-xs sm:text-sm font-semibold text-[#6E1F2B] hover:text-[#0F0F0F]"
              >
                Ver todo →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((item) => {
                const itemDiscount = getDiscountPercent(
                  item.price,
                  item.compareAtPrice
                );
                return (
                  <Link
                    key={item.id}
                    href={`/producto/${item.id}`}
                    className="group rounded-2xl bg-[#FAF6EE] border border-[#D8CEBC] overflow-hidden flex flex-col hover:shadow-lg transition-all"
                  >
                    <div className="relative h-48">
                      {itemDiscount && (
                        <span className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full bg-[#6E1F2B] text-[#F3ECDF] text-[10px] font-bold uppercase">
                          {itemDiscount}% OFF
                        </span>
                      )}
                      <ProductMedia product={item} compact />
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <p className="text-[11px] uppercase tracking-wider text-[#8A5A2B] font-semibold">
                        {item.category}
                      </p>
                      <p className="font-editorial text-lg font-semibold text-[#0F0F0F] group-hover:text-[#6E1F2B] transition-colors mt-0.5 leading-snug">
                        {item.name}
                      </p>
                      <p className="font-editorial text-xl font-semibold text-[#0F0F0F] mt-auto pt-3">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}