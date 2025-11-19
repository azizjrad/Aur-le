"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/types";
import { useCartStore } from "@/store/cartStore";

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const router = useRouter();
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [showMessage, setShowMessage] = useState(false);
  const { addItem, toggleCart } = useCartStore();

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }

    addItem(product, selectedSize, quantity);
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 3000);
  };

  return (
    <section className="py-12 px-8">
      <div className="max-w-[1400px] mx-auto">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm tracking-wider mb-8 hover:opacity-60 transition-smooth"
        >
          ← Back to Collection
        </button>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="w-full aspect-[3/4] bg-gray-light">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                  <span className="text-white opacity-30 tracking-wider">
                    {product.name}
                  </span>
                </div>
              )}
            </div>
            <div className="w-full aspect-[3/4] bg-gray-light">
              <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                <span className="text-white opacity-30 tracking-wider">
                  {product.name} - Detail
                </span>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="sticky top-32 h-fit">
            <h1 className="font-heading text-4xl font-light tracking-wider mb-4">
              {product.name}
            </h1>
            <p className="text-2xl font-normal tracking-wide mb-8">
              ${product.price}
            </p>
            <p className="text-base font-light leading-relaxed mb-8 opacity-80">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mb-8">
              <label className="block text-sm tracking-widest uppercase mb-4">
                Select Size
              </label>
              <div className="flex gap-4 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-3 border transition-smooth ${
                      selectedSize === size
                        ? "bg-black text-white border-black"
                        : "border-gray-medium hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="flex gap-4 mb-8">
              <div className="flex items-center border border-gray-medium">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 hover:bg-gray-light transition-smooth"
                >
                  −
                </button>
                <input
                  type="number"
                  value={quantity}
                  readOnly
                  className="w-16 text-center border-x border-gray-medium"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 hover:bg-gray-light transition-smooth"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-black text-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-white hover:text-black border-2 border-black transition-smooth"
              >
                Add to Cart
              </button>
            </div>

            {/* Success Message */}
            {showMessage && (
              <div className="bg-green-50 border border-green-200 p-4 mb-4 text-sm tracking-wide">
                Item added to cart!{" "}
                <button
                  onClick={toggleCart}
                  className="underline hover:opacity-70"
                >
                  View cart
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
