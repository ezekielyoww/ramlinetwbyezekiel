export default function OrderConfirmation({
  order,
  onClose,
  onMarkPickedUp,
}) {
  const isCompleted = order.status === "completed";
  const statusSteps = [
    {
      title: "Order Received",
      description: `${order.stallName} has your order`,
      complete: true,
    },
    {
      title: "Preparing",
      description: "Your food is being cooked fresh",
      complete: true,
    },
    {
      title: "Ready for Pickup",
      description: "Head to the stall window",
      complete: isCompleted,
      current: !isCompleted,
    },
    {
      title: "Completed",
      description: "Your order has been picked up",
      complete: isCompleted,
    },
  ];

  return (
    <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-[#F0F0F0] p-3">
      <section className="relative rounded-2xl bg-[#1E4F99] px-4 py-4 text-center text-white">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close order status"
          className="absolute right-3 top-3 rounded-full p-1 transition hover:bg-white/10"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
        <p className="pr-6 text-[10px] font-extrabold uppercase tracking-wide">
          Order #{order.number} | {order.stallName}
        </p>
        <h2
          id="order-confirmation-title"
          className="mt-1 text-4xl font-black leading-none text-[#FFBD00]"
        >
          {isCompleted ? "COMPLETED" : "READY!"}
        </h2>
        <p className="mt-1 text-xs font-semibold">
          {isCompleted ? "Order picked up" : "Estimated time until ready"}
        </p>
        <p className="mt-3 rounded-full bg-white/15 px-3 py-2 text-[11px] font-semibold">
          {isCompleted ? "Picked up from " : "Pickup at "}
          {order.floorName}, {order.stallName}
        </p>
      </section>

      <section
        aria-label="Order progress"
        className="rounded-2xl bg-white p-4 shadow-[0_5px_16px_rgba(27,52,91,0.08)]"
      >
        <ol className="space-y-3">
          {statusSteps.map((step, index) => (
            <li key={step.title} className="flex items-start gap-3">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                  step.complete
                    ? "bg-[#35AA62] text-white"
                    : step.current
                      ? "bg-[#FFBD00] text-[#17191C]"
                      : "bg-gray-300 text-white"
                }`}
              >
                {step.complete ? "✓" : index + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className={`block text-sm font-extrabold ${
                    step.complete
                      ? "text-[#25964E]"
                      : step.current
                        ? "text-[#D59A00]"
                        : "text-gray-400"
                  }`}
                >
                  {step.title}
                </span>
                <span className="mt-0.5 block text-xs text-gray-500">
                  {step.description}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl bg-white p-4 shadow-[0_5px_16px_rgba(27,52,91,0.08)]">
        <h3 className="mb-2 text-sm font-extrabold text-[#17191C]">
          Order Summary
        </h3>
        <div className="space-y-2 text-sm text-gray-600">
          {order.items.map(({ item, quantity }) => (
            <div key={item.id} className="flex justify-between gap-3">
              <span className="min-w-0 truncate">
                {item.name} x{quantity}
              </span>
              <span className="shrink-0">
                ₱{(item.price * quantity).toFixed(2)}
              </span>
            </div>
          ))}
          <div className="flex justify-between border-b border-dashed border-gray-300 pb-2">
            <span>Reservation fee</span>
            <span>₱{order.reservationFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-extrabold text-[#17191C]">
            <span>Total</span>
            <span>₱{order.total.toFixed(2)}</span>
          </div>
        </div>
      </section>

      <section className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-[0_5px_16px_rgba(27,52,91,0.08)]">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF2FA] text-[#30343A]">
          <img
            src={
              order.paymentMethod === "gcash"
                ? "/images/gcashlogo.jpg"
                : "/images/cashreglogo.png"
            }
            alt=""
            className="h-6 w-6 object-contain"
          />
        </span>
        <span className="flex-1 text-sm font-extrabold text-[#17191C]">
          {order.paymentMethod === "gcash" ? "GCash" : "Pay at counter"}
        </span>
        <span
          className={`rounded-full px-3 py-1.5 text-[10px] font-extrabold ${
            order.paymentStatus === "paid"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-[#E4EEFC] text-[#54709B]"
          }`}
        >
          {order.paymentStatus === "paid" ? "PAID" : "UNPAID"}
        </span>
      </section>
      {onMarkPickedUp &&
        (isCompleted ? (
          <p
            role="status"
            className="rounded-xl bg-emerald-50 px-4 py-3 text-center text-sm font-bold text-emerald-700"
          >
            This order has been marked as picked up.
          </p>
        ) : (
          <button
            type="button"
            onClick={onMarkPickedUp}
            className="w-full rounded-xl bg-[#1E4F99] px-5 py-3 text-sm font-extrabold text-[#FFBD00] transition hover:bg-[#173F7B]"
          >
            Mark as Picked Up
          </button>
        ))}
    </div>
  );
}
