"use client";

import { useState } from "react";
import CatalogSection from "@/components/CatalogSection";
import RitualExperience from "@/components/RitualExperience";
import type { ProductCategory } from "@/data/products";

export default function RitualAndCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<
    "Todos" | ProductCategory
  >("Todos");

  return (
    <>
      <RitualExperience
        onSelectCatalogCategory={(category) => setSelectedCategory(category)}
      />
      <CatalogSection
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
    </>
  );
}