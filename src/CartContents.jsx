import { useState } from "react";

const RESERVATION_FEE = 10;

export default function CartContents({
  cartItems,
  onQuantityChange,
  onRequestRemove,
  onPlaceOrder,
  onBackToMenu,
}) {
  const [paymentMethod, setPaymentMethod] = useState("counter");
  const [kitchenNotes, setKitchenNotes] = useState("");
  const subtotal = cartItems.reduce(
    (total, entry) => total + entry.item.price * entry.quantity,
    0
  );

  const removeOne = (item, quantity, stallId, stallName) => {
    if (quantity === 1) {
      onRequestRemove({ item, stallId, stallName });
      return;
    }

    onQuantityChange(item, -1, { id: stallId, name: stallName });
  };

  return (
    <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
      {onBackToMenu && (
        <button
          type="button"
          onClick={onBackToMenu}
          className="text-sm font-semibold text-[#1E4F99] transition hover:text-[#173F7B]"
        >
          ← Back to menu
        </button>
      )}

      {cartItems.length === 0 ? (
        <p className="rounded-2xl bg-white py-8 text-center text-sm text-gray-600 shadow-sm">
          Your cart is empty.
        </p>
      ) : (
        <>
          {cartItems.map(({ item, quantity, stallId, stallName }) => (
            <article
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-2xl bg-white p-3 shadow-[0_5px_16px_rgba(27,52,91,0.08)]"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-16 w-16 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-extrabold text-[#25282D]">
                  {item.name} x {quantity}
                </h3>
                <p className="truncate text-xs text-gray-500">{stallName}</p>
                <p className="mt-1 text-xs text-gray-500">
                  ₱{item.price.toFixed(2)} each
                </p>
                {quantity >= item.stock && (
                  <p
                    role="status"
                    className="mt-1 text-[11px] font-semibold text-amber-700"
                  >
                    Maximum available quantity reached.
                  </p>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-1 rounded-full bg-[#EEF2FA] p-1">
                <button
                  type="button"
                  onClick={() => removeOne(item, quantity, stallId, stallName)}
                  aria-label={`Remove one ${item.name}`}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1E4F99] text-lg font-bold text-white transition hover:bg-[#173F7B]"
                >
                  −
                </button>
                <span
                  aria-live="polite"
                  className="min-w-4 text-center text-sm font-bold text-[#25282D]"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  disabled={quantity >= item.stock}
                  onClick={() =>
                    onQuantityChange(item, 1, { id: stallId, name: stallName })
                  }
                  aria-label={`Add one ${item.name}`}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1E4F99] text-lg font-bold text-white transition hover:bg-[#173F7B] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  +
                </button>
              </div>
            </article>
          ))}

          <section
            aria-label="Order total"
            className="space-y-2 rounded-2xl bg-white p-4 text-sm shadow-[0_5px_16px_rgba(27,52,91,0.08)]"
          >
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>₱{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Reservation fee</span>
              <span>₱{RESERVATION_FEE.toFixed(2)}</span>
            </div>
            <div className="border-t border-dashed border-gray-300 pt-2">
              <div className="flex justify-between font-extrabold text-[#17191C]">
                <span>Total</span>
                <span>₱{(subtotal + RESERVATION_FEE).toFixed(2)}</span>
              </div>
            </div>
          </section>

          <fieldset className="space-y-3 rounded-2xl bg-white p-4 shadow-[0_5px_16px_rgba(27,52,91,0.08)]">
            <legend className="sr-only">Payment method</legend>
            <p className="text-sm font-extrabold text-[#25282D]">
              Payment method
            </p>
            <div className="flex items-center gap-3 text-sm font-semibold text-[#30343A]">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF2FA]">
                <img
                  src="/images/gcashlogo.jpg"
                  alt=""
                  className="h-6 w-6 rounded-md object-cover"
                />
              </span>
              <label htmlFor="payment-gcash" className="flex-1 cursor-pointer">
                GCash
              </label>
              <a
                href="https://gcash.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#1E4F99] px-2.5 py-1 text-[10px] font-bold text-[#FFBD00]"
              >
                Link account
              </a>
              <input
                id="payment-gcash"
                type="radio"
                name="payment-method"
                value="gcash"
                checked={paymentMethod === "gcash"}
                onChange={() => setPaymentMethod("gcash")}
                className="h-[18px] w-[18px] accent-[#1E4F99]"
              />
            </div>
            <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold text-[#30343A]">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF2FA] text-[#30343A]">
                <img
                  src="/images/cashreglogo.png"
                  alt=""
                  className="h-6 w-6 object-contain"
                />
              </span>
              <span className="flex-1">Pay at the counter</span>
              <input
                type="radio"
                name="payment-method"
                value="counter"
                checked={paymentMethod === "counter"}
                onChange={() => setPaymentMethod("counter")}
                className="h-[18px] w-[18px] accent-[#1E4F99]"
              />
            </label>
          </fieldset>

          <section className="rounded-2xl bg-white p-4 shadow-[0_5px_16px_rgba(27,52,91,0.08)]">
            <label
              htmlFor="kitchen-notes"
              className="mb-2 block text-sm font-extrabold text-[#25282D]"
            >
              Notes for the kitchen
            </label>
            <textarea
              id="kitchen-notes"
              value={kitchenNotes}
              onChange={(event) => setKitchenNotes(event.target.value)}
              placeholder="e.g. no onions, extra sauce..."
              rows={2}
              className="block min-h-[72px] w-full resize-y rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 placeholder:text-gray-500 focus:border-[#1E4F99] focus:outline-none focus:ring-2 focus:ring-[#1E4F99]/20"
            />
            <p className="mt-1 text-xs text-gray-500">
              Be sure to include relevant details.
            </p>
          </section>

          <button
            type="button"
            onClick={() => onPlaceOrder({ paymentMethod, kitchenNotes })}
            className="w-full rounded-xl bg-[#1E4F99] px-5 py-3 text-sm font-extrabold text-[#FFBD00] transition hover:bg-[#173F7B]"
          >
            Place Pre Order
          </button>
        </>
      )}
    </div>
  );
}
