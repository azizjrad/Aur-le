"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { createOrder } from "@/lib/api";
import { ShippingAddress, PaymentDetails } from "@/types";

export default function CheckoutForm() {
  const router = useRouter();
  const { items, getTotal, clearCart } = useCartStore();
  const subtotal = getTotal();
  const shipping = 15;
  const total = subtotal + shipping;

  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const shippingAddress: ShippingAddress = {
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        address: formData.address,
        city: formData.city,
        postalCode: formData.postalCode,
      };

      const paymentDetails: PaymentDetails = {
        cardNumber: formData.cardNumber,
        expiryDate: formData.expiryDate,
        cvv: formData.cvv,
      };

      const orderResponse = await createOrder({
        items,
        total,
        shippingAddress,
        paymentDetails,
      });

      clearCart();
      router.push(
        `/order-confirmation?orderId=${orderResponse.id || Date.now()}`
      );
    } catch (error) {
      console.error("Error placing order:", error);
      alert("There was an error placing your order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-12 px-8">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-sm tracking-wider mb-8 hover:opacity-60 transition-smooth"
        >
          ← Continue Shopping
        </button>

        <div className="grid md:grid-cols-[1.5fr_1fr] gap-16">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Contact Information */}
            <div className="pb-8 border-b border-gray-medium">
              <h2 className="font-heading text-2xl font-light tracking-wider mb-6">
                Contact Information
              </h2>
              <div>
                <label className="block text-xs tracking-widest uppercase mb-2 opacity-80">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-3 border border-gray-medium focus:border-black outline-none transition-smooth"
                />
              </div>
            </div>

            {/* Shipping Address */}
            <div className="pb-8 border-b border-gray-medium">
              <h2 className="font-heading text-2xl font-light tracking-wider mb-6">
                Shipping Address
              </h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs tracking-widest uppercase mb-2 opacity-80">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-3 border border-gray-medium focus:border-black outline-none transition-smooth"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-widest uppercase mb-2 opacity-80">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-3 border border-gray-medium focus:border-black outline-none transition-smooth"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase mb-2 opacity-80">
                    Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-3 border border-gray-medium focus:border-black outline-none transition-smooth"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs tracking-widest uppercase mb-2 opacity-80">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-3 border border-gray-medium focus:border-black outline-none transition-smooth"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-widest uppercase mb-2 opacity-80">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-3 border border-gray-medium focus:border-black outline-none transition-smooth"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Details */}
            <div className="pb-8">
              <h2 className="font-heading text-2xl font-light tracking-wider mb-6">
                Payment Details
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs tracking-widest uppercase mb-2 opacity-80">
                    Card Number
                  </label>
                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-3 border border-gray-medium focus:border-black outline-none transition-smooth"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs tracking-widest uppercase mb-2 opacity-80">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      name="expiryDate"
                      placeholder="MM/YY"
                      value={formData.expiryDate}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-3 border border-gray-medium focus:border-black outline-none transition-smooth"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-widest uppercase mb-2 opacity-80">
                      CVV
                    </label>
                    <input
                      type="text"
                      name="cvv"
                      placeholder="123"
                      value={formData.cvv}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-3 border border-gray-medium focus:border-black outline-none transition-smooth"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-black text-white px-8 py-4 text-sm tracking-widest uppercase hover:bg-white hover:text-black border-2 border-black transition-smooth disabled:opacity-50"
            >
              {submitting ? "Processing..." : "Complete Order"}
            </button>
          </form>

          {/* Order Summary */}
          <div className="sticky top-32 h-fit bg-gray-light p-8">
            <h3 className="font-heading text-xl font-light tracking-wider mb-6">
              Order Summary
            </h3>
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex justify-between text-sm"
                >
                  <span>
                    {item.product.name} ({item.size}) × {item.quantity}
                  </span>
                  <span>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-medium pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Shipping</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xl font-normal tracking-wide pt-4 mt-4 border-t border-gray-medium">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
