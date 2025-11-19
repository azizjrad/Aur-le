"use client";

export default function Hero() {
  const scrollToProducts = () => {
    const productsSection = document.getElementById("products-section");
    productsSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-[90vh] flex items-center justify-center bg-white overflow-hidden border-b border-gray-medium">
      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px)",
        }}
      />

      <div className="text-center z-10 animate-fadeInUp px-4">
        <h1 className="font-heading text-6xl md:text-8xl font-light tracking-[0.2em] mb-4">
          WINTER 2025
        </h1>
        <p className="font-body text-base md:text-xl font-extralight tracking-[0.15em] mb-12 opacity-90">
          MINIMALIST ELEGANCE
        </p>
        <button
          onClick={scrollToProducts}
          className="bg-black text-white px-12 py-4 text-sm tracking-widest uppercase font-normal hover:bg-white hover:text-black border-2 border-black transition-smooth"
        >
          Explore Collection
        </button>
      </div>
    </section>
  );
}
