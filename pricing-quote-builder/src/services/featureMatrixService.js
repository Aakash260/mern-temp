export async function getFeatureMatrix(productId) {
   
  const res = await fetch(
    `/api/featureMatrix?productId=${productId}`
  );
 
  if (!res.ok) {
    throw new Error("Failed to fetch feature matrix");
  }

  return res.json();
}

export async function saveFeatureMatrix(matrixData) {
  const res = await fetch("/api/featureMatrix/bulk", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(matrixData),
  });

  return res.json();
}