// Activity Feed
const activities = [
  { user: "AL", name: "Alex L.", action: "Deployed v2.4.1 to production", time: "2m ago", type: "deploy" },
  { user: "SM", name: "Sara M.", action: "Closed 8 tickets in #support", time: "14m ago", type: "ticket" },
  { user: "RK", name: "Raj K.", action: "Merged PR #342 — Auth refactor", time: "1h ago", type: "pr" },
  { user: "JD", name: "Jane D.", action: "Updated Q2 revenue forecast", time: "2h ago", type: "report" },
  { user: "TW", name: "Tom W.", action: "Invited 3 new team members", time: "4h ago", type: "team" },
];

const typeColor = {
  deploy: "var(--accent)",
  ticket: "var(--secondary)",
  pr: "var(--chart-3)",
  report: "var(--chart-1)",
  team: "var(--muted)",
};

export function ActivityFeed() {
  return (
    <div style={{
      background: "var(--card)", border: "1px solid var(--border)",
      borderRadius: "var(--radius)", padding: "20px", boxShadow: "var(--shadow-sm)",
      flex: "1 1 240px",
    }}>
      <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "4px", letterSpacing: "-0.02em" }}>Activity</div>
      <div style={{ fontSize: "12px", color: "var(--muted-foreground)", marginBottom: "16px" }}>Latest events</div>

      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {activities.map((a, i) => (
          <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
            <div style={{
              width: "30px", height: "30px", borderRadius: "50%", flexShrink: 0,
              background: typeColor[a.type],
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "11px", fontWeight: 700, color: "var(--card-foreground)",
            }}>{a.user}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: "12.5px", fontWeight: 600, color: "var(--card-foreground)" }}>{a.name}</div>
              <div style={{ fontSize: "11.5px", color: "var(--muted-foreground)", marginTop: "1px" }}>{a.action}</div>
            </div>
            <div style={{ fontSize: "10px", color: "var(--muted-foreground)", whiteSpace: "nowrap", flexShrink: 0 }}>{a.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Donut Chart
const segments = [
  { label: "Direct", value: 38, color: "var(--chart-1)" },
  { label: "Organic", value: 27, color: "var(--chart-2)" },
  { label: "Referral", value: 19, color: "var(--chart-3)" },
  { label: "Social", value: 16, color: "var(--chart-5)" },
];

export function DonutChart() {
  const total = segments.reduce((s, x) => s + x.value, 0);
  const cx = 80, cy = 80, r = 56, inner = 36;
  let angle = -Math.PI / 2;

  const arcs = segments.map((seg) => {
    const frac = seg.value / total;
    const sweep = frac * 2 * Math.PI;
    const x1 = cx + r * Math.cos(angle);
    const y1 = cy + r * Math.sin(angle);
    angle += sweep;
    const x2 = cx + r * Math.cos(angle);
    const y2 = cy + r * Math.sin(angle);
    const xi1 = cx + inner * Math.cos(angle - sweep);
    const yi1 = cy + inner * Math.sin(angle - sweep);
    const xi2 = cx + inner * Math.cos(angle);
    const yi2 = cy + inner * Math.sin(angle);
    const large = sweep > Math.PI ? 1 : 0;
    return {
      ...seg,
      d: `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} L ${xi2} ${yi2} A ${inner} ${inner} 0 ${large} 0 ${xi1} ${yi1} Z`,
    };
  });

  return (
    <div style={{
      background: "var(--card)", border: "1px solid var(--border)",
      borderRadius: "var(--radius)", padding: "20px", boxShadow: "var(--shadow-sm)",
      flex: "1 1 200px",
    }}>
      <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "4px", letterSpacing: "-0.02em" }}>Traffic Sources</div>
      <div style={{ fontSize: "12px", color: "var(--muted-foreground)", marginBottom: "16px" }}>This month</div>

      <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
        <svg viewBox="0 0 160 160" style={{ width: "120px", flexShrink: 0 }}>
          {arcs.map((arc, i) => (
            <path key={i} d={arc.d} fill={arc.color} stroke="var(--card)" strokeWidth="2" />
          ))}
          <text x={cx} y={cy - 4} textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--card-foreground)" fontFamily="var(--font-sans)">{total}%</text>
          <text x={cx} y={cy + 12} textAnchor="middle" fontSize="9" fill="var(--muted-foreground)" fontFamily="var(--font-sans)">total</text>
        </svg>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
          {segments.map((s) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: s.color, flexShrink: 0 }}></span>
              <span style={{ fontSize: "12px", color: "var(--muted-foreground)", flex: 1 }}>{s.label}</span>
              <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--card-foreground)" }}>{s.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
