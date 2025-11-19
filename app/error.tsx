"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="font-heading text-6xl font-light tracking-wider mb-4">
          Error
        </h1>
        <p className="text-lg mb-8 opacity-70">
          Something went wrong. Please try again.
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={reset}
            className="bg-black text-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-white hover:text-black border-2 border-black transition-smooth"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="bg-white text-black px-8 py-3 text-sm tracking-widest uppercase hover:bg-black hover:text-white border-2 border-black transition-smooth"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
