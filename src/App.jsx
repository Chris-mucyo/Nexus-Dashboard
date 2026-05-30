import { useState } from "react";
import "./index.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import RevenueChart from "./components/RevenueChart";
import { ActivityFeed, DonutChart } from "./components/ActivityAndDonut";
import ProjectsTable from "./components/ProjectsTable";

export default function App() {
  const [active, setActive] = useState("overview");
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={darkMode ? "dark" : ""}
      style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        background: "var(--background)",
        color: "var(--foreground)",
        fontFamily: "var(--font-sans)",
      }}
    >
      <Sidebar
        active={active}
        setActive={setActive}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      {/* Main area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />

        <main style={{ flex: 1, overflowY: "auto", padding: "24px" }}>
          {/* Page title */}
          <div style={{ marginBottom: "24px" }}>
            <h1 style={{
              fontSize: "22px", fontWeight: 800, letterSpacing: "-0.04em",
              margin: 0, color: "var(--foreground)",
            }}>Good morning, Jane 👋</h1>
            <p style={{ fontSize: "13px", color: "var(--muted-foreground)", marginTop: "4px" }}>
              Here's what's happening with your workspace today.
            </p>
          </div>

          {/* Stats */}
          <StatsCards />

          {/* Charts row */}
          <div style={{
            display: "flex", gap: "16px", marginBottom: "16px",
            flexWrap: "wrap",
          }}>
            <RevenueChart />
            <DonutChart />
          </div>

          {/* Bottom row */}
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <div style={{ flex: "3 1 400px" }}>
              <ProjectsTable />
            </div>
            <div style={{ flex: "1 1 240px" }}>
              <ActivityFeed />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
