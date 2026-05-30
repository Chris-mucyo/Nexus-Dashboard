import { useState } from "react";

const navItems = [
  { icon: "◈", label: "Overview", id: "overview" },
  { icon: "◉", label: "Analytics", id: "analytics" },
  { icon: "◫", label: "Projects", id: "projects" },
  { icon: "◎", label: "Team", id: "team" },
  { icon: "◐", label: "Reports", id: "reports" },
  { icon: "◑", label: "Settings", id: "settings" },
];

export default function Sidebar({ active, setActive, collapsed, setCollapsed }) {
  return (
    <aside
      style={{
        width: collapsed ? "64px" : "220px",
        background: "var(--sidebar)",
        borderRight: "1px solid var(--sidebar-border)",
        color: "var(--sidebar-foreground)",
        fontFamily: "var(--font-sans)",
        transition: "width 0.25s cubic-bezier(.4,0,.2,1)",
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        position: "sticky",
        top: 0,
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div style={{
        padding: "20px 16px 16px",
        borderBottom: "1px solid var(--sidebar-border)",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        minHeight: "60px",
      }}>
        <div style={{
          width: "32px", height: "32px", flexShrink: 0,
          background: "var(--sidebar-primary)",
          borderRadius: "6px",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "var(--sidebar-primary-foreground)",
          fontWeight: 800, fontSize: "14px",
        }}>N</div>
        {!collapsed && (
          <span style={{ fontWeight: 700, fontSize: "15px", whiteSpace: "nowrap", letterSpacing: "-0.02em" }}>
            Nexus
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            marginLeft: "auto", background: "none", border: "none",
            cursor: "pointer", color: "var(--sidebar-foreground)",
            opacity: 0.5, fontSize: "16px", flexShrink: 0, padding: "2px",
          }}
        >{collapsed ? "→" : "←"}</button>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 8px" }}>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            style={{
              width: "100%", display: "flex", alignItems: "center", gap: "10px",
              padding: "9px 10px", borderRadius: "var(--radius)",
              border: "none", cursor: "pointer",
              background: active === item.id ? "var(--sidebar-accent)" : "transparent",
              color: active === item.id ? "var(--sidebar-accent-foreground)" : "var(--sidebar-foreground)",
              fontFamily: "var(--font-sans)", fontWeight: active === item.id ? 600 : 400,
              fontSize: "13.5px", marginBottom: "2px",
              transition: "background 0.15s, color 0.15s",
              whiteSpace: "nowrap", overflow: "hidden",
            }}
          >
            <span style={{ fontSize: "17px", flexShrink: 0 }}>{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* User */}
      <div style={{
        padding: "12px", borderTop: "1px solid var(--sidebar-border)",
        display: "flex", alignItems: "center", gap: "10px",
      }}>
        <div style={{
          width: "32px", height: "32px", borderRadius: "50%", flexShrink: 0,
          background: "var(--secondary)", color: "var(--secondary-foreground)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "13px", fontWeight: 700,
        }}>JD</div>
        {!collapsed && (
          <div style={{ overflow: "hidden" }}>
            <div style={{ fontSize: "13px", fontWeight: 600, whiteSpace: "nowrap" }}>Jane Doe</div>
            <div style={{ fontSize: "11px", opacity: 0.6, whiteSpace: "nowrap" }}>Admin</div>
          </div>
        )}
      </div>
    </aside>
  );
}
