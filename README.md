# Nexus Dashboard

A complex React dashboard built with your exact TweakCN/Tailwind v4 CSS theme.

## Setup

```bash
npm install
npm run dev
```

## Structure

```
dashboard/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── index.css          ← YOUR TWEAKCN CSS (untouched)
    ├── main.jsx
    ├── App.jsx
    └── components/
        ├── Header.jsx
        ├── Sidebar.jsx
        ├── StatsCards.jsx
        ├── RevenueChart.jsx
        ├── ActivityAndDonut.jsx
        └── ProjectsTable.jsx
```

## Swapping your TweakCN theme

Yes — you can swap `src/index.css` at any time.
Just paste your new TweakCN export over it. All components use
only CSS variables (`var(--background)`, `var(--primary)`, etc.)
so a new theme takes effect instantly with zero code changes.
