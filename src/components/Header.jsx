export default function Header({ darkMode, setDarkMode }) {
  return (
    <header style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 24px", height: "56px", flexShrink: 0,
      borderBottom: "1px solid var(--border)",
      background: "var(--background)",
      fontFamily: "var(--font-sans)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ fontSize: "13px", color: "var(--muted-foreground)" }}>
          <span style={{ opacity: 0.5 }}>Dashboard</span>
          <span style={{ margin: "0 6px", opacity: 0.3 }}>/</span>
          <span style={{ fontWeight: 600, color: "var(--foreground)" }}>Overview</span>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        {/* Search */}
        <div style={{
          display: "flex", alignItems: "center", gap: "6px",
          background: "var(--muted)", borderRadius: "var(--radius)",
          padding: "6px 12px", fontSize: "12px", color: "var(--muted-foreground)",
        }}>
          <span>⌕</span>
          <span>Search...</span>
          <span style={{
            marginLeft: "8px", padding: "1px 5px",
            border: "1px solid var(--border)", borderRadius: "3px",
            fontSize: "10px", opacity: 0.6,
          }}>⌘K</span>
        </div>

        {/* Notifications */}
        <button style={{
          width: "34px", height: "34px", borderRadius: "var(--radius)",
          background: "var(--muted)", border: "1px solid var(--border)",
          cursor: "pointer", fontSize: "15px", display: "flex",
          alignItems: "center", justifyContent: "center", position: "relative",
        }}>
          🔔
          <span style={{
            position: "absolute", top: "6px", right: "6px",
            width: "7px", height: "7px", borderRadius: "50%",
            background: "var(--destructive)", border: "2px solid var(--background)",
          }}></span>
        </button>

        {/* Dark mode */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            width: "34px", height: "34px", borderRadius: "var(--radius)",
            background: "var(--muted)", border: "1px solid var(--border)",
            cursor: "pointer", fontSize: "15px", display: "flex",
            alignItems: "center", justifyContent: "center",
          }}
        >{darkMode ? "☀️" : "🌙"}</button>
      </div>
    </header>
  );
}
