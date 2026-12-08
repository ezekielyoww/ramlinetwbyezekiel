import { useState } from "react";
import Navbar from "./Navbar";
import MenuModal from "./MenuModal";
import CartModal from "./CartModal";
import StallCard from "./StallCard";
import { stallsData, seventhFloorStalls } from "./stallsData";

const normalizeSearchText = (text) => text.toLowerCase().replace(/['’]/g, "");

export default function App() {
  const [activeFloor, setActiveFloor] = useState("ground");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStall, setSelectedStall] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartItems = Object.values(cart);
  const cartItemCount = cartItems.reduce(
    (total, entry) => total + entry.quantity,
    0
  );

  const changeCartQuantity = (item, amount, stallName) => {
    setCart((current) => {
      const currentQuantity = current[item.id]?.quantity ?? 0;
      const nextQuantity = Math.min(
        item.stock,
        Math.max(0, currentQuantity + amount)
      );

      if (nextQuantity === 0) {
        const nextCart = { ...current };
        delete nextCart[item.id];
        return nextCart;
      }

      return {
        ...current,
        [item.id]: { item, quantity: nextQuantity, stallName },
      };
    });
  };

  const currentStalls =
    activeFloor === "ground" ? stallsData : seventhFloorStalls;
  const searchTerm = normalizeSearchText(searchQuery.trim());

  const filteredStalls = currentStalls.filter((stall) => {
    const matchesCategory =
      selectedCategory === "all" || stall.category === selectedCategory;
    const searchableText = normalizeSearchText(
      [
        stall.name,
        stall.category,
        stall.popular,
        ...(stall.menu ?? []).map((item) => item.name),
      ].join(" ")
    );

    return matchesCategory && searchableText.includes(searchTerm);
  });

  return (
    <div className="min-h-screen bg-[#EDEDED] text-[#111111]">
      <Navbar activeFloor={activeFloor} onSelectFloor={setActiveFloor} />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl font-bold text-black">
              {activeFloor === "ground"
                ? "Stalls in the Ground Floor"
                : "Stalls in the 7th Floor"}
            </h1>
            <p className="text-xs text-gray-600">
              Select a stall to browse its menu and order
            </p>
          </div>

          <div className="flex items-center gap-2">
            {[
              { id: "all", label: "All" },
              { id: "rice-meals", label: "Rice Meals" },
              { id: "snacks", label: "Snacks" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[#004AAD] text-[#DEAC3F]"
                    : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <form
            className="w-full max-w-md"
            onSubmit={(event) => event.preventDefault()}
          >
            <label
              htmlFor="search"
              className="sr-only mb-2.5 block text-sm font-medium text-heading"
            >
              Search
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3">
                <svg
                  className="h-4 w-4 text-body"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                    d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                  />
                </svg>
              </div>
              <input
                type="text"
                id="search"
                className="block w-full rounded-xl border border-gray-300 bg-white p-3 ps-10 pe-16 text-sm text-gray-900 shadow-sm placeholder:text-gray-500 focus:border-[#004AAD] focus:outline-none focus:ring-2 focus:ring-[#004AAD]/20"
                placeholder="Search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              <button
                type="submit"
                className="absolute end-1.5 bottom-1.5 rounded border border-transparent bg-brand px-3 py-1.5 text-xs font-medium leading-5 text-white shadow-xs hover:bg-brand-strong focus:outline-none focus:ring-4 focus:ring-brand-medium"
              >
                Search
              </button>
            </div>
          </form>
          {cartItemCount > 0 && !isCartOpen && (
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="ml-0 flex h-[46px] shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#DEAC3F] px-5 text-sm font-bold text-[#004AAD] shadow-xs hover:bg-[#F3AE00]"
            >
              View Cart
            </button>
          )}
        </div>

        {filteredStalls.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-600">
            No stalls found. Try another search or category.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredStalls.map((stall) => (
              <StallCard
                key={stall.id}
                stall={stall}
                onSelectStall={setSelectedStall}
              />
            ))}
          </div>
        )}
      </main>
      {selectedStall && (
        <MenuModal
          stall={selectedStall}
          onClose={() => setSelectedStall(null)}
          cart={cart}
          onQuantityChange={changeCartQuantity}
        />
      )}
      {isCartOpen && (
        <CartModal
          cartItems={cartItems}
          onClose={() => setIsCartOpen(false)}
          onQuantityChange={changeCartQuantity}
        />
      )}
    </div>
  );
}