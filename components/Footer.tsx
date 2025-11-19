export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-medium py-16 px-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-body text-sm font-normal tracking-widest uppercase mb-6">
              About AURÈLE
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm font-extralight opacity-60 hover:opacity-100 transition-smooth"
                >
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm font-extralight opacity-60 hover:opacity-100 transition-smooth"
                >
                  Sustainability
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm font-extralight opacity-60 hover:opacity-100 transition-smooth"
                >
                  Careers
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-body text-sm font-normal tracking-widest uppercase mb-6">
              Customer Service
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm font-extralight opacity-60 hover:opacity-100 transition-smooth"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm font-extralight opacity-60 hover:opacity-100 transition-smooth"
                >
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm font-extralight opacity-60 hover:opacity-100 transition-smooth"
                >
                  Size Guide
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-body text-sm font-normal tracking-widest uppercase mb-6">
              Connect
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm font-extralight opacity-60 hover:opacity-100 transition-smooth"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm font-extralight opacity-60 hover:opacity-100 transition-smooth"
                >
                  Pinterest
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm font-extralight opacity-60 hover:opacity-100 transition-smooth"
                >
                  Newsletter
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="text-center pt-8 border-t border-gray-medium">
          <p className="text-xs opacity-60">
            © 2025 AURÈLE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
