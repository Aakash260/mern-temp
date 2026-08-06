export default function FeatureTable({ features }) {
  return (
    <table className="w-full border">
      <thead>
        <tr className="bg-gray-100">
          <th className="border p-3">Feature</th>
        </tr>
      </thead>

      <tbody>
        {features.map((feature) => (
          <tr key={feature._id}>
            <td className="border p-3">
              {feature.name}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}