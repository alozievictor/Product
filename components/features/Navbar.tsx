import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[#FCFDFC] shadow-xs flex justify-center items-center">
      <div className="w-[95%] md:w-[85%] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="text-lg font-medium text-[#111827] hover:text-[#7C3AED] transition-colors"
          >
            Product Explorer
          </Link>

          <div className="flex items-center gap-4">
          
            <div className="w-8 h-8 rounded-full bg-[#EDE9FE] flex items-center justify-center">
              <span className="text-xs font-semibold text-[#7C3AED]">P</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
