import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";

export const metadata = {
  title: "About Us - AURÈLE",
  description: "Discover the story behind AURÈLE luxury fashion brand",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header onCategoryChange={() => {}} />

      <section className="py-20 px-8">
        <div className="max-w-4xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-16">
            <h1 className="font-heading text-6xl font-light tracking-wider mb-6">
              About AURÈLE
            </h1>
            <p className="text-xl font-light tracking-wide opacity-70 max-w-2xl mx-auto">
              A modern luxury fashion brand dedicated to timeless elegance and
              minimalist sophistication
            </p>
          </div>

          {/* Story */}
          <div className="mb-16">
            <h2 className="font-heading text-3xl font-light tracking-wider mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-lg font-light leading-relaxed opacity-80">
              <p>
                Founded in 2025, AURÈLE emerged from a vision to redefine luxury
                fashion through minimalist design and exceptional craftsmanship.
                Our name, derived from the Latin word &ldquo;aureolus&rdquo;
                meaning golden, represents our commitment to creating pieces
                that stand the test of time.
              </p>
              <p>
                We believe that true luxury lies in simplicity. Every piece in
                our collection is carefully curated to offer versatility,
                quality, and timeless appeal. From Italian leather to pure
                mulberry silk, we source only the finest materials from renowned
                artisans across Europe.
              </p>
              <p>
                AURÈLE is more than a fashion brand—it&apos;s a lifestyle
                philosophy. We create for those who appreciate the beauty of
                understated elegance and the confidence that comes from wearing
                pieces that are both contemporary and classic.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="font-heading text-xl font-light tracking-wider mb-3">
                Quality
              </h3>
              <p className="text-sm font-light opacity-70 leading-relaxed">
                Premium materials and exceptional craftsmanship in every piece
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🌿</div>
              <h3 className="font-heading text-xl font-light tracking-wider mb-3">
                Sustainability
              </h3>
              <p className="text-sm font-light opacity-70 leading-relaxed">
                Ethical production and environmentally conscious practices
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">💎</div>
              <h3 className="font-heading text-xl font-light tracking-wider mb-3">
                Timelessness
              </h3>
              <p className="text-sm font-light opacity-70 leading-relaxed">
                Designs that transcend trends and seasons
              </p>
            </div>
          </div>

          {/* Craftsmanship */}
          <div className="bg-gray-50 p-12 text-center">
            <h2 className="font-heading text-3xl font-light tracking-wider mb-4">
              Craftsmanship
            </h2>
            <p className="text-lg font-light leading-relaxed opacity-80 max-w-2xl mx-auto">
              Each AURÈLE piece is meticulously crafted by skilled artisans who
              share our passion for perfection. From the first sketch to the
              final stitch, we oversee every detail to ensure uncompromising
              quality.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
