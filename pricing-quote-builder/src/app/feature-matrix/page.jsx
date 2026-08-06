"use client";

import { useEffect, useState } from "react";
import { getProducts } from "../../services/productService";
import { getTiers } from "../../services/tierService";
import { getFeatures } from "../../services/featureService";
 import { saveFeatureMatrix } from "../../services/featureMatrixService";
import ProductSelector from "../../components/FeatureMatrix/ProductSelector";
import FeatureMatrixTable from "../../components/FeatureMatrix/FeatureMatrixTable";
import {
  getFeatureMatrix
} from "../../services/featureMatrixService";
export default function FeatureMatrixPage() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState("");
 const [matrix, setMatrix] = useState([]);
  const [tiers, setTiers] = useState([]);
  const [features, setFeatures] = useState([]);
const [matrixData, setMatrixData] = useState([]);
  async function loadProducts() {
    const res = await getProducts();
    setProducts(res.data);
  }
  async function loadMatrix(productId) {
  const res = await getFeatureMatrix(productId);
  setMatrix(res.data);
}
async function handleSave() {
  const payload = matrixData.filter(
    (item) => item.availability
  );

  const res = await saveFeatureMatrix(payload);

  if (res.success) {
    alert("Feature Matrix Saved");

    loadMatrix(selectedProduct);
  }
}
  function updateMatrix(data) {
  setMatrixData((prev) => {
    const index = prev.findIndex(
      (item) =>
        item.tierId === data.tierId &&
        item.featureId === data.featureId
    );

    if (index !== -1) {
      const updated = [...prev];
      updated[index] = data;
      return updated;
    }

    return [...prev, data];
  });
}
  async function loadFeatures() {
    const res = await getFeatures();
    setFeatures(res.data);
  }

  async function loadTiers(productId) {
    const res = await getTiers(productId);
   
    setTiers(res.data);
  }

  useEffect(() => {
    loadProducts();
    loadFeatures();
  }, []);

useEffect(() => {
  if (selectedProduct) {
    loadTiers(selectedProduct);
    loadMatrix(selectedProduct);
  } else {
    setTiers([]);
    setMatrix([]);
  }
}, [selectedProduct]);
  
  return (
    <div className="max-w-7xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Feature Matrix</h1>

      <ProductSelector
        products={products}
        selectedProduct={selectedProduct}
        setSelectedProduct={setSelectedProduct}
      />

      
      <FeatureMatrixTable
  tiers={tiers}
  features={features}
   matrix={matrix}
  updateMatrix={updateMatrix}
/>
 <button
  onClick={handleSave}
  className="bg-blue-600 text-white px-5 py-2 rounded"
>
  Save Matrix
</button>
    </div>
  );
}
