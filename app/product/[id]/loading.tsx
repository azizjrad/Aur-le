export default function ProductLoading() {
  return (
    <section className="py-12 px-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Image skeleton */}
          <div className="space-y-4">
            <div className="w-full aspect-[3/4] bg-gray-200 animate-pulse"></div>
            <div className="w-full aspect-[3/4] bg-gray-200 animate-pulse"></div>
          </div>

          {/* Info skeleton */}
          <div className="space-y-4">
            <div className="h-12 bg-gray-200 animate-pulse w-3/4"></div>
            <div className="h-8 bg-gray-200 animate-pulse w-1/4"></div>
            <div className="h-24 bg-gray-200 animate-pulse"></div>
            <div className="h-12 bg-gray-200 animate-pulse w-1/2"></div>
            <div className="flex gap-4">
              <div className="h-12 w-20 bg-gray-200 animate-pulse"></div>
              <div className="h-12 w-20 bg-gray-200 animate-pulse"></div>
              <div className="h-12 w-20 bg-gray-200 animate-pulse"></div>
            </div>
            <div className="h-14 bg-gray-200 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
