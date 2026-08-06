"use client";

import { useMemo, useState } from "react";
import { createTier } from "../../services/tierService";
import { TIERS } from "../../utils/tiers";

export default function TierForm({
  productId,
  tiers,
  refresh,
}) {
  const availableTiers = useMemo(() => {
    return TIERS.filter(
      (item) =>
        !tiers.some((tier) => tier.tier === item.value)
    );
  }, [tiers]);

  const [tier, setTier] = useState(
    availableTiers[0]?.value || ""
  );

  const [basePrice, setBasePrice] = useState("");

  const [notes, setNotes] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    await createTier({
      productId,
      tier,
      basePrice: Number(basePrice),
      notes,
    });

    setBasePrice("");
    setNotes("");

    refresh();
  }

  if (availableTiers.length === 0) {
    return (
      <div className="p-4 bg-green-100 rounded">
        All tiers have already been added.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 mb-8"
    >
      <select
        value={tier}
        onChange={(e) => setTier(e.target.value)}
        className="border p-2 rounded w-full"
      >
        {availableTiers.map((item) => (
          <option
            key={item.value}
            value={item.value}
          >
            {item.label}
          </option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Base Price"
        value={basePrice}
        onChange={(e) =>
          setBasePrice(e.target.value)
        }
        className="border p-2 rounded w-full"
      />

      <textarea
        placeholder="Notes"
        value={notes}
        onChange={(e) =>
          setNotes(e.target.value)
        }
        className="border p-2 rounded w-full"
      />

      <button
        className="bg-black text-white px-6 py-2 rounded"
      >
        Save Tier
      </button>
    </form>
  );
}