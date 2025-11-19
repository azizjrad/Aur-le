"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductDetail from "@/components/ProductDetail";
import CartSidebar from "@/components/CartSidebar";
import { getProductById } from "@/lib/api";
import { Product } from "@/types";

export default function ProductPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(parseInt(params.id));
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl tracking-widest">Loading...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl tracking-widest">Product not found</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      <Header onCategoryChange={() => {}} />
      <ProductDetail product={product} />
      <Footer />
      <CartSidebar />
    </main>
  );
}
