"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CheckoutForm from "@/components/CheckoutForm";
import { useCartStore } from "@/store/cartStore";

export default function CheckoutPage() {
  const router = useRouter();
  const { items } = useCartStore();

  useEffect(() => {
    if (items.length === 0) {
      router.push("/");
    }
  }, [items, router]);

  if (items.length === 0) {
    return null;
  }

  return (
    <main className="min-h-screen">
      <Header onCategoryChange={() => {}} />
      <CheckoutForm />
      <Footer />
    </main>
  );
}
