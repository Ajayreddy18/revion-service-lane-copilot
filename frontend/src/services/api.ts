export async function generateWorkOrder(payload: {
  complaint: string;
  vin: string;
  mileage: number;
}) {
  const res = await fetch("http://localhost:8000/api/intake", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Failed to generate work order");
  return res.json();
}