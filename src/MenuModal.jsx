import { useEffect, useState } from "react";

const statusStyles = {
  FAST: "bg-emerald-50 text-emerald-700",
  MODERATE: "bg-amber-50 text-amber-700",
  BUSY: "bg-rose-50 text-rose-700",
};

export default function MenuModal({ stall, onClose, cart, onQuantityChange }) {
  const [showCart, setShowCart] = useState(false);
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

  const closingTime = stall.closingTime;
  const cartItems = Object.values(cart);
  const cartItemCount = cartItems.reduce(
    (total, entry) => total + entry.quantity,
    0
  );
  const subtotal = cartItems.reduce(
    (total, entry) => total + entry.item.price * entry.quantity,
    0
  );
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
          {showCart ? (
            <div className="space-y-3">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-black">Your Cart</h3>
                <span className="text-sm font-semibold text-gray-600">
                  {cartItemCount} {cartItemCount === 1 ? "item" : "items"}
                </span>
              </div>
              {cartItems.map(({ item, quantity, stallName }) => {

                return (
                  <article
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-xl bg-white p-4 shadow-sm"
                  >
                    <div className="min-w-0">
                      <h4 className="truncate font-bold text-black">
                        {item.name}
                      </h4>
                      <p className="mt-1 text-xs text-gray-500">{stallName}</p>
                      <p className="mt-1 text-sm text-gray-600">
                        {quantity} × ₱{item.price.toFixed(2)}
                      </p>
                    </div>
                    <span className="shrink-0 font-extrabold text-[#004AAD]">
                      ₱{(quantity * item.price).toFixed(2)}
                    </span>
                  </article>
                );
              })}
            </div>
          ) : menuItems.length === 0 ? (
            <p className="py-6 text-sm text-gray-600">
              No menu items available.
            </p>
          ) : (
            <div className="space-y-3">
              {menuItems.map((item) => {
                const quantity = cart[item.id]?.quantity ?? 0;
                const isSoldOut = item.soldOut || item.stock === 0;

                return (
                  <article
                    key={item.id}
                    className="flex min-h-[136px] items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_6px_18px_rgba(0,0,0,0.08)]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className={`h-24 w-24 shrink-0 rounded-xl object-cover ${
                        isSoldOut ? "grayscale opacity-40" : ""
                      }`}
                    />
                    <div
                      className={`flex min-w-0 flex-1 flex-col self-stretch ${
                        isSoldOut ? "text-gray-400" : ""
                      }`}
                    >
                      <h4
                        className={`text-base font-extrabold leading-tight ${
                          isSoldOut ? "text-gray-400" : "text-black"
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
                            isSoldOut ? "text-blue-300" : "text-[#004AAD]"
                          }`}
                        >
                          ₱{item.price}
                        </span>
                        {isSoldOut ? (
                          <span className="shrink-0 rounded-xl bg-rose-100 px-2.5 py-2 text-xs font-extrabold uppercase text-rose-700">
                            Sold Out
                          </span>
                        ) : quantity === 0 ? (
                          <button
                            type="button"
                            onClick={() => onQuantityChange(item, 1, stall.name)}
                            className="shrink-0 rounded-full bg-[#FFBD00] px-5 py-2 text-sm font-extrabold text-[#004AAD] transition hover:bg-[#F3AE00]"
                          >
                            Add
                          </button>
                        ) : (
                          <div className="flex h-9 shrink-0 items-center gap-1 rounded-full bg-[#EEF2FA] px-1">
                            <button
                              type="button"
                              onClick={() =>
                                onQuantityChange(item, -1, stall.name)
                              }
                              aria-label={`Remove one ${item.name}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1E4F99] text-xl font-bold text-white transition hover:bg-[#173F7B]"
                            >
                              −
                            </button>
                            <span
                              aria-live="polite"
                              className="min-w-4 text-center text-base font-extrabold text-[#004AAD]"
                            >
                              {quantity}
                            </span>
                            <button
                              type="button"
                              disabled={quantity >= item.stock}
                              onClick={() =>
                                onQuantityChange(item, 1, stall.name)
                              }
                              aria-label={`Add one ${item.name}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1E4F99] text-xl font-bold text-white transition hover:bg-[#173F7B] disabled:cursor-not-allowed disabled:opacity-40"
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

        {cartItemCount > 0 && (
          <div className="mx-3 mb-3 flex shrink-0 items-center justify-between gap-3 rounded-2xl bg-[#1E4F99] px-4 py-3 text-white shadow-lg">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFBD00] text-lg font-extrabold text-[#004AAD]">
                {cartItemCount}
              </span>
              <div className="min-w-0">
                <p className="text-sm text-white/80">Subtotal</p>
                <p className="text-xl font-extrabold leading-tight">
                  ₱{subtotal.toFixed(2)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowCart((current) => !current)}
              className="shrink-0 rounded-xl bg-[#FFBD00] px-4 py-3 text-sm font-extrabold text-[#004AAD] transition hover:bg-[#F3AE00] sm:px-5 sm:text-base"
            >
              {showCart ? "Back to Menu" : "View Cart"}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
