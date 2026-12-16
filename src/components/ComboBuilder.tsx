"use client";

import { useState } from "react";
import { Check, Package, Plus, Sparkles, Tag } from "lucide-react";
import { useCart } from "@/components/CartContext";
import {
  formatPrice,
  getInstallmentPrice,
  getTransferPrice,
  type ProductMaterialTone,
} from "@/data/products";

const COMBO_DISCOUNT_RATE = 0.15;

interface BuilderChoice {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  tone?: ProductMaterialTone;
}

const MATE_CHOICES: BuilderChoice[] = [
  {
    id: "imperial",
    name: "Imperial Uruguayo",
    subtitle: "Calabaza gruesa · Virola de alpaca cincelada",
    price: 69000,
    tone: "bordo",
  },
  {
    id: "torpedo",
    name: "Torpedo Cuero",
    subtitle: "Boca ancha para montañita · Virola lisa",
    price: 54000,
    tone: "negro",
  },
];

const LEATHER_COLORS: {
  id: string;
  label: string;
  tone: ProductMaterialTone;
}[] = [
  { id: "negro", label: "Cuero negro", tone: "negro" },
  { id: "bordo", label: "Bordó", tone: "bordo" },
  { id: "crudo", label: "Cuero crudo", tone: "caramelo" },
];

const BOMBILLA_CHOICES: BuilderChoice[] = [
  {
    id: "pico-loro",
    name: "Bombilla Pico de Loro",
    subtitle: "Alpaca maciza · 18 cm · Filtro pala",
    price: 22500,
  },
  {
    id: "bombillon",
    name: "Bombillón Cincelado",
    subtitle: "Alpaca gruesa · Boca ancha · Mayor caudal",
    price: 28000,
  },
];

const EXTRA_CHOICES: BuilderChoice[] = [
  {
    id: "termo",
    name: "Termo Media Manija 1L",
    subtitle: "Acero inoxidable · Pico cebador de precisión",
    price: 76000,
  },
  {
    id: "yerba",
    name: "Yerba Estacionada 500 g",
    subtitle: "24 meses de estacionamiento natural",
    price: 9800,
  },
];

