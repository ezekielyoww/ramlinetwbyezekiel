import { useEffect, useState } from "react";
import CartContents from "./CartContents";
import OrderConfirmation from "./OrderConfirmation";

const RESERVATION_FEE = 10;

export default function CartModal({
  cartItems,
  onClose,
  onQuantityChange,
  onOrderPlaced,
  orderNumber,
}) {
  const [pendingRemoval, setPendingRemoval] = useState(null);
  const [submittedOrder, setSubmittedOrder] = useState(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      if (pendingRemoval) {
        setPendingRemoval(null);
        return;
      }

      onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, pendingRemoval]);

  const handlePlaceOrder = ({ paymentMethod, kitchenNotes }) => {
    const firstItem = cartItems[0];
    if (!firstItem) return;

    const subtotal = cartItems.reduce(
      (total, entry) => total + entry.item.price * entry.quantity,
      0
    );

    const order = {
      number: orderNumber,
      status: "ready",
      stallId: firstItem.stallId,
      stallName: firstItem.stallName,
      floorName: firstItem.floorName,
      items: cartItems,
      subtotal,
      reservationFee: RESERVATION_FEE,
      total: subtotal + RESERVATION_FEE,
      paymentMethod,
      paymentStatus: paymentMethod === "gcash" ? "paid" : "unpaid",
      kitchenNotes,
    };

    setSubmittedOrder(order);
    onOrderPlaced(order);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-1 sm:p-6"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={
          submittedOrder ? "order-confirmation-title" : "cart-modal-title"
        }
        className="relative flex h-[calc(100dvh-8px)] w-full max-w-[420px] flex-col overflow-hidden rounded-2xl border border-[#DCE5F2] bg-[#EDF2FA] shadow-2xl sm:h-[90vh]"
        onClick={(event) => event.stopPropagation()}
      >
        {submittedOrder ? (
          <OrderConfirmation order={submittedOrder} onClose={onClose} />
        ) : (
          <>
            <header className="flex shrink-0 items-center gap-4 bg-white px-5 py-4">
              <button
                type="button"
                onClick={onClose}
                className="flex items-center gap-1 text-sm font-semibold text-[#1E4F99] transition hover:text-[#173F7B]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m15 18-6-6 6-6M9 12h12" />
                </svg>
                Back
              </button>
              <h2
                id="cart-modal-title"
                className="flex-1 text-center text-lg font-extrabold text-[#17191C]"
              >
                Your Cart
              </h2>
              <span aria-hidden="true" className="w-[52px]" />
            </header>
            <CartContents
              cartItems={cartItems}
              onQuantityChange={onQuantityChange}
              onRequestRemove={setPendingRemoval}
              onPlaceOrder={handlePlaceOrder}
            />
          </>
        )}
        {!submittedOrder && pendingRemoval && (
          <div
            className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 p-4"
            onClick={() => setPendingRemoval(null)}
          >
            <section
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="remove-item-title"
              aria-describedby="remove-item-description"
              className="w-full max-w-[320px] rounded-2xl bg-white p-5 shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <h3
                id="remove-item-title"
                className="text-base font-extrabold text-[#17191C]"
              >
                Remove item?
              </h3>
              <p
                id="remove-item-description"
                className="mt-2 text-sm text-gray-600"
              >
                Are you sure you want to remove {pendingRemoval.item.name} from
                your cart?
              </p>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  autoFocus
                  onClick={() => setPendingRemoval(null)}
                  className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onQuantityChange(
                      pendingRemoval.item,
                      -1,
                      {
                        id: pendingRemoval.stallId,
                        name: pendingRemoval.stallName,
                      }
                    );
                    setPendingRemoval(null);
                  }}
                  className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700"
                >
                  Remove
                </button>
              </div>
            </section>
          </div>
        )}
      </section>
    </div>
  );
}
