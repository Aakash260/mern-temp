export default function ProductSelector({
  products,
  selectedProduct,
  setSelectedProduct,
}) {
  return (
    <div className="mb-8">

      <label className="block mb-2 font-semibold">
        Select Product
      </label>

      <select
        value={selectedProduct}
        onChange={(e) =>
          setSelectedProduct(e.target.value)
        }
        className="border p-2 rounded w-80"
      >
        <option value="">
          Select Product
        </option>

        {products.map((product) => (
          <option
            key={product._id}
            value={product._id}
          >
            {product.name}
          </option>
        ))}
      </select>

    </div>
  );
}