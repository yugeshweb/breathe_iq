# BreatheIQ

A smart air-quality dashboard for monitoring and controlling a connected humidifier. Built with React, TypeScript, and Vite, with live device data over MQTT.

## Features

- Landing page and authentication flow
- Real-time dashboard with live air-quality feed
- Device control panel for the humidifier
- Analytics and historical data views
- Settings management

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** — build tool and dev server
- **React Router** — routing
- **Zustand** — state management
- **TanStack Query** — data fetching/caching
- **MQTT.js** — live device communication
- **Tailwind CSS** — styling
- **Framer Motion** — animations
- **Recharts** — charts
- **Axios** — HTTP client
- **Oxlint** — linting

## Project Structure

```
BreatheIQ/
├── public/
│   └── _redirects              # SPA redirect rules (Netlify)
├── src/
│   ├── assets/                 # Static images/icons
│   ├── components/
│   │   ├── charts.tsx          # Chart components
│   │   ├── humidifier.tsx      # Humidifier device UI
│   │   ├── layout.tsx          # App shell / layout
│   │   └── ui.tsx              # Shared UI primitives
│   ├── data/
│   │   └── mock.ts             # Mock data for development
│   ├── hooks/
│   │   └── useLiveFeed.ts      # Hook for live device data feed
│   ├── lib/
│   │   └── cn.ts               # Classname utility
│   ├── pages/
│   │   ├── LandingPage.tsx     # Public landing page
│   │   ├── AuthPage.tsx        # Sign in / sign up
│   │   ├── DashboardPage.tsx   # Main dashboard (/app)
│   │   ├── ControlPage.tsx     # Device control (/app/control)
│   │   ├── AnalyticsPage.tsx   # Analytics (/app/analytics)
│   │   ├── HistoryPage.tsx     # Historical data (/app/history)
│   │   └── SettingsPage.tsx    # Settings (/app/settings)
│   ├── services/
│   │   ├── api.ts              # REST API client
│   │   └── mqtt.ts             # MQTT client for live device data
│   ├── store/
│   │   └── deviceStore.ts      # Zustand store for device state
│   ├── utils/
│   │   └── aqi.ts              # Air Quality Index calculations
│   ├── types.ts                # Shared TypeScript types
│   ├── App.tsx                 # Route definitions
│   ├── main.tsx                # App entry point
│   └── index.css               # Global styles / Tailwind
├── index.html
├── vite.config.ts
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── .oxlintrc.json               # Lint configuration
└── package.json
```

## Routes

| Path              | Page           |
| ----------------- | -------------- |
| `/`                | Landing page   |
| `/auth`            | Authentication |
| `/app`             | Dashboard      |
| `/app/control`     | Device control |
| `/app/analytics`   | Analytics      |
| `/app/history`     | History        |
| `/app/settings`    | Settings       |

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

### Type check

```bash
npm run typecheck
```

## Scripts

| Script      | Description                          |
| ----------- | ------------------------------------ |
| `dev`       | Start the Vite dev server            |
| `build`     | Type-check and build for production  |
| `preview`   | Preview the production build locally |
| `lint`      | Run Oxlint on `src`                  |
| `typecheck` | Run TypeScript type checking         |
