export default function TierSelector({
  tiers,
  selectedTier,
  setSelectedTier,
}) {
  return (
    <div className="mb-8">

      <label className="block mb-2 font-semibold">
        Tier
      </label>

      <select
        value={selectedTier}
        onChange={(e) => setSelectedTier(e.target.value)}
        className="border rounded p-2 w-full"
      >
        <option value="">Select Tier</option>

        {tiers.map((tier) => (
          <option
            key={tier._id}
            value={tier._id}
          >
            {tier.tier}
          </option>
        ))}
      </select>

    </div>
  );
}