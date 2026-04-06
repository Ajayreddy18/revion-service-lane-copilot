export default function ChecklistPanel({ checklist }: { checklist: string[] }) {
  if (!checklist || checklist.length === 0) return null;

  return (
    <div style={{ marginTop: "10px" }}>
      <h4>Technician Checklist</h4>
      <ul style={{ paddingLeft: "20px", maxHeight: "120px", overflowY: "auto" }}>
        {checklist.map((item, idx) => (
          <li key={idx}>✅ {item}</li>
        ))}
      </ul>
    </div>
  );
}