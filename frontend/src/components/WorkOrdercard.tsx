import ChecklistPanel from "./ChecklistPanel";

export default function WorkOrderCard({ order }: { order: any }) {
  if (!order) return null;

  const severityColor =
    order.severity === "High" ? "#ff6b6b" :
    order.severity === "Medium" ? "#feca57" :
    "#1dd1a1";

  const handleSyncDMS = () => {
    alert(`Work Order synced to DMS: ${order.issue_summary}`);
  };

  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "15px",
      borderRadius: "8px",
      backgroundColor: "#fff",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>Repair Order</h3>
        <span style={{
          padding: "5px 10px",
          borderRadius: "5px",
          backgroundColor: severityColor,
          color: "#fff",
          fontWeight: "bold"
        }}>
          {order.severity}
        </span>
      </div>

      <p><strong>Issue:</strong> {order.issue_summary}</p>
      <p><strong>Subsystem:</strong> {order.subsystem}</p>
      <p><strong>Estimated Labor:</strong> {order.estimated_labor_hours} hrs</p>

      <ChecklistPanel checklist={order.checklist || []} />

      <button
        style={{ marginTop: "10px", padding: "8px 16px", backgroundColor: "#2e86de", color: "#fff", border: "none", borderRadius: "5px" }}
        onClick={handleSyncDMS}
      >
        Sync to DMS
      </button>
    </div>
  );
}