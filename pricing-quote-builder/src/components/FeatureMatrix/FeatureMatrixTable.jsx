import MatrixCell from "./MatrixCell";

export default function FeatureMatrixTable({
  tiers,
  features,
  updateMatrix,
  matrix
}) {
  if (!tiers.length || !features.length) {
    return null;
  }

  return (
    <table className="w-full border border-collapse">
      <thead>
        <tr>
          <th className="border p-3 bg-gray-100">
            Feature
          </th>

          {tiers.map((tier) => (
            <th
              key={tier._id}
              className="border p-3 bg-gray-100"
            >
              {tier.tier}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {features.map((feature) => (
          <tr key={feature._id}>
            <td className="border p-3 font-medium">
              {feature.name}
            </td>

            {tiers.map((tier) => (
              <td
                key={tier._id}
                className="border p-3 align-top"
              >
               <MatrixCell
  tier={tier}
  feature={feature}
  existingData={matrix.find(
    (item) =>
      item.tierId._id.toString() === tier._id.toString() &&
      item.featureId._id.toString() === feature._id.toString()
  )}
  updateMatrix={updateMatrix}
/>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}