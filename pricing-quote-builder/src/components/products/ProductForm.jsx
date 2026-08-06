"use client";

import { useState } from "react";
import { createProduct } from "../../services/productService";

export default function ProductForm({ refresh }) {
  const [name, setName] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    await createProduct({ name });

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
        placeholder="Product Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
        className="border p-2 rounded w-full"
      />

      <button className="bg-black cursor-pointer text-white px-6 rounded">
        Add
      </button>
    </form>
  );
}