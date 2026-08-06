"use client";

import { useEffect, useState } from "react";
import FeatureForm from "../../components/features/FeatureForm";
import FeatureTable from "../../components/features/FeatureTable";
import { getFeatures } from "../../services/featureService";

export default function FeaturesPage() {
  const [features, setFeatures] = useState([]);

  async function loadFeatures() {
    const res = await getFeatures();
    setFeatures(res.data);
  }

  useEffect(() => {
    loadFeatures();
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Features</h1>

      <FeatureForm refresh={loadFeatures} />

      <FeatureTable features={features} />
    </div>
  );
}
