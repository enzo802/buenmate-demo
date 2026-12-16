import type { Metadata } from "next";
import CatalogBrowser from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "Productos | Buen Mate",
  description:
    "Imperiales, camioneros, torpedos, bombillas, termos, materas y combos con 10% OFF por transferencia y 3 cuotas sin interés.",
};

export default function ProductosPage() {
  return <CatalogBrowser activeCategory="Todos" />;
}