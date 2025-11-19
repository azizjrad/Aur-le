"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function AccountOrdersPage() {
  // Mock orders data - replace with actual API call
  const [orders] = useState([
    {
      id: 1001,
      date: "2025-11-15",
      status: "Delivered",
      total: 720.0,
      items: 3,
    },
    {
      id: 1000,
      date: "2025-11-10",
      status: "In Transit",
      total: 425.0,
      items: 1,
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return "text-green-600";
      case "in transit":
        return "text-blue-600";
      case "processing":
        return "text-yellow-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <main className="min-h-screen">
      <Header onCategoryChange={() => {}} />

      <section className="py-20 px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="font-heading text-5xl font-light tracking-wider mb-4">
              My Orders
            </h1>
            <p className="text-lg opacity-70">
              View and track your order history
            </p>
          </div>

          {/* Orders List */}
          {orders.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl opacity-60 mb-8">
                You haven&apos;t placed any orders yet
              </p>
              <Link
                href="/"
                className="inline-block bg-black text-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-white hover:text-black border-2 border-black transition-smooth"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="border border-gray-medium p-6 hover:shadow-lg transition-smooth"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <h3 className="font-heading text-xl font-light tracking-wider">
                          Order #{order.id}
                        </h3>
                        <span
                          className={`text-sm font-medium ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="text-sm opacity-60 mb-1">
                        Placed on{" "}
                        {new Date(order.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                      <p className="text-sm opacity-60">
                        {order.items} {order.items === 1 ? "item" : "items"}
                      </p>
                    </div>

                    <div className="text-left md:text-right">
                      <p className="text-2xl font-light mb-4">
                        ${order.total.toFixed(2)}
                      </p>
                      <Link
                        href={`/account/orders/${order.id}`}
                        className="inline-block bg-black text-white px-6 py-2 text-xs tracking-widest uppercase hover:bg-white hover:text-black border-2 border-black transition-smooth"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
