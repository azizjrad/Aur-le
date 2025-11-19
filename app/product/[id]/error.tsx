"use client";

import Link from "next/link";

export default function ProductError() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="font-heading text-5xl font-light tracking-wider mb-4">
          Product Not Found
        </h1>
        <p className="text-lg mb-8 opacity-70">
          This product doesn't exist or is no longer available.
        </p>
        <Link
          href="/"
          className="inline-block bg-black text-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-white hover:text-black border-2 border-black transition-smooth"
        >
          Browse Collection
        </Link>
      </div>
    </div>
  );
}
