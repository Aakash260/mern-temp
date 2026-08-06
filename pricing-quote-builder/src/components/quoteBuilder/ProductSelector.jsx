export default function ProductSelector({
  products,
  selectedProduct,
  setSelectedProduct,
}) {
  return (
    <div className="mb-6">

      <label className="block mb-2 font-semibold">
        Product
      </label>

      <select
        value={selectedProduct}
        onChange={(e) => setSelectedProduct(e.target.value)}
        className="border rounded p-2 w-full"
      >
        <option value="">Select Product</option>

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