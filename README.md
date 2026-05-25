# UPYOG Property Tax Analytics Dashboard

A modern property tax analytics platform built for multi-tenant reporting and insight generation. The dashboard is implemented with React, Vite, Tailwind CSS, Recharts, Lucide React icons, and motion transitions.

## Overview

This repository contains a data-driven analytics dashboard for municipal property tax management. It enables stakeholders to:

- compare property registrations across cities and tenants
- monitor collection performance and outstanding tax liabilities
- analyze status distributions and ward-level trends
- interact with an AI-assisted insights panel for natural language queries

## Project structure

```
property-tax-analytics-dashboard/
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── index.html
├── README.md
├── .gitignore
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── properties.json
    ├── pages/
    │   └── Dashboard.jsx
    ├── components/
    │   ├── KPIcard.jsx
    │   ├── TenantFilter.jsx
    │   ├── AIChat.jsx
    │   ├── Navbar.jsx
    │   └── Charts/
    │       ├── CollectionChart.jsx
    │       └── StatusChart.jsx
    ├── hooks/
    │   └── useFilteredData.js
    └── utils/
        ├── dataHelpers.js
        └── aiContext.js
```

## Key components

- `src/App.jsx`
  - Application root and layout wrapper.
  - Configures theme preferences and global context.
  - Renders navigation and the dashboard page.

- `src/pages/Dashboard.jsx`
  - Primary analytics page.
  - Loads the local property dataset.
  - Applies tenant and city filters.
  - Displays KPI cards, charts, and comparison controls.

- `src/components/KPIcard.jsx`
  - Displays a single key performance indicator.
  - Formats values and presents summary metrics.

- `src/components/TenantFilter.jsx`
  - Renders tenant selection controls.
  - Updates dashboard filtering state.

- `src/components/Navbar.jsx`
  - Provides top-level navigation and branding.
  - Includes a theme toggle for light/dark mode.

- `src/components/AIChat.jsx`
  - Provides an AI-enabled insight panel.
  - Processes natural language questions using dashboard data.

- `src/components/Charts/CollectionChart.jsx`
  - Visualizes collection performance versus annual tax by ward.
  - Supports trend and comparative analysis.

- `src/components/Charts/StatusChart.jsx`
  - Visualizes property status distribution.
  - Highlights counts for active, pending, overdue, and closed statuses.

- `src/hooks/useFilteredData.js`
  - Computes filtered datasets based on tenant selection.
  - Generates summary metrics and available tenants.

- `src/utils/dataHelpers.js`
  - Contains helper functions for aggregation and formatting.
  - Supports dashboard analytics and AI query interpretation.

- `src/utils/aiContext.js`
  - Implements shared context for AI and theme state.

- `src/data/properties.json`
  - Local dataset used as the source of truth.
  - Includes property records with fields such as `tenant`, `ward`, `status`, `annual_tax_inr`, and `collection_inr`.

## Local development

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the local Vite URL displayed in the terminal.

## Notes

- The dashboard is optimized for data exploration and comparative analysis.
- The AI chat interface is intended for interactive, contextual questions based on the loaded dataset.
- The local JSON file serves as the source dataset for the current demo implementation.
