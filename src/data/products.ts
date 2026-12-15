export type ProductCategory = "Mates" | "Accesorios" | "Yerba" | "Combos";

export type ProductIcon = "mate" | "bombilla" | "termo" | "yerba" | "combo";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  description: string;
  details: string;
  badge?: string;
  icon: ProductIcon;
  tone: "green" | "terracotta" | "dark" | "sand";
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
    id: "imperial-criollo",
    name: "Imperial Criollo",
    category: "Mates",
    price: 48500,
    description:
      "Calabaza gruesa seleccionada, forrado en cuero vacuno suela cosido a mano con virola de alpaca cincelada.",
    details: "Calabaza · Cuero suela · Alpaca",
    badge: "Más elegido",
    icon: "mate",
    tone: "green",
  },
  {
    id: "torpedo-uruguayo",
    name: "Torpedo Uruguayo",
    category: "Mates",
    price: 39900,
    description:
      "Boca ancha ideal para armar montañita. Cuero negro liso de primera calidad y base reforzada de cuatro patas.",
    details: "Calabaza · Cuero negro · Virola lisa",
    icon: "mate",
    tone: "dark",
  },
  {
    id: "bombilla-pico-loro",
    name: "Bombilla Pico de Loro",
    category: "Accesorios",
    price: 18500,
    description:
      "Alpaca maciza pulida a espejo con filtro tipo pala de excelente caudal. No se tapa ni transmite calor.",
    details: "Alpaca maciza · 18 cm · Filtro pala",
    badge: "Artesanal",
    icon: "bombilla",
    tone: "sand",
  },
  {
    id: "termo-acero-1l",
    name: "Termo Media Manija 1L",
    category: "Accesorios",
    price: 64000,
    description:
      "Doble pared de acero inoxidable con pico cebador de precisión. Conserva la temperatura hasta 24 horas.",
    details: "Acero 18/8 · 1 litro · Pico cebador",
    icon: "termo",
    tone: "terracotta",
  },
  {
    id: "yerba-organica-500",
    name: "Yerba Orgánica Misionera",
    category: "Yerba",
    price: 9800,
    description:
      "Estacionamiento natural de 24 meses en barricas de madera. Molienda equilibrada, sin acidez y rendimiento parejo.",
    details: "500 g · Estacionada 24m · Sin TACC",
    badge: "Cosecha nueva",
    icon: "yerba",
    tone: "green",
  },
  {
    id: "combo-matero-completo",
    name: "Combo Ritual Completo",
    category: "Combos",
    price: 89000,
    description:
      "Listo para estrenar o regalar: Mate Imperial Criollo, bombilla pico de loro de alpaca y yerba orgánica de 500 g.",
    details: "Imperial + Bombilla + Yerba 500 g",
    badge: "Ahorro 15%",
    icon: "combo",
    tone: "terracotta",
  },
];

export function formatPrice(amount: number): string {
  return `$${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}