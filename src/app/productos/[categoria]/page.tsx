import { notFound } from "next/navigation";
import CatalogBrowser from "@/components/CatalogBrowser";
import { CATEGORY_SLUGS, getCategoryBySlug } from "@/data/products";

export function generateStaticParams() {
  return Object.values(CATEGORY_SLUGS).map((categoria) => ({ categoria }));
}

export default async function CategoriaPage({
  params,
}: {
  params: Promise<{ categoria: string }>;
}) {
  const { categoria } = await params;
  const matchedCategory = getCategoryBySlug(categoria);

  if (!matchedCategory) {
    notFound();
  }

  return <CatalogBrowser activeCategory={matchedCategory} />;
}