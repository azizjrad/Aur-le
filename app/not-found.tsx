import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="font-heading text-9xl font-light tracking-wider mb-4">
          404
        </h1>
        <h2 className="font-heading text-3xl font-light tracking-wider mb-4">
          Page Not Found
        </h2>
        <p className="text-lg mb-8 opacity-70">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block bg-black text-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-white hover:text-black border-2 border-black transition-smooth"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
