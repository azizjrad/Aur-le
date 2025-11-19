"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import { useCartStore } from "@/store/cartStore";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { isOpen } = useCartStore();

  return (
    <main className="min-h-screen">
      <Header onCategoryChange={setSelectedCategory} />
      <Hero />
      <ProductGrid
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
      <Footer />
      <CartSidebar />
    </main>
  );
}
