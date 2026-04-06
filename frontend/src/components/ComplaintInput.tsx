import { useState } from "react";

interface ComplaintInputProps {
  onSubmit: (complaint: string, vin: string, mileage: number) => void;
  loading: boolean;
}

export default function ComplaintInput({ onSubmit, loading }: ComplaintInputProps) {
  const [complaint, setComplaint] = useState("");
  const [vin, setVin] = useState("");
  const [mileage, setMileage] = useState<string>("");

  const handleSubmit = () => {
    const mileageNumber = Number(mileage) || 0;
    onSubmit(complaint, vin, mileageNumber);
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <textarea
        style={{ width: "100%", padding: "10px" }}
        placeholder="Enter customer complaint"
        value={complaint}
        onChange={(e) => setComplaint(e.target.value)}
      />
      <input
        style={{ width: "100%", padding: "10px", marginTop: "10px" }}
        placeholder="VIN"
        value={vin}
        onChange={(e) => setVin(e.target.value)}
      />
      <input
        style={{ width: "100%", padding: "10px", marginTop: "10px" }}
        type="number"
        placeholder="Mileage"
        value={mileage}
        onChange={(e) => setMileage(e.target.value)}
      />
      <button
        style={{ marginTop: "10px", padding: "10px 20px", backgroundColor: "#2e86de", color: "#fff", border: "none", borderRadius: "5px" }}
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "Generating..." : "Generate Work Order"}
      </button>
    </div>
  );
}