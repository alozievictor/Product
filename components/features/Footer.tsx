import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E7EB] bg-[#FCFDFC]">
      <div className="w-[90%] md:w-[85%] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#6B7280]">
            © {year} Product Explorer. Built for smarter product discovery.
          </p>

          <div className="flex items-center gap-4 text-sm">
            <Link
              href="/products"
              className="text-[#111827] hover:text-[#7C3AED] transition-colors"
            >
              Browse Products
            </Link>
            <Link
              href="/"
              className="text-[#111827] hover:text-[#7C3AED] transition-colors"
            >
              Home
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
