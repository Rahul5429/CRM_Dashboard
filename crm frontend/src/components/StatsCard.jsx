export default function StatsCard({ title, value, color }) {
  return (
    <div
      style={{
        background: color,
        color: "white",
        padding: 20,
        borderRadius: 10,
        width: 180,
      }}
    >
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
  );
}
