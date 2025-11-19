"use client";

import { useRouter } from "next/navigation";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/product/${product.id}`)}
      className="cursor-pointer group"
    >
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-gray-light mb-4">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gray-800 flex items-center justify-center">
            <span className="text-white opacity-30 text-sm tracking-wider">
              {product.name}
            </span>
          </div>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
          <button className="bg-white text-black px-8 py-3 text-xs tracking-widest uppercase font-normal hover:bg-black hover:text-white transition-smooth">
            Quick View
          </button>
        </div>
      </div>

      <div className="px-2">
        <p className="text-xs tracking-wider uppercase opacity-60 mb-2">
          {product.category}
        </p>
        <h3 className="font-heading text-lg font-normal mb-2 tracking-wide">
          {product.name}
        </h3>
        <p className="text-base font-normal tracking-wide">${product.price}</p>
      </div>
    </div>
  );
}
