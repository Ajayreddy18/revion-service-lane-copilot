import { useState } from "react";
import axios from "axios";
import ComplaintInput from "../components/ComplaintInput";
import WorkOrderCard from "../components/WorkOrderCard";

export default function Dashboard() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (complaint: string, vin: string, mileage: number) => {
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:8000/api/intake", {
        complaint,
        vin,
        mileage,
      });
      setOrders([response.data, ...orders]);
    } catch (err) {
      console.error("Backend error:", err);
      alert("Failed to generate work order.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold" }}>
        Revion Service Lane Copilot
      </h1>
      <p>Enter a customer complaint below:</p>
      <ComplaintInput onSubmit={handleSubmit} loading={loading} />

      {orders.length > 0 && <h2 style={{ marginTop: "30px" }}>Work Orders</h2>}

      <div style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "10px" }}>
        {orders.map((order, idx) => (
          <WorkOrderCard key={idx} order={order} />
        ))}
      </div>
    </div>
  );
}