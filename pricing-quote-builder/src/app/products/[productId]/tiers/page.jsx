"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import TierForm from "../../../../components/tiers/TierForm";
import TierTable from "../../../../components/tiers/TierTable";
import { getTiers } from "../../../../services/tierService";

export default function TierPage() {
  const { productId } = useParams();

  const [tiers, setTiers] = useState([]);

  async function loadTiers() {
    const res = await getTiers(productId);
    setTiers(res.data);
  }

  useEffect(() => {
    if (productId) {
      loadTiers();
    }
  }, [productId]);
console.log(tiers,"productId")
  return (
    <div className="max-w-5xl mx-auto p-8">

      <h1 className="text-3xl font-bold mb-6">
        Tiers
      </h1>

      <TierForm
        productId={productId}
        refresh={loadTiers}
        tiers={tiers}
      />

      <TierTable tiers={tiers} />

    </div>
  );
}