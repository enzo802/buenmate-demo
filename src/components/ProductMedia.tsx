"use client";

import { useState } from "react";
import ProductArtwork from "@/components/ProductArtwork";
import type { Product } from "@/data/products";

interface ProductMediaProps {
  product: Pick<Product, "id" | "name" | "artwork" | "tone" | "laminaNumber">;
  compact?: boolean;
}

export default function ProductMedia({
  product,
  compact = false,
}: ProductMediaProps) {
  const [hasPhoto, setHasPhoto] = useState(true);

  if (!hasPhoto) {
    return (
      <ProductArtwork
        artwork={product.artwork}
        tone={product.tone}
        laminaNumber={product.laminaNumber}
        compact={compact}
      />
    );
  }

  return (
    <div className="relative w-full h-full bg-[#141414] overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/productos/${product.id}.jpg`}
        alt={product.name}
        onError={() => setHasPhoto(false)}
        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
  );
}