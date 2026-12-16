export type ProductCategory = "Mates" | "Accesorios" | "Yerba" | "Combos";

export type ProductArtworkType =
  | "imperial"
  | "torpedo"
  | "bombilla"
  | "termo"
  | "yerba"
  | "combo";

export type ProductMaterialTone =
  | "bordo"
  | "negro"
  | "alpaca"
  | "caramelo"
  | "yerba";

export interface Product {
  id: string;
  laminaNumber: string;
  name: string;
  category: ProductCategory;
  price: number;
  description: string;
  materialLabel: string;
  variants?: string[];
  badge?: string;
  artwork: ProductArtworkType;
  tone: ProductMaterialTone;
  layout?: "featured" | "standard" | "wide";
}

export const CATEGORIES: ("Todos" | ProductCategory)[] = [
  "Todos",
  "Mates",
  "Accesorios",
  "Yerba",
  "Combos",
];

export const PRODUCTS: Product[] = [
  {
    id: "imperial-uruguayo",
    laminaNumber: "02",
    name: "Imperial Uruguayo",
    category: "Mates",
    price: 69000,
    description:
      "Calabaza de pared gruesa forrada en cuero vacuno con virola de alpaca cincelada y base reforzada de cuatro patas. Apto para grabado láser personalizado en virola o cuero.",
    materialLabel: "Calabaza · Cuero vacuno · Virola de alpaca",
    variants: ["Cuero negro", "Bordó", "Cuero crudo"],
    badge: "Protagonista",
    artwork: "imperial",
    tone: "bordo",
    layout: "featured",
  },
  {
    id: "torpedo-cuero-negro",
    laminaNumber: "03",
    name: "Torpedo Cuero Negro",
    category: "Mates",
    price: 54000,
    description:
      "Boca ancha pensada para armar y sostener la montañita sin esfuerzo. Cuero negro liso de primera selección y virola de alpaca pulida.",
    materialLabel: "Calabaza · Cuero negro · Virola lisa",
    variants: ["Cuero negro", "Bordó"],
    artwork: "torpedo",
    tone: "negro",
    layout: "standard",
  },
  {
    id: "bombilla-pico-loro",
    laminaNumber: "04",
    name: "Bombilla Pico de Loro",
    category: "Accesorios",
    price: 22500,
    description:
      "Alpaca maciza pulida a espejo con filtro tipo pala para un caudal parejo. Diseño curvo cómodo y aro disipador de calor.",
    materialLabel: "Alpaca maciza · 18 cm · Filtro pala",
    badge: "Alpaca real",
    artwork: "bombilla",
    tone: "alpaca",
    layout: "standard",
  },
  {
    id: "termo-media-manija",
    laminaNumber: "05",
    name: "Termo Media Manija 1L",
    category: "Accesorios",
    price: 76000,
    description:
      "Doble pared de acero inoxidable con tapón cebador de chorro preciso para cuidar la montañita. Terminación mate texturada.",
    materialLabel: "Acero inoxidable · 1 litro · Pico cebador",
    variants: ["Negro mate", "Acero"],
    artwork: "termo",
    tone: "negro",
    layout: "standard",
  },
  {
    id: "yerba-seleccionada-500",
    laminaNumber: "06",
    name: "Yerba Estacionada 500 g",
    category: "Yerba",
    price: 9800,
    description:
      "Estacionamiento natural de 24 meses. Molienda equilibrada de hoja, palo y polvo justo para rondas largas sin acidez.",
    materialLabel: "500 g · Estacionada 24 meses · Molienda equilibrada",
    badge: "Cosecha seleccionada",
    artwork: "yerba",
    tone: "yerba",
    layout: "standard",
  },
  {
    id: "combo-ritual-completo",
    laminaNumber: "07",
    name: "Combo Ritual Completo",
    category: "Combos",
    price: 139000,
    description:
      "Todo listo para estrenar o regalar: Mate Imperial Uruguayo (color a elección), Bombilla Pico de Loro de alpaca, Termo Media Manija 1L y Yerba Estacionada de 500 g.",
    materialLabel: "Imperial + Bombilla alpaca + Termo 1L + Yerba 500 g",
    variants: ["Set Negro", "Set Bordó", "Set Crudo"],
    badge: "Ahorro 15% en combo",
    artwork: "combo",
    tone: "caramelo",
    layout: "wide",
  },
];

export function formatPrice(amount: number): string {
  const rounded = Math.round(amount);
  return `$${rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

export function getInstallmentPrice(amount: number): number {
  return Math.round(amount / 3);
}

export function getTransferPrice(amount: number): number {
  return Math.round(amount * 0.9);
}