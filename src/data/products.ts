export type ProductCategory =
  | "Imperiales"
  | "Camioneros"
  | "Torpedos"
  | "Bombillas"
  | "Termos"
  | "Materas"
  | "Yerbas"
  | "Combos";

export type ProductArtworkType =
  | "imperial"
  | "camionero"
  | "torpedo"
  | "bombilla"
  | "termo"
  | "matera"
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
  compareAtPrice?: number;
  stock?: number;
  description: string;
  materialLabel: string;
  colors?: string[];
  sizes?: string[];
  extras?: string[];
  badge?: string;
  giftNote?: string;
  artwork: ProductArtworkType;
  tone: ProductMaterialTone;
  layout?: "featured" | "standard" | "wide";
}

export const CATEGORIES: ("Todos" | ProductCategory)[] = [
  "Todos",
  "Imperiales",
  "Camioneros",
  "Torpedos",
  "Bombillas",
  "Termos",
  "Materas",
  "Yerbas",
  "Combos",
];

export const CATEGORY_SLUGS: Record<ProductCategory, string> = {
  Imperiales: "imperiales",
  Camioneros: "camioneros",
  Torpedos: "torpedos",
  Bombillas: "bombillas",
  Termos: "termos",
  Materas: "materas",
  Yerbas: "yerbas",
  Combos: "combos",
};

