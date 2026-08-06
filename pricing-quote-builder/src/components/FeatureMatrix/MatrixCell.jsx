"use client";

import { useEffect, useState } from "react";

export default function MatrixCell({
  tier,
  feature,
  existingData,
  updateMatrix,
}) {
  const [availability, setAvailability] = useState("");
  const [pricingModel, setPricingModel] = useState("");
  const [value, setValue] = useState("");

  // Prefill when data comes from DB
  useEffect(() => {
    if (existingData) {
      setAvailability(existingData.availability || "");
      setPricingModel(existingData.pricingModel || "");
      setValue(existingData.value || "");
    } else {
      setAvailability("");
      setPricingModel("");
      setValue("");
    }
  }, [existingData]);

  // Update parent whenever values change
  useEffect(() => {
    updateMatrix({
      tierId: tier._id,
      featureId: feature._id,
      availability,
      pricingModel,
      value: value ? Number(value) : null,
    });
  }, [availability, pricingModel, value]);

  return (
    <div className="space-y-2">
      <select
        value={availability}
        onChange={(e) => setAvailability(e.target.value)}
        className="border rounded p-1 w-full"
      >
        <option value="">Select</option>
        <option value="Included">Included</option>
        <option value="Add-on">Add-on</option>
        <option value="Not Available">Not Available</option>
      </select>

      {availability === "Add-on" && (
        <>
          <select
            value={pricingModel}
            onChange={(e) => setPricingModel(e.target.value)}
            className="border rounded p-1 w-full"
          >
            <option value="">Pricing Model</option>
            <option value="Per Seat">Per Seat</option>
            <option value="Fixed Monthly">Fixed Monthly</option>
            <option value="% of Product Cost">% of Product Cost</option>
          </select>

          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="border rounded p-1 w-full"
          />
        </>
      )}
    </div>
  );
}