import Link from "next/link";

export default function ProductTable({ products }) {
  return (
    <table className="w-full border">
      <thead>
        <tr className="bg-gray-100">
          <th className="border p-3">Product</th>
          <th className="border p-3">Action</th>
        </tr>
      </thead>

      <tbody>
        {products.map((product) => (
          <tr key={product._id}>
            <td className="border p-3">
              {product.name}
            </td>

            <td className="border p-3">
              <Link
                href={`/products/${product._id}/tiers`}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Manage Tiers
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}