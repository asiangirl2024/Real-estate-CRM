export default function Card({ title, value, color }) {
  return (
    <div
      style={{
        flex: 1,
        padding: 12,
        borderRadius: 10,
        background: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        borderLeft: `4px solid ${color}`,
        minWidth: 120,
      }}
    >
      <h5
        style={{
          margin: 0,
          fontSize: 12,
          color: "#6b7280",
          fontWeight: 500,
        }}
      >
        {title}
      </h5>

      <h3
        style={{
          margin: "6px 0 0 0",
          fontSize: 18,
          fontWeight: 700,
          color: "#111827",
        }}
      >
        {value}
      </h3>
    </div>
  );
}