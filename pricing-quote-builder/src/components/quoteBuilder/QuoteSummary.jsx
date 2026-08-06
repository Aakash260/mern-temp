export default function QuoteSummary({
  selectedProduct,
  selectedTier,
  seats,
  termLength,
  basePrice,
  addonCost,
  discountAmount,
  total,
}) {
  return (
    <div className="bg-white rounded-xl shadow border p-6 h-fit sticky top-8">

      <h2 className="text-2xl font-bold mb-6">
        Quote Summary
      </h2>

      <div className="space-y-3">

        <div className="flex justify-between">
          <span>Product</span>
          <span>{selectedProduct || "-"}</span>
        </div>

        <div className="flex justify-between">
          <span>Tier</span>
          <span>{selectedTier || "-"}</span>
        </div>

        <div className="flex justify-between">
          <span>Seats</span>
          <span>{seats}</span>
        </div>

        <div className="flex justify-between">
          <span>Term</span>
          <span>{termLength}</span>
        </div>

      </div>

      <hr className="my-6"/>

      <div className="space-y-3">

        <div className="flex justify-between">
          <span>Base Price</span>
          <span>₹{basePrice}</span>
        </div>

        <div className="flex justify-between">
          <span>Add-ons</span>
          <span>₹{addonCost}</span>
        </div>

        <div className="flex justify-between text-red-600">
          <span>Discount</span>
          <span>-₹{discountAmount}</span>
        </div>

      </div>

      <hr className="my-6"/>

      <div className="flex justify-between">

        <span className="text-xl font-bold">
          Grand Total
        </span>

        <span className="text-3xl font-bold text-green-600">
          ₹{total}
        </span>

      </div>

      <button
        className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
      >
        Generate Quote
      </button>

    </div>
  );
}