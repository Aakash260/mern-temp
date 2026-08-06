"use client";

import { useEffect, useState } from "react";
import ProductForm from "../../components/products/ProductForm";
import ProductTable from "../../components/products/ProductTable";
import { getProducts } from "../../services/productService";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  async function loadProducts() {
    const data = await getProducts();
    setProducts(data.data);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        Products
      </h1>

      <ProductForm refresh={loadProducts} />

      <ProductTable products={products} />
    </div>
  );
}