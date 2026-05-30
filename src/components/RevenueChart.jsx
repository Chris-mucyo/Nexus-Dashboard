const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const revenue = [42, 55, 48, 70, 65, 80, 75, 90, 85, 78, 95, 84];
const target =  [50, 50, 60, 60, 70, 70, 80, 80, 85, 85, 90, 90];

export default function RevenueChart() {
  const W = 560, H = 180, padL = 36, padB = 28, padT = 10, padR = 10;
  const chartW = W - padL - padR;
  const chartH = H - padB - padT;
  const max = 110;

  const toX = (i) => padL + (i / (months.length - 1)) * chartW;
  const toY = (v) => padT + chartH - (v / max) * chartH;

  const revPath = revenue.map((v, i) => `${i === 0 ? "M" : "L"} ${toX(i)} ${toY(v)}`).join(" ");
  const tgtPath = target.map((v, i) => `${i === 0 ? "M" : "L"} ${toX(i)} ${toY(v)}`).join(" ");
  const areaPath = revPath + ` L ${toX(revenue.length - 1)} ${toY(0)} L ${toX(0)} ${toY(0)} Z`;

  return (
    <div style={{
      background: "var(--card)", border: "1px solid var(--border)",
      borderRadius: "var(--radius)", padding: "20px", boxShadow: "var(--shadow-sm)",
      flex: "2 1 340px",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: "15px", letterSpacing: "-0.02em" }}>Revenue</div>
          <div style={{ fontSize: "12px", color: "var(--muted-foreground)" }}>Monthly performance</div>
        </div>
        <div style={{ display: "flex", gap: "12px", fontSize: "11px", color: "var(--muted-foreground)" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <span style={{ width: "12px", height: "2px", background: "var(--primary)", display: "inline-block", borderRadius: "2px" }}></span>
            Actual
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <span style={{ width: "12px", height: "2px", background: "var(--secondary)", display: "inline-block", borderRadius: "2px", opacity: 0.6 }}></span>
            Target
          </span>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", overflow: "visible" }}>
        <defs>
          <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {[25, 50, 75, 100].map(v => (
          <line key={v}
            x1={padL} y1={toY(v)} x2={W - padR} y2={toY(v)}
            stroke="var(--border)" strokeWidth="1" strokeDasharray="4 4" opacity="0.6"
          />
        ))}

        {/* Y labels */}
        {[0, 25, 50, 75, 100].map(v => (
          <text key={v} x={padL - 6} y={toY(v) + 4} textAnchor="end"
            fontSize="10" fill="var(--muted-foreground)" fontFamily="var(--font-mono)"
          >${v}k</text>
        ))}

        {/* X labels */}
        {months.map((m, i) => (
          <text key={m} x={toX(i)} y={H - 6} textAnchor="middle"
            fontSize="10" fill="var(--muted-foreground)" fontFamily="var(--font-sans)"
          >{m}</text>
        ))}

        {/* Area fill */}
        <path d={areaPath} fill="url(#revGrad)" />

        {/* Target line */}
        <path d={tgtPath} fill="none" stroke="var(--secondary)" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.7" />

        {/* Revenue line */}
        <path d={revPath} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Dots */}
        {revenue.map((v, i) => (
          <circle key={i} cx={toX(i)} cy={toY(v)} r="3"
            fill="var(--card)" stroke="var(--primary)" strokeWidth="2"
          />
        ))}
      </svg>
    </div>
  );
}
