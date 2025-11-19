"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

interface OrderDetails {
  id: number;
  date: string;
  status: string;
  total: number;
  subtotal: number;
  shipping: number;
  items: Array<{
    name: string;
    size: string;
    quantity: number;
    price: number;
  }>;
  shippingAddress: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    postalCode: string;
  };
}

export default function OrderDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock order data - replace with actual API call
    const mockOrder: OrderDetails = {
      id: parseInt(params.id),
      date: "2025-11-15",
      status: "Delivered",
      subtotal: 705.0,
      shipping: 15.0,
      total: 720.0,
      items: [
        {
          name: "Tailored Wool Blazer",
          size: "M",
          quantity: 1,
          price: 295.0,
        },
        {
          name: "Silk Midi Dress",
          size: "S",
          quantity: 1,
          price: 425.0,
        },
      ],
      shippingAddress: {
        firstName: "Jane",
        lastName: "Doe",
        address: "123 Fashion Ave",
        city: "New York",
        postalCode: "10001",
      },
    };

    setOrder(mockOrder);
    setLoading(false);
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl tracking-widest">Loading...</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl tracking-widest">Order not found</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      <Header onCategoryChange={() => {}} />

      <section className="py-12 px-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm tracking-wider mb-8 hover:opacity-60 transition-smooth"
          >
            ← Back to Orders
          </button>

          {/* Order Header */}
          <div className="mb-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <h1 className="font-heading text-4xl font-light tracking-wider mb-2">
                  Order #{order.id}
                </h1>
                <p className="text-base opacity-60">
                  Placed on{" "}
                  {new Date(order.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div className="text-left md:text-right">
                <span
                  className={`inline-block px-4 py-2 text-sm font-medium ${
                    order.status === "Delivered"
                      ? "bg-green-50 text-green-700"
                      : order.status === "In Transit"
                      ? "bg-blue-50 text-blue-700"
                      : "bg-gray-50 text-gray-700"
                  }`}
                >
                  {order.status}
                </span>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="mb-12">
            <h2 className="font-heading text-2xl font-light tracking-wider mb-6">
              Order Items
            </h2>
            <div className="space-y-4">
              {order.items.map((item, index) => (
                <div
                  key={index}
                  className="border border-gray-medium p-4 flex justify-between items-center"
                >
                  <div>
                    <h3 className="font-normal text-lg mb-1">{item.name}</h3>
                    <p className="text-sm opacity-60">
                      Size: {item.size} | Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="text-lg font-normal">
                    ${item.price.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary & Shipping */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Shipping Address */}
            <div className="bg-gray-50 p-6">
              <h2 className="font-heading text-xl font-light tracking-wider mb-4">
                Shipping Address
              </h2>
              <p className="text-base leading-relaxed">
                {order.shippingAddress.firstName}{" "}
                {order.shippingAddress.lastName}
                <br />
                {order.shippingAddress.address}
                <br />
                {order.shippingAddress.city}, {order.shippingAddress.postalCode}
              </p>
            </div>

            {/* Order Summary */}
            <div className="bg-gray-50 p-6">
              <h2 className="font-heading text-xl font-light tracking-wider mb-4">
                Order Summary
              </h2>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-base">
                  <span>Subtotal</span>
                  <span>${order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base">
                  <span>Shipping</span>
                  <span>${order.shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-normal pt-4 border-t border-gray-medium">
                  <span>Total</span>
                  <span>${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-12 text-center">
            <Link
              href="/"
              className="inline-block bg-black text-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-white hover:text-black border-2 border-black transition-smooth"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
