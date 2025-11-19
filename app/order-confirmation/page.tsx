"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function OrderConfirmationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  useEffect(() => {
    if (!orderId) {
      router.push("/");
    }
  }, [orderId, router]);

  if (!orderId) {
    return null;
  }

  return (
    <main className="min-h-screen">
      <Header onCategoryChange={() => {}} />

      <section className="py-20 px-8">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-50 border-2 border-green-500 mb-6">
              <svg
                className="w-12 h-12 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>

          <h1 className="font-heading text-5xl font-light tracking-wider mb-4">
            Order Confirmed
          </h1>

          <p className="text-xl mb-2 opacity-70">Thank you for your order!</p>

          <p className="text-lg mb-8 opacity-60">Order #{orderId}</p>

          <div className="bg-gray-50 p-8 mb-8 text-left">
            <h2 className="font-heading text-2xl font-light tracking-wider mb-4">
              What&apos;s Next?
            </h2>
            <ul className="space-y-3 text-base opacity-70">
              <li className="flex items-start gap-3">
                <span className="text-2xl">📧</span>
                <span>
                  You&apos;ll receive an order confirmation email shortly
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">📦</span>
                <span>Your order will be processed within 24-48 hours</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">🚚</span>
                <span>Estimated delivery: 5-7 business days</span>
              </li>
            </ul>
          </div>

          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/"
              className="bg-black text-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-white hover:text-black border-2 border-black transition-smooth"
            >
              Continue Shopping
            </Link>
            <Link
              href="/account/orders"
              className="bg-white text-black px-8 py-3 text-sm tracking-widest uppercase hover:bg-black hover:text-white border-2 border-black transition-smooth"
            >
              View Orders
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
