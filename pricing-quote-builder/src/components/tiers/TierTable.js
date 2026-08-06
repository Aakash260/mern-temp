export default function TierTable({ tiers }) {
  return (
    <table className="w-full border">

      <thead>
        <tr className="bg-gray-100">
          <th className="border p-3">Tier</th>
          <th className="border p-3">Base Price</th>
          <th className="border p-3">Notes</th>
        </tr>
      </thead>

      <tbody>

        {tiers.map((tier) => (
          <tr key={tier._id}>
            <td className="border p-3">
              {tier.tier}
            </td>

            <td className="border p-3">
              ${tier.basePrice}
            </td>

            <td className="border p-3">
              {tier.notes}
            </td>
          </tr>
        ))}

      </tbody>

    </table>
  );
}