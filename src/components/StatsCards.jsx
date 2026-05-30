const stats = [
  { label: "Total Revenue", value: "$84,254", change: "+12.4%", up: true, icon: "◈" },
  { label: "Active Users", value: "12,890", change: "+8.1%", up: true, icon: "◉" },
  { label: "Open Tickets", value: "342", change: "-3.2%", up: false, icon: "◫" },
  { label: "Conversion", value: "5.67%", change: "+0.9%", up: true, icon: "◎" },
];

export default function StatsCards() {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "16px",
      marginBottom: "24px",
    }}>
      {stats.map((s) => (
        <div
          key={s.label}
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: "20px",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
            <span style={{ fontSize: "12px", fontWeight: 500, color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              {s.label}
            </span>
            <span style={{ fontSize: "20px", opacity: 0.4 }}>{s.icon}</span>
          </div>
          <div style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--card-foreground)", lineHeight: 1 }}>
            {s.value}
          </div>
          <div style={{
            marginTop: "8px", fontSize: "12px", fontWeight: 600,
            color: s.up ? "var(--accent-foreground)" : "var(--destructive)",
            display: "flex", alignItems: "center", gap: "4px",
          }}>
            <span>{s.up ? "▲" : "▼"}</span>
            <span>{s.change} vs last month</span>
          </div>
        </div>
      ))}
    </div>
  );
}
