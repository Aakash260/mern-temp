export async function getTiers(productId) {
  const res = await fetch(`/api/tiers?productId=${productId}`);

  if (!res.ok) {
    throw new Error("Failed to fetch tiers");
  }

  return res.json();
}

export async function createTier(data) {
  const res = await fetch("/api/tiers", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}