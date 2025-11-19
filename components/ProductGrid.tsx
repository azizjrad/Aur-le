"use client";

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { getProducts } from "@/lib/api";
import { Product } from "@/types";

interface ProductGridProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function ProductGrid({
  selectedCategory,
  onCategoryChange,
}: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    setActiveFilter(selectedCategory);
  }, [selectedCategory]);

  const filteredProducts =
    activeFilter === "all"
      ? products
      : products.filter((p) => p.category === activeFilter);

  const handleFilterChange = (category: string) => {
    setActiveFilter(category);
    onCategoryChange(category);
  };

  if (loading) {
    return (
      <section className="py-20 px-8">
        <div className="text-center text-xl tracking-widest">Loading...</div>
      </section>
    );
  }

  return (
    <section id="products-section" className="py-20 px-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-5xl font-light tracking-wider mb-4">
            NEW ARRIVALS
          </h2>
          <p className="font-body text-base font-extralight tracking-wider opacity-80">
            Curated for the Modern Wardrobe
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center gap-8 mb-12 flex-wrap">
          {["all", "women", "men", "accessories"].map((category) => (
            <button
              key={category}
              onClick={() => handleFilterChange(category)}
              className={`text-sm font-light tracking-widest uppercase px-6 py-2 transition-smooth relative ${
                activeFilter === category ? "font-normal" : ""
              }`}
            >
              {category === "all"
                ? "All"
                : category.charAt(0).toUpperCase() + category.slice(1)}
              <span
                className={`absolute bottom-0 left-0 h-[1px] bg-black transition-all duration-300 ${
                  activeFilter === category ? "w-full" : "w-0"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center text-lg tracking-wider opacity-60 py-12">
            No products found in this category
          </div>
        )}
      </div>
    </section>
  );
}
