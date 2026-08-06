"use client";

export default function FeatureSelection({
  quoteFeatures,
  selectedAddons,
  setSelectedAddons,
}) {
  function toggleFeature(feature) {
    setSelectedAddons((prev) => {
      const exists = prev.includes(feature._id);

      if (exists) {
        return prev.filter((id) => id !== feature._id);
      }

      return [...prev, feature._id];
    });
  }

  if (!quoteFeatures.length) return null;

  return (
    <div className="mt-8">

      <h2 className="text-2xl font-semibold mb-4">
        Features
      </h2>

      <div className="space-y-4">

        {quoteFeatures.map((item) => (
          <div
            key={item._id}
            className="border rounded-lg p-4 flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold">
                {item.featureId.name}
              </h3>

              <p className="text-sm text-gray-500">
                {item.availability}
              </p>
            </div>

            {item.availability === "Included" && (
              <input
                type="checkbox"
                checked
                disabled
              />
            )}

            {item.availability === "Add-on" && (
              <div className="flex items-center gap-4">

                <span>
                  ₹{item.value}{item.pricingModel}
                </span>

                <input
                  type="checkbox"
                  checked={selectedAddons.includes(item.featureId._id)}
                  onChange={() =>
                    toggleFeature(item.featureId)
                  }
                />

              </div>
            )}

            {item.availability === "Not Available" && (
              <span className="text-red-500">
                Not Available
              </span>
            )}

          </div>
        ))}

      </div>

    </div>
  );
}