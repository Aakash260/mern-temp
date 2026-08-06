export async function getQuoteFeatures(tierId) {
  const res = await fetch(
    `/api/featureMatrix/tier?tierId=${tierId}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch quote features");
  }

  return res.json();
}