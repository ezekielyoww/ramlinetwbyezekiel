import { useState } from "react";
import Navbar from "./Navbar";
import StallCard from "./StallCard";
import { stallsData, seventhFloorStalls } from "./stallsData";

export default function App() {
  const [activeFloor, setActiveFloor] = useState("ground");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStall, setSelectedStall] = useState(null);

  const currentStalls =
    activeFloor === "ground" ? stallsData : seventhFloorStalls;

  const filteredStalls =
    selectedCategory === "all"
      ? currentStalls
      : currentStalls.filter((stall) => stall.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#EDEDED] text-[#111111]">
      <Navbar activeFloor={activeFloor} onSelectFloor={setActiveFloor} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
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
                    ? "bg-[#1B1D4D] text-white"
                    : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredStalls.map((stall) => (
            <StallCard
              key={stall.id}
              stall={stall}
              onSelectStall={setSelectedStall}
            />
          ))}
        </div>

        {selectedStall && (
          <div className="mt-6 p-4 rounded-xl bg-white border border-gray-200 text-xs">
            Selected stall: <strong>{selectedStall.name}</strong> (MenuModal
            next!)
          </div>
        )}
      </main>
    </div>
  );
}