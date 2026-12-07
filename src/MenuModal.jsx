import { useEffect, useState } from "react";

function getClosingTime(hours) {
  const closingTime = hours?.split(/\s*[–-]\s*/).at(-1);
  return closingTime?.replace(/^0(?=\d)/, "").replace(/:00(?=\s)/, "") ?? "";
}

const statusStyles = {
  FAST: "bg-emerald-50 text-emerald-700",
  MODERATE: "bg-amber-50 text-amber-700",
  BUSY: "bg-rose-50 text-rose-700",
};

export default function MenuModal({ stall, onClose }) {
  const [quantities, setQuantities] = useState({});
  const menuItems = stall.menu ?? [];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const changeQuantity = (itemId, amount) => {
    setQuantities((current) => {
      const nextQuantity = Math.max(0, (current[itemId] ?? 0) + amount);
      return { ...current, [itemId]: nextQuantity };
    });
  };

  const closingTime = getClosingTime(stall.hours);
  const statusStyle =
    statusStyles[stall.status] ?? "bg-gray-100 text-gray-700";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-1 sm:p-6"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={`menu-title-${stall.id}`}
        className="flex h-[calc(100dvh-8px)] w-full max-w-[420px] flex-col overflow-hidden rounded-2xl border-t-4 border-[#FFE7A0] bg-[#F0F0F0] shadow-2xl sm:h-[90vh]"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="relative flex shrink-0 flex-col items-center bg-white px-6 pb-4 pt-5 text-center">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="absolute right-4 top-3 rounded-full p-1 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>

          <img
            src={stall.logo}
            alt=""
            className="h-[76px] w-[76px] rounded-full border-2 border-gray-900 object-cover shadow-md"
          />
          <h2
            id={`menu-title-${stall.id}`}
            className="mt-2 text-2xl font-extrabold text-black"
          >
            {stall.name}
          </h2>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-sm">
            {stall.status && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${statusStyle}`}
              >
                <span className="h-2 w-2 rounded-full bg-current" />
                {stall.status} {stall.waitTime}
              </span>
            )}
            {closingTime && (
              <span className="text-gray-600">
                {stall.status && (
                  <span className="mr-2 text-gray-400">|</span>
                )}
                Open until {closingTime}
              </span>
            )}
          </div>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6 pt-4">
          {menuItems.length === 0 ? (
            <p className="py-6 text-sm text-gray-600">
              No menu items available.
            </p>
          ) : (
            <div className="space-y-3">
              {menuItems.map((item) => {
                const quantity = quantities[item.id] ?? 0;

                return (
                  <article
                    key={item.id}
                    className="flex min-h-[136px] items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_6px_18px_rgba(0,0,0,0.08)]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className={`h-24 w-24 shrink-0 rounded-xl object-cover ${
                        item.soldOut ? "grayscale opacity-40" : ""
                      }`}
                    />
                    <div
                      className={`flex min-w-0 flex-1 flex-col self-stretch ${
                        item.soldOut ? "text-gray-400" : ""
                      }`}
                    >
                      <h4
                        className={`text-base font-extrabold leading-tight ${
                          item.soldOut ? "text-gray-400" : "text-black"
                        }`}
                      >
                        {item.name}
                      </h4>
                      <p className="mt-1 line-clamp-2 text-sm leading-snug text-gray-600">
                        {item.description}
                      </p>
                      <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                        <span
                          className={`text-base font-extrabold ${
                            item.soldOut ? "text-blue-300" : "text-[#004AAD]"
                          }`}
                        >
                          ₱{item.price}
                        </span>
                        {item.soldOut ? (
                          <span className="shrink-0 rounded-xl bg-rose-100 px-2.5 py-2 text-xs font-extrabold uppercase text-rose-700">
                            Sold Out
                          </span>
                        ) : quantity === 0 ? (
                          <button
                            type="button"
                            onClick={() => changeQuantity(item.id, 1)}
                            className="shrink-0 rounded-full bg-[#FFBD00] px-5 py-2 text-sm font-extrabold text-[#004AAD] transition hover:bg-[#F3AE00]"
                          >
                            Add
                          </button>
                        ) : (
                          <div className="flex shrink-0 items-center gap-2">
                            <button
                              type="button"
                              onClick={() => changeQuantity(item.id, -1)}
                              aria-label={`Remove one ${item.name}`}
                              className="h-8 w-8 rounded-full bg-gray-100 font-bold text-gray-800"
                            >
                              −
                            </button>
                            <span
                              aria-live="polite"
                              className="min-w-4 text-center text-sm font-bold"
                            >
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => changeQuantity(item.id, 1)}
                              aria-label={`Add one ${item.name}`}
                              className="h-8 w-8 rounded-full bg-[#FFBD00] font-bold text-[#004AAD]"
                            >
                              +
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
