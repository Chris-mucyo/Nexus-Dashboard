const projects = [
  { name: "Nexus API v3", team: "Engineering", status: "Live", progress: 100, due: "Done", priority: "high" },
  { name: "Dashboard Redesign", team: "Design", status: "In Progress", progress: 72, due: "Jun 15", priority: "high" },
  { name: "Mobile App Beta", team: "Product", status: "In Progress", progress: 45, due: "Jul 3", priority: "med" },
  { name: "Analytics Pipeline", team: "Data", status: "Review", progress: 88, due: "Jun 20", priority: "med" },
  { name: "Onboarding Flow", team: "Design", status: "Planned", progress: 10, due: "Aug 1", priority: "low" },
];

const statusColor = {
  "Live": "var(--accent)",
  "In Progress": "var(--secondary)",
  "Review": "var(--chart-1)",
  "Planned": "var(--muted)",
};

const priorityColor = {
  high: "var(--destructive)",
  med: "var(--secondary)",
  low: "var(--muted-foreground)",
};

export default function ProjectsTable() {
  return (
    <div style={{
      background: "var(--card)", border: "1px solid var(--border)",
      borderRadius: "var(--radius)", padding: "20px", boxShadow: "var(--shadow-sm)",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: "15px", letterSpacing: "-0.02em" }}>Projects</div>
          <div style={{ fontSize: "12px", color: "var(--muted-foreground)" }}>5 active projects</div>
        </div>
        <button style={{
          padding: "6px 14px", borderRadius: "var(--radius)",
          background: "var(--primary)", color: "var(--primary-foreground)",
          border: "none", cursor: "pointer", fontSize: "12px", fontWeight: 600,
          fontFamily: "var(--font-sans)",
        }}>+ New</button>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              {["Project", "Team", "Priority", "Progress", "Status", "Due"].map(h => (
                <th key={h} style={{
                  textAlign: "left", padding: "6px 10px",
                  fontSize: "11px", fontWeight: 600,
                  color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.06em",
                  fontFamily: "var(--font-sans)",
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {projects.map((p, i) => (
              <tr key={i} style={{ borderBottom: "1px solid var(--border)", transition: "background 0.1s" }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--muted)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={{ padding: "10px 10px", fontWeight: 600, color: "var(--card-foreground)" }}>{p.name}</td>
                <td style={{ padding: "10px 10px", color: "var(--muted-foreground)" }}>{p.team}</td>
                <td style={{ padding: "10px 10px" }}>
                  <span style={{
                    display: "inline-block", width: "8px", height: "8px",
                    borderRadius: "50%", background: priorityColor[p.priority],
                    marginRight: "6px",
                  }}></span>
                  <span style={{ color: "var(--muted-foreground)", fontSize: "12px", textTransform: "capitalize" }}>{p.priority}</span>
                </td>
                <td style={{ padding: "10px 10px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{
                      flex: 1, height: "5px", background: "var(--border)",
                      borderRadius: "99px", overflow: "hidden", minWidth: "60px",
                    }}>
                      <div style={{
                        height: "100%", width: `${p.progress}%`,
                        background: p.progress === 100 ? "var(--accent-foreground)" : "var(--primary)",
                        borderRadius: "99px",
                      }} />
                    </div>
                    <span style={{ fontSize: "11px", color: "var(--muted-foreground)", minWidth: "28px" }}>{p.progress}%</span>
                  </div>
                </td>
                <td style={{ padding: "10px 10px" }}>
                  <span style={{
                    padding: "2px 8px", borderRadius: "99px", fontSize: "11px", fontWeight: 600,
                    background: statusColor[p.status], color: "var(--card-foreground)", opacity: 0.9,
                  }}>{p.status}</span>
                </td>
                <td style={{ padding: "10px 10px", color: "var(--muted-foreground)", fontSize: "12px" }}>{p.due}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
