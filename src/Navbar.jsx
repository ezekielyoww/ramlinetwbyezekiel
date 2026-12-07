export default function Navbar({ activeFloor, onSelectFloor }) {
  return (
    <header className="sticky top-0 z-40 bg-[#DEAC3F] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src="/images/RAMLINElogo.png"
            alt="RAMLine Logo"
            className="h-10 w-auto object-contain"
          />
        </div>

        <nav className="flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/30 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => onSelectFloor("ground")}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition cursor-pointer ${
              activeFloor === "ground"
                ? "bg-[#004AAD] text-[#DEAC3F]"
                : "text-gray-600 hover:text-white"
            }`}
          >
            Ground Floor
          </button>
          <button
            type="button"
            onClick={() => onSelectFloor("seventh")}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition cursor-pointer ${
              activeFloor === "seventh"
                ? "bg-[#004AAD] text-[#DEAC3F]"
                : "text-gray-600 hover:text-white"
            }`}
          >
            7th Floor
          </button>
        </nav>
      </div>
    </header>
  );
}
