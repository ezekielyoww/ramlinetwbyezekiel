import { useEffect } from "react";

export default function CartModal({ cartItems, onClose, onQuantityChange }) {
  const subtotal = cartItems.reduce(
    (total, entry) => total + entry.item.price * entry.quantity,
    0
  );
  const itemCount = cartItems.reduce(
    (total, entry) => total + entry.quantity,
    0
  );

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-1 sm:p-6"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-modal-title"
        className="flex h-[calc(100dvh-8px)] w-full max-w-[420px] flex-col overflow-hidden rounded-2xl bg-[#F0F0F0] shadow-2xl sm:h-[90vh]"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="flex shrink-0 items-center justify-between bg-white px-5 py-4">
          <div>
            <h2
              id="cart-modal-title"
              className="text-xl font-extrabold text-black"
            >
              Your Cart
            </h2>
            <p className="text-sm text-gray-600">
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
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
        </header>

        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4">
          {cartItems.length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-600">
              Your cart is empty.
            </p>
          ) : (
            cartItems.map(({ item, quantity, stallName }) => (
              <article
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-xl bg-white p-3 shadow-sm"
              >
                <div className="min-w-0">
                  <h3 className="truncate font-bold text-black">{item.name}</h3>
                  <p className="truncate text-xs text-gray-500">{stallName}</p>
                  <p className="mt-1 text-sm font-semibold text-[#004AAD]">
                    ₱{(item.price * quantity).toFixed(2)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2 rounded-full bg-[#EEF2FA] p-1">
                  <button
                    type="button"
                    onClick={() => onQuantityChange(item, -1, stallName)}
                    aria-label={`Remove one ${item.name}`}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1E4F99] text-lg font-bold text-white"
                  >
                    −
                  </button>
                  <span
                    aria-live="polite"
                    className="min-w-4 text-center text-sm font-bold text-[#004AAD]"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    disabled={quantity >= item.stock}
                    onClick={() => onQuantityChange(item, 1, stallName)}
                    aria-label={`Add one ${item.name}`}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1E4F99] text-lg font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
              </article>
            ))
          )}
        </div>

        {itemCount > 0 && (
          <footer className="flex shrink-0 items-center justify-between gap-3 bg-[#1E4F99] px-5 py-4 text-white">
            <div>
              <p className="text-sm text-white/80">Subtotal</p>
              <p className="text-2xl font-extrabold">₱{subtotal.toFixed(2)}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-[#FFBD00] px-5 py-3 text-sm font-extrabold text-[#004AAD] transition hover:bg-[#F3AE00]"
            >
              Continue shopping
            </button>
          </footer>
        )}
      </section>
    </div>
  );
}