export default function ComboBuilder() {
  const { addItem, openCart } = useCart();

  const [mateId, setMateId] = useState("imperial");
  const [leatherId, setLeatherId] = useState("bordo");
  const [bombillaId, setBombillaId] = useState("pico-loro");
  const [selectedExtras, setSelectedExtras] = useState<string[]>([
    "termo",
    "yerba",
  ]);
  const [added, setAdded] = useState(false);

  const selectedMate =
    MATE_CHOICES.find((m) => m.id === mateId) ?? MATE_CHOICES[0];
  const selectedLeather =
    LEATHER_COLORS.find((l) => l.id === leatherId) ?? LEATHER_COLORS[0];
  const selectedBombilla =
    BOMBILLA_CHOICES.find((b) => b.id === bombillaId) ?? BOMBILLA_CHOICES[0];
  const activeExtras = EXTRA_CHOICES.filter((extra) =>
    selectedExtras.includes(extra.id)
  );

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const regularTotal =
    selectedMate.price +
    selectedBombilla.price +
    activeExtras.reduce((acc, item) => acc + item.price, 0);

  const comboTotal = Math.round(regularTotal * (1 - COMBO_DISCOUNT_RATE));
  const savings = regularTotal - comboTotal;
  const transferPrice = getTransferPrice(comboTotal);
  const installmentPrice = getInstallmentPrice(comboTotal);

  const piecesCount = 2 + activeExtras.length;
  const reachesFreeShipping = comboTotal >= 80000;

  const handleAddCombo = () => {
    const piecesSummary = [
      selectedMate.name,
      selectedBombilla.name,
      ...activeExtras.map((extra) => extra.name),
    ].join(" + ");

    addItem({
      id: `combo-custom-${mateId}-${bombillaId}-${selectedExtras.sort().join("-")}`,
      name: `Combo a medida (${piecesCount} piezas)`,
      price: comboTotal,
      tone: selectedLeather.tone,
      laminaNumber: "08",
      variant: selectedLeather.label,
      note: `${piecesSummary} (15% OFF incluido)`,
    });

    setAdded(true);
    openCart();
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <section
      id="combos"
      className="bg-[#F3ECDF] paper-grain py-20 sm:py-28 px-5 sm:px-8 border-t border-[#DFD5C3]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <div className="max-w-2xl space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#6E1F2B]">
            <Package className="w-3.5 h-3.5 text-[#B97A3E]" />
            Armá tu combo · 15% OFF automático
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold leading-[1.08] text-[#0F0F0F]">
            Combiná tus piezas y{" "}
            <span className="text-[#6E1F2B]">ahorrá en vivo.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#4A4640] leading-relaxed">
            Elegí mate, color de cuero, bombilla y sumá termo o yerba. El
            descuento del 15% se aplica automáticamente y se acumula con el 10%
            por transferencia.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Izquierda: 3 pasos */}
          <div className="lg:col-span-7 space-y-6">
            {/* Paso 1: Mate + color */}
            <div className="rounded-3xl bg-[#FAF6EE] border border-[#DDD3C2] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B97A3E]">
                  Paso 01 · Elegí el mate
                </p>
                <span className="text-[11px] text-[#6B655C]">Obligatorio</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MATE_CHOICES.map((choice) => {
                  const active = mateId === choice.id;
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => setMateId(choice.id)}
                      className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                        active
                          ? "bg-[#0F0F0F] text-[#F3ECDF] border-[#0F0F0F] shadow-md"
                          : "bg-[#F3ECDF]/70 text-[#1F1D1A] border-[#D8CEBC] hover:border-[#0F0F0F]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-editorial text-lg font-semibold">
                          {choice.name}
                        </p>
                        <span
                          className={`text-xs font-semibold ${
                            active ? "text-[#B97A3E]" : "text-[#6E1F2B]"
                          }`}
                        >
                          {formatPrice(choice.price)}
                        </span>
                      </div>
                      <p
                        className={`text-xs mt-1 ${
                          active ? "text-[#C8C4BA]" : "text-[#57524B]"
                        }`}
                      >
                        {choice.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-medium text-[#57524B] mr-1">
                  Cuero:
                </span>
                {LEATHER_COLORS.map((color) => {
                  const active = leatherId === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setLeatherId(color.id)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? "bg-[#6E1F2B] text-[#F3ECDF] border-[#6E1F2B]"
                          : "bg-[#EDE4D3] text-[#2A2723] border-transparent hover:border-[#B97A3E]"
                      }`}
                    >
                      {color.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Paso 2: Bombilla */}
            <div className="rounded-3xl bg-[#FAF6EE] border border-[#DDD3C2] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B97A3E]">
                  Paso 02 · Elegí la bombilla
                </p>
                <span className="text-[11px] text-[#6B655C]">Obligatorio</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BOMBILLA_CHOICES.map((choice) => {
                  const active = bombillaId === choice.id;
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => setBombillaId(choice.id)}
                      className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                        active
                          ? "bg-[#0F0F0F] text-[#F3ECDF] border-[#0F0F0F] shadow-md"
                          : "bg-[#F3ECDF]/70 text-[#1F1D1A] border-[#D8CEBC] hover:border-[#0F0F0F]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-editorial text-lg font-semibold">
                          {choice.name}
                        </p>
                        <span
                          className={`text-xs font-semibold ${
                            active ? "text-[#B97A3E]" : "text-[#6E1F2B]"
                          }`}
                        >
                          {formatPrice(choice.price)}
                        </span>
                      </div>
                      <p
                        className={`text-xs mt-1 ${
                          active ? "text-[#C8C4BA]" : "text-[#57524B]"
                        }`}
                      >
                        {choice.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Paso 3: Extras opcionales */}
            <div className="rounded-3xl bg-[#FAF6EE] border border-[#DDD3C2] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B97A3E]">
                  Paso 03 · Sumá extras con 15% OFF
                </p>
                <span className="text-[11px] text-[#6B655C]">Opcional</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EXTRA_CHOICES.map((extra) => {
                  const active = selectedExtras.includes(extra.id);
                  return (
                    <button
                      key={extra.id}
                      type="button"
                      onClick={() => toggleExtra(extra.id)}
                      className={`p-4 rounded-2xl text-left border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                        active
                          ? "bg-[#1A1A1A] text-[#F3ECDF] border-[#B97A3E]"
                          : "bg-[#F3ECDF]/70 text-[#1F1D1A] border-[#D8CEBC] hover:border-[#0F0F0F]"
                      }`}
                    >
                      <div>
                        <p className="font-editorial text-base font-semibold">
                          {extra.name}
                        </p>
                        <p
                          className={`text-xs mt-0.5 ${
                            active ? "text-[#C8C4BA]" : "text-[#57524B]"
                          }`}
                        >
                          {extra.subtitle}
                        </p>
                        <p
                          className={`text-xs font-semibold mt-2 ${
                            active ? "text-[#B97A3E]" : "text-[#6E1F2B]"
                          }`}
                        >
                          +{formatPrice(extra.price)}
                        </p>
                      </div>
                      <span
                        className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                          active
                            ? "bg-[#B97A3E] border-[#B97A3E] text-[#0F0F0F]"
                            : "border-[#B8AE9E] text-transparent"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Derecha: Resumen en vivo (tarjeta oscura contrastada) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-[#0F0F0F] text-[#F3ECDF] border border-[#B97A3E]/35 p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-[#C8C4BA]/15 pb-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#B97A3E] font-semibold">
                    Tu combo en vivo
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold mt-0.5">
                    {piecesCount} piezas seleccionadas
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#6E1F2B] text-[#F3ECDF] text-xs font-bold">
                  <Tag className="w-3 h-3 text-[#B97A3E]" />
                  -15%
                </span>
              </div>

              {/* Desglose */}
              <ul className="space-y-3 text-sm">
                <li className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-[#F3ECDF]">
                      {selectedMate.name}
                    </p>
                    <p className="text-xs text-[#B97A3E]">
                      {selectedLeather.label}
                    </p>
                  </div>
                  <span className="text-[#C8C4BA]">
                    {formatPrice(selectedMate.price)}
                  </span>
                </li>

                <li className="flex items-start justify-between gap-3">
                  <p className="font-medium text-[#F3ECDF]">
                    {selectedBombilla.name}
                  </p>
                  <span className="text-[#C8C4BA]">
                    {formatPrice(selectedBombilla.price)}
                  </span>
                </li>

                {activeExtras.map((extra) => (
                  <li
                    key={extra.id}
                    className="flex items-start justify-between gap-3"
                  >
                    <p className="font-medium text-[#F3ECDF]">{extra.name}</p>
                    <span className="text-[#C8C4BA]">
                      {formatPrice(extra.price)}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Totales */}
              <div className="pt-5 border-t border-[#C8C4BA]/15 space-y-2">
                <div className="flex items-center justify-between text-xs text-[#A8A39A]">
                  <span>Precio por separado</span>
                  <span className="line-through">
                    {formatPrice(regularTotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs font-semibold text-[#A8C094]">
                  <span>Ahorro por armar combo (15%)</span>
                  <span>-{formatPrice(savings)}</span>
                </div>

                <div className="flex items-baseline justify-between pt-2">
                  <span className="text-sm text-[#C8C4BA]">Total combo</span>
                  <span className="font-editorial text-3xl font-semibold text-[#F3ECDF]">
                    {formatPrice(comboTotal)}
                  </span>
                </div>

                <p className="text-xs text-[#B97A3E] font-semibold">
                  {formatPrice(transferPrice)} con 10% OFF transferencia · 3 ×{" "}
                  {formatPrice(installmentPrice)} s/i
                </p>
              </div>

              {reachesFreeShipping && (
                <div className="rounded-xl bg-[#1A2316] border border-[#5B7348]/50 px-3.5 py-2.5 flex items-center gap-2 text-xs text-[#C7D9B8]">
                  <Sparkles className="w-4 h-4 text-[#A8C094] shrink-0" />
                  <span>Este combo incluye envío gratis a todo el país.</span>
                </div>
              )}

              <button
                type="button"
                onClick={handleAddCombo}
                className="w-full py-3.5 px-5 rounded-full bg-[#B97A3E] hover:bg-[#A36932] text-[#0F0F0F] text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    Combo sumado al carrito
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    Sumar combo al carrito
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}