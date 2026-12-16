"use client";

import { useEffect, useState } from "react";
import { STORE } from "@/data/store";
import {
  ArrowRight,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useCart } from "@/components/CartContext";
import {
  formatPrice,
  getInstallmentPrice,
  getTransferPrice,
  type ProductMaterialTone,
} from "@/data/products";

const FREE_SHIPPING_THRESHOLD = STORE.freeShippingFrom;
const WHATSAPP_NUMBER = STORE.whatsapp;

type PaymentMethod = "transferencia" | "cuotas";
type DeliveryMethod = "envio" | "altagracia" | "nuevacordoba";

const TONE_SWATCH: Record<ProductMaterialTone, string> = {
  bordo: "bg-[#6E1F2B] border-[#B97A3E]/50",
  negro: "bg-[#141414] border-[#C8C4BA]/40",
  alpaca: "bg-[#C8C4BA] border-[#0F0F0F]/20",
  caramelo: "bg-[#B97A3E] border-[#F3ECDF]/40",
  yerba: "bg-[#5B7348] border-[#F3ECDF]/30",
};

export function CartTriggerButton() {
  const { totalItems, openCart } = useCart();

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={`Abrir carrito (${totalItems} productos)`}
      className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#C8C4BA]/30 bg-[#1A1A1A] hover:border-[#B97A3E] text-sm font-medium text-[#F3ECDF] transition-colors cursor-pointer"
    >
      <ShoppingBag className="w-4 h-4 text-[#B97A3E]" />
      <span className="hidden sm:inline">Carrito</span>
      <span
        className={`min-w-5 h-5 px-1.5 rounded-full text-xs flex items-center justify-center font-semibold transition-colors ${
          totalItems > 0
            ? "bg-[#B97A3E] text-[#0F0F0F]"
            : "bg-[#6E1F2B] text-[#F3ECDF]"
        }`}
      >
        {totalItems}
      </span>
    </button>
  );
}

export default function CartDrawer() {
  const {
    items,
    isOpen,
    totalItems,
    subtotal,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("transferencia");
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("envio");

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const missingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const freeShippingReached = subtotal >= FREE_SHIPPING_THRESHOLD;
  const progressPercent = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const transferTotal = getTransferPrice(subtotal);
  const installmentValue = getInstallmentPrice(subtotal);
  const finalAmount =
    paymentMethod === "transferencia" ? transferTotal : subtotal;

  const deliveryLabels: Record<DeliveryMethod, string> = {
    envio: freeShippingReached
      ? "Envío a domicilio (GRATIS alcanzado)"
      : "Envío a domicilio",
    altagracia: "Retiro en local Alta Gracia",
    nuevacordoba: "Retiro en local Nueva Córdoba",
  };

  const handleCheckoutWhatsApp = () => {
    const lines = [
      "Hola Buen Mate! Quiero hacer este pedido desde la web:",
      "",
      ...items.map((item) => {
        const variantPart = item.variant ? ` (${item.variant})` : "";
        const line = `• ${item.quantity}x ${item.name}${variantPart} — ${formatPrice(
          item.price * item.quantity
        )}`;
        return item.note ? `${line}\n   Detalle: ${item.note}` : line;
      }),
      "",
      `Entrega: ${deliveryLabels[deliveryMethod]}`,
      paymentMethod === "transferencia"
        ? `Pago: Transferencia (10% OFF) — Total ${formatPrice(transferTotal)}`
        : `Pago: 3 cuotas sin interés de ${formatPrice(
            installmentValue
          )} — Total ${formatPrice(subtotal)}`,
    ];

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleJumpToCatalog = () => {
    closeCart();
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compras"
    >
      {/* Fondo oscuro translúcido */}
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-black/65 backdrop-blur-[2px]"
      />

      {/* Panel lateral */}
      <aside className="relative z-10 w-full max-w-md bg-[#F3ECDF] text-[#141414] h-full shadow-2xl flex flex-col border-l border-[#C8C4BA]/30">
        {/* Encabezado negro de marca */}
        <div className="bg-[#0F0F0F] text-[#F3ECDF] px-6 py-5 flex items-center justify-between border-b border-[#B97A3E]/30">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-[#B97A3E]" />
            <div>
              <h2 className="font-editorial text-xl font-semibold leading-none">
                Tu pedido
              </h2>
              <p className="text-xs text-[#C8C4BA] mt-1">
                {totalItems === 0
                  ? "Todavía sin piezas"
                  : `${totalItems} ${totalItems === 1 ? "pieza" : "piezas"} seleccionadas`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Cerrar carrito"
            className="w-9 h-9 rounded-full border border-[#C8C4BA]/25 hover:border-[#B97A3E] flex items-center justify-center text-[#F3ECDF] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Barra de envío gratis ($80.000) */}
        <div className="bg-[#FAF6EE] px-6 py-3.5 border-b border-[#DDD3C2] space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="flex items-center gap-2 font-medium text-[#1F1D1A]">
              <Truck
                className={`w-4 h-4 shrink-0 ${
                  freeShippingReached ? "text-[#5B7348]" : "text-[#B97A3E]"
                }`}
              />
              {freeShippingReached ? (
                <span className="text-[#3E5230] font-semibold">
                  ¡Alcanzaste el envío gratis a todo el país!
                </span>
              ) : (
                <span>
                  Te faltan{" "}
                  <strong className="text-[#6E1F2B]">
                    {formatPrice(missingForFreeShipping)}
                  </strong>{" "}
                  para envío gratis
                </span>
              )}
            </span>
            <span className="text-[11px] font-semibold text-[#6B655C] shrink-0">
              {progressPercent}%
            </span>
          </div>

          <div className="h-1.5 w-full rounded-full bg-[#E5DCCB] overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                freeShippingReached ? "bg-[#5B7348]" : "bg-[#B97A3E]"
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Contenido principal */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-8 py-12 space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#0F0F0F] text-[#B97A3E] flex items-center justify-center border border-[#B97A3E]/40">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <p className="font-editorial text-2xl font-semibold text-[#0F0F0F]">
                El mate todavía está vacío.
              </p>
              <p className="text-sm text-[#57524B] leading-relaxed max-w-xs">
                Elegí tus piezas en el catálogo para calcular el 10% OFF por
                transferencia, las 3 cuotas sin interés y el envío gratis desde{" "}
                {formatPrice(FREE_SHIPPING_THRESHOLD)}.
              </p>
            </div>
            <button
              type="button"
              onClick={handleJumpToCatalog}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F0F0F] hover:bg-[#242424] text-[#F3ECDF] text-sm font-semibold transition-colors cursor-pointer"
            >
              Explorar láminas
              <ArrowRight className="w-4 h-4 text-[#B97A3E]" />
            </button>
          </div>
        ) : (
          <>
            {/* Lista de ítems */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="rounded-2xl bg-[#FAF6EE] border border-[#DDD3C2] p-4 flex gap-3.5"
                >
                  {/* Mini ficha de lámina/material */}
                  <div
                    className={`w-12 h-14 rounded-xl border shrink-0 flex flex-col items-center justify-center ${TONE_SWATCH[item.tone]}`}
                  >
                    <span
                      className={`text-[9px] uppercase tracking-wider font-semibold ${
                        item.tone === "alpaca"
                          ? "text-[#141414]"
                          : "text-[#F3ECDF]/80"
                      }`}
                    >
                      Nº {item.laminaNumber}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-editorial text-base font-semibold text-[#0F0F0F] leading-snug">
                          {item.name}
                        </h3>
                        {item.variant && (
                          <p className="text-xs font-medium text-[#8A5A2B] mt-0.5">
                            Variante: {item.variant}
                          </p>
                        )}
                        {item.note && (
                          <p className="text-xs text-[#6E1F2B] mt-0.5">
                            {item.note}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Quitar ${item.name}`}
                        className="text-[#8A8378] hover:text-[#6E1F2B] p-1 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-full border border-[#D4C9B6] bg-[#F3ECDF]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, -1)}
                          aria-label="Restar una unidad"
                          className="w-7 h-7 flex items-center justify-center text-[#0F0F0F] hover:text-[#6E1F2B] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold text-[#0F0F0F]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, 1)}
                          aria-label="Sumar una unidad"
                          className="w-7 h-7 flex items-center justify-center text-[#0F0F0F] hover:text-[#6E1F2B] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="font-editorial text-lg font-semibold text-[#0F0F0F]">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={clearCart}
                className="text-xs text-[#7A7368] hover:text-[#6E1F2B] underline underline-offset-4 cursor-pointer"
              >
                Vaciar carrito
              </button>
            </div>

            {/* Resumen, pago, retiro y botón WhatsApp */}
            <div className="bg-[#FAF6EE] border-t border-[#DDD3C2] px-6 py-5 space-y-4">
              {/* Selector de entrega */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B655C] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#B97A3E]" />
                  Entrega o retiro
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      ["envio", "Envío"],
                      ["altagracia", "Alta Gracia"],
                      ["nuevacordoba", "Nueva Cba"],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setDeliveryMethod(value)}
                      className={`py-2 px-2 rounded-xl text-[11px] font-semibold border transition-colors cursor-pointer ${
                        deliveryMethod === value
                          ? "bg-[#0F0F0F] text-[#F3ECDF] border-[#0F0F0F]"
                          : "bg-[#F3ECDF] text-[#3B3732] border-[#D4C9B6] hover:border-[#0F0F0F]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selector de pago */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("transferencia")}
                  className={`p-2.5 rounded-xl text-left border transition-colors cursor-pointer ${
                    paymentMethod === "transferencia"
                      ? "bg-[#6E1F2B] text-[#F3ECDF] border-[#6E1F2B]"
                      : "bg-[#F3ECDF] text-[#2A2723] border-[#D4C9B6] hover:border-[#6E1F2B]"
                  }`}
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider">
                    Transferencia
                  </p>
                  <p
                    className={`text-xs mt-0.5 ${
                      paymentMethod === "transferencia"
                        ? "text-[#F3ECDF]/90"
                        : "text-[#6E1F2B] font-semibold"
                    }`}
                  >
                    10% OFF · {formatPrice(transferTotal)}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("cuotas")}
                  className={`p-2.5 rounded-xl text-left border transition-colors cursor-pointer ${
                    paymentMethod === "cuotas"
                      ? "bg-[#0F0F0F] text-[#F3ECDF] border-[#0F0F0F]"
                      : "bg-[#F3ECDF] text-[#2A2723] border-[#D4C9B6] hover:border-[#0F0F0F]"
                  }`}
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider">
                    3 cuotas s/i
                  </p>
                  <p
                    className={`text-xs mt-0.5 ${
                      paymentMethod === "cuotas"
                        ? "text-[#C8C4BA]"
                        : "text-[#4A4640]"
                    }`}
                  >
                    3 × {formatPrice(installmentValue)}
                  </p>
                </button>
              </div>

              {/* Total final */}
              <div className="flex items-baseline justify-between pt-2 border-t border-[#E0D6C4]">
                <div>
                  <p className="text-xs text-[#57524B]">
                    {paymentMethod === "transferencia"
                      ? "Total con 10% OFF"
                      : "Total en 3 cuotas sin interés"}
                  </p>
                  {paymentMethod === "transferencia" && (
                    <p className="text-[11px] text-[#5B7348] font-semibold">
                      Ahorrás {formatPrice(subtotal - transferTotal)}
                    </p>
                  )}
                </div>
                <p className="font-editorial text-2xl font-semibold text-[#0F0F0F]">
                  {formatPrice(finalAmount)}
                </p>
              </div>

              {/* CTA WhatsApp */}
              <button
                type="button"
                onClick={handleCheckoutWhatsApp}
                className="w-full py-3.5 px-5 rounded-full bg-[#0F0F0F] hover:bg-[#232323] text-[#F3ECDF] text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#B97A3E]" />
                Enviar pedido por WhatsApp
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}