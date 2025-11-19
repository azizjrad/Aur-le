"use client";

import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";

export default function CartSidebar() {
  const router = useRouter();
  const { items, isOpen, toggleCart, removeItem, getTotal } = useCartStore();
  const total = getTotal();

  const handleCheckout = () => {
    toggleCart();
    router.push("/checkout");
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40" onClick={toggleCart} />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } flex flex-col`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-8 border-b border-gray-medium">
          <h2 className="font-heading text-2xl font-light tracking-wider">
            Shopping Cart
          </h2>
          <button
            onClick={toggleCart}
            className="text-3xl hover:rotate-90 transition-transform duration-300"
          >
            ×
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-8">
          {items.length === 0 ? (
            <p className="text-center text-base opacity-60 py-12">
              Your cart is empty
            </p>
          ) : (
            <div className="space-y-8">
              {items.map((item, index) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="grid grid-cols-[100px_1fr_auto] gap-4 pb-8 border-b border-gray-light last:border-0"
                >
                  <div className="w-full h-32 bg-gray-light">
                    {item.product.imageUrl ? (
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-800" />
                    )}
                  </div>

                  <div className="flex flex-col justify-between">
                    <div>
                      <h4 className="font-normal text-base mb-2">
                        {item.product.name}
                      </h4>
                      <p className="text-sm opacity-60 mb-2">
                        Size: {item.size} | Qty: {item.quantity}
                      </p>
                      <p className="text-base font-normal">
                        ${item.product.price * item.quantity}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id, item.size)}
                      className="text-sm underline opacity-60 hover:opacity-100 transition-smooth text-left"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-8 border-t border-gray-medium">
            <div className="flex justify-between text-xl font-normal tracking-wide mb-6">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-black text-white px-8 py-4 text-sm tracking-widest uppercase hover:bg-white hover:text-black border-2 border-black transition-smooth"
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