export const PRODUCTS: Product[] = [
  {
    id: "imperial-uruguayo",
    laminaNumber: "02",
    name: "Imperial Uruguayo",
    category: "Imperiales",
    price: 69000,
    compareAtPrice: 120000,
    stock: 3,
    description:
      "Clásico formato imperial forrado en cuero con virola de alpaca. Disponible en tres colores, con opción de sumar grabado láser en la virola superior.",
    materialLabel: "Calabaza · Cuero · Virola de alpaca",
    colors: ["Negro", "Bordó", "Marrón"],
    extras: ["Sin grabado", "Con grabado láser"],
    artwork: "imperial",
    tone: "bordo",
    layout: "featured",
  },
  {
    id: "camionero-cincelado-alpaca",
    laminaNumber: "03",
    name: "Camionero Cincelado Alpaca",
    category: "Camioneros",
    price: 69000,
    stock: 2,
    description:
      "Boca amplia y cuerpo firme para acompañarte todo el día en el trabajo, la ruta o la ronda. Virola cincelada de alpaca y terminación en cuero.",
    materialLabel: "Boca amplia · Virola cincelada de alpaca",
    colors: ["Negro", "Bordó", "Marrón"],
    sizes: ["Chico", "Mediano", "Grande"],
    artwork: "camionero",
    tone: "negro",
    layout: "standard",
  },
  {
    id: "torpedo-imperial-alpaca",
    laminaNumber: "04",
    name: "Torpedo Imperial Alpaca Uruguayo",
    category: "Torpedos",
    price: 79000,
    compareAtPrice: 138000,
    stock: 4,
    description:
      "Línea torpedo uruguaya con virola de alpaca y silueta cómoda en mano. Viene listo para estrenar con bombilla de regalo incluida.",
    materialLabel: "Calabaza uruguaya · Cuero · Alpaca",
    colors: ["Negro", "Bordó"],
    sizes: ["Chico", "Mediano", "Grande"],
    giftNote: "Bombilla de regalo",
    artwork: "torpedo",
    tone: "negro",
    layout: "standard",
  },
  {
    id: "torpedo-cincelado-alpaca",
    laminaNumber: "05",
    name: "Torpedo Cincelado Alpaca",
    category: "Torpedos",
    price: 69000,
    compareAtPrice: 75000,
    stock: 2,
    description:
      "Torpedo uruguayo de boca ancha con guarda cincelada en alpaca. Cómodo para armar y sostener la montañita.",
    materialLabel: "Torpedo uruguayo · Guarda cincelada",
    colors: ["Bordó", "Negro", "Marrón"],
    sizes: ["Chico", "Mediano", "Grande"],
    extras: ["Sin bombilla", "Con bombilla"],
    artwork: "torpedo",
    tone: "bordo",
    layout: "standard",
  },
  {
    id: "camionero-acero-liso",
    laminaNumber: "06",
    name: "Camionero de Acero Liso",
    category: "Camioneros",
    price: 49000,
    stock: 3,
    description:
      "Versión práctica y resistente con virola lisa de acero. Mantiene el formato camionero tradicional en tres tamaños a elección.",
    materialLabel: "Formato camionero · Virola lisa de acero",
    colors: ["Negro", "Marrón", "Bordó"],
    sizes: ["Chico", "Mediano", "Grande"],
    artwork: "camionero",
    tone: "caramelo",
    layout: "standard",
  },
  {
    id: "bombilla-pico-loro-bronce",
    laminaNumber: "07",
    name: "Bombilla Pico Loro Cincelada",
    category: "Bombillas",
    price: 49000,
    compareAtPrice: 69000,
    stock: 4,
    description:
      "Bombilla pico de loro cincelada con detalle de pico en bronce. Apta para grabado láser fino sobre la caña.",
    materialLabel: "Cincelada · Pico en bronce · Grabable",
    badge: "Apta grabado",
    artwork: "bombilla",
    tone: "alpaca",
    layout: "standard",
  },
  {
    id: "bombillon-doble-corona",
    laminaNumber: "08",
    name: "Bombillón Doble Corona",
    category: "Bombillas",
    price: 55000,
    compareAtPrice: 75000,
    stock: 3,
    description:
      "Caña ancha con terminación doble corona para un caudal parejo y firme en mates uruguayos e imperiales.",
    materialLabel: "Caña ancha · Terminación doble corona",
    artwork: "bombilla",
    tone: "alpaca",
    layout: "standard",
  },
  {
    id: "termo-media-manija-negro",
    laminaNumber: "09",
    name: "Termo Media Manija Negro",
    category: "Termos",
    price: 40000,
    compareAtPrice: 59000,
    stock: 5,
    description:
      "Termo clásico media manija en acabado negro. Cómodo de sostener para cebadas largas en casa o en viaje.",
    materialLabel: "Acero inoxidable · Media manija",
    colors: ["Negro"],
    artwork: "termo",
    tone: "negro",
    layout: "standard",
  },
  {
    id: "termo-system-pico-cebador",
    laminaNumber: "10",
    name: "Termo System Pico Cebador",
    category: "Termos",
    price: 63000,
    compareAtPrice: 95000,
    stock: 3,
    description:
      "Termo con sistema de pico cebador pensado para controlar el chorro sin inundar la montañita. Disponible en tres colores.",
    materialLabel: "Sistema pico cebador · Acero inoxidable",
    colors: ["Negro", "Verde", "Blanco"],
    artwork: "termo",
    tone: "negro",
    layout: "standard",
  },
  {
    id: "matera-cuatro-divisiones",
    laminaNumber: "11",
    name: "Matera Cuatro Divisiones Vaqueta",
    category: "Materas",
    price: 69000,
    compareAtPrice: 95000,
    stock: 2,
    description:
      "Matera rígida en cuero vaqueta con cuatro divisiones internas para llevar termo, mate, yerbera y azucarera ordenados y protegidos.",
    materialLabel: "Cuero vaqueta · 4 divisiones internas",
    colors: ["Bordó", "Negro"],
    artwork: "matera",
    tone: "bordo",
    layout: "standard",
  },
  {
    id: "yerba-baldo-1kg",
    laminaNumber: "12",
    name: "Yerba Baldo 1 kg",
    category: "Yerbas",
    price: 17900,
    stock: 6,
    description:
      "Clásica yerba uruguaya de molienda fina, sabor parejo y rendidora para sostener la montañita durante todo el termo.",
    materialLabel: "Paquete 1 kg · Molienda tipo uruguaya",
    artwork: "yerba",
    tone: "yerba",
    layout: "standard",
  },
  {
    id: "combo-gaucho",
    laminaNumber: "13",
    name: "Combo Gaucho",
    category: "Combos",
    price: 170000,
    compareAtPrice: 199000,
    stock: 2,
    description:
      "Set completo para estrenar o regalar: mate artesanal en cuero, bombilla, termo y accesorios combinados con envío gratis incluido.",
    materialLabel: "Set completo Buen Mate · Envío gratis",
    colors: ["Negro", "Bordó", "Marrón"],
    extras: ["Sin grabado", "Consultar grabado láser"],
    artwork: "combo",
    tone: "caramelo",
    layout: "wide",
  },
];

export function getCategorySlug(category: ProductCategory): string {
  return CATEGORY_SLUGS[category];
}

export function getCategoryBySlug(slug: string): ProductCategory | null {
  const normalized = slug.toLowerCase();
  const entry = Object.entries(CATEGORY_SLUGS).find(
    ([, value]) => value === normalized
  );
  return entry ? (entry[0] as ProductCategory) : null;
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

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

export function getDiscountPercent(
  price: number,
  compareAtPrice?: number
): number | null {
  if (!compareAtPrice || compareAtPrice <= price) return null;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}