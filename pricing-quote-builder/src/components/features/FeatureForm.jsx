"use client";

import { useState } from "react";
import { createFeature } from "../../services/featureService";

export default function FeatureForm({ refresh }) {
  const [name, setName] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    await createFeature({ name });

    setName("");

    refresh();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-4 mb-8"
    >
      <input
        type="text"
        placeholder="Feature Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 rounded w-full"
      />

      <button className="bg-black text-white px-6 rounded">
        Add
      </button>
    </form>
  );
}