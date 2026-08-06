export async function getFeatures() {
  const res = await fetch("/api/features");

  if (!res.ok) {
    throw new Error("Failed to fetch features");
  }

  return res.json();
}

export async function createFeature(data) {
  const res = await fetch("/api/features", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}