export default function StallCard({ stall, onSelectStall }) {
  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case "FAST":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "MODERATE":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "BUSY":
        return "bg-rose-100 text-rose-800 border-rose-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div
      className={`bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex flex-col justify-between transition ${
        stall.closed ? "opacity-75" : "hover:shadow-md hover:border-gray-300"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={stall.logo}
              alt={stall.name}
              className="w-12 h-12 rounded-xl object-cover border border-gray-200 bg-gray-50"
            />
            <div>
              <h3 className="font-bold text-base text-[#111111]">
                {stall.name}
              </h3>
              <p className="text-xs text-gray-500">{stall.hours}</p>
            </div>
          </div>

          {stall.closed ? (
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-gray-200 text-gray-700">
              CLOSED
            </span>
          ) : (
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusBadgeStyle(
                stall.status
              )}`}
            >
              <span className="h-2 w-2 rounded-full bg-current" />
              {stall.status}
            </span>
          )}
        </div>

        {stall.closed ? (
          <p className="mt-4 text-xs text-gray-600 bg-gray-100 rounded-lg p-2.5">
            {stall.closedMessage}
          </p>
        ) : (
          <div className="mt-4 space-y-1.5 text-xs text-gray-600">
            <p className="font-semibold text-[#1B1D4D]">
              Est. Wait: {stall.waitTime}
            </p>
            <p>
              <span className="font-medium text-gray-800">Popular:</span>{" "}
              {stall.popular}
            </p>
            {stall.soldOutText && (
              <p className="text-amber-700 font-medium">{stall.soldOutText}</p>
            )}
          </div>
        )}
      </div>

      <button
        type="button"
        disabled={stall.closed}
        onClick={() => onSelectStall(stall)}
        className={`mt-5 w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition ${
          stall.closed
            ? "bg-gray-200 text-gray-500 cursor-not-allowed"
            : "bg-[#004AAD] text-[#DEAC3F] hover:bg-[#121438] cursor-pointer"
        }`}
      >
        {stall.closed ? "Currently Closed" : "View Menu"}
      </button>
    </div>
  );
}