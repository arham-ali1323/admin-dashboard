# Admin Dashboard (React + Tailwind)

A modern, responsive admin dashboard built with **React**, **Vite**, **Tailwind CSS**, and **Recharts**. It includes:

- **Authentication** (mock email/password) with protected routes
- **Dark/Light theme toggle** (persisted in `localStorage`)
- **Sidebar navigation** and **top navbar** with user profile and notifications
- **Dashboard pages** with KPI cards, charts, and sortable/filterable tables
- Clean, modular folder structure with reusable components

---

## 1. Requirements

- Node.js 18+ (recommended)
- npm or yarn or pnpm

---

## 2. Install dependencies

From the project root:

```bash
cd d:/Github/React_Projects/admin-dashboard
npm install
```

If you prefer yarn or pnpm, use:

```bash
yarn
# or
pnpm install
```

---

## 3. Run the app locally

```bash
npm run dev
```

Vite will print a URL, usually:

- `http://localhost:5173/`

Open it in your browser.

---

## 4. Authentication

Authentication is **mocked** but structured so you can swap in a real API.

- Login page route: `/login`
- Any email/password is accepted by default.
- Successful login stores a fake user object in `localStorage` under `admin-dashboard-user`.
- Protected routes are wrapped with `ProtectedRoute` and will redirect to `/login` if not authenticated.

Core files:

- `src/context/AuthContext.jsx` – holds `user`, `login`, `logout`.
- `src/routes/ProtectedRoute.jsx` – gate-keeps private routes.
- `src/components/auth/Login.jsx` – login form UI.

To plug in a real backend, replace the `login` implementation in `AuthContext.jsx` with an API call and token handling.

---

## 5. Theming (Dark/Light)

- Tailwind is configured with `darkMode: 'class'`.
- Current theme is stored in context and persisted in `localStorage` as `theme`.
- Root `<html>` element receives the `dark` class for dark mode.

Core files:

- `src/context/ThemeContext.jsx` – provides `theme` and `toggleTheme`.
- `src/components/layout/Navbar.jsx` – small theme toggle button.
- `tailwind.config.cjs` – Tailwind configuration.

---

## 6. Layout & Navigation

- **Sidebar**: desktop + slide-in mobile sidebar with navigation links.
- **Navbar**: top bar with page title, notifications icon, theme toggle, and user avatar.
- **Main content** rendered via React Router’s nested `Outlet`.

Core files:

- `src/components/layout/Layout.jsx` – overall shell (sidebar, navbar, content area).
- `src/components/layout/Sidebar.jsx` – navigation links.
- `src/components/layout/Navbar.jsx` – top bar.
- `src/App.jsx` – defines routes and uses `Layout` for protected dashboard pages.

Routes:

- `/login` – public login page.
- `/` – main dashboard.
- `/analytics` – analytics page.
- `/settings` – settings page.

---

## 7. Analytics, Charts, and Tables

Charts use **Recharts** and are built as reusable components.

- `src/components/charts/SalesLineChart.jsx` – line chart for monthly revenue.
- `src/components/charts/CategoryBarChart.jsx` – bar chart for category sales.

Cards and tables:

- `src/components/cards/MetricCard.jsx` – KPI card component.
- `src/components/tables/DataTable.jsx` – generic table component with:
  - Sorting by column (click header to toggle asc/desc)
  - Global text filter

Data:

- `src/data/analytics.js` – example data for KPIs, charts, and recent orders.

Pages that compose everything:

- `src/pages/Dashboard.jsx`
  - KPI metric cards
  - Revenue line chart
  - Category bar chart
  - Recent orders table (sortable + filterable)
- `src/pages/Analytics.jsx`
  - Focused view on charts
- `src/pages/Settings.jsx`
  - Profile section (current user)
  - Theme settings

---

## 8. Project Structure

```text
admin-dashboard/
  package.json
  vite.config.mjs
  tailwind.config.cjs
  postcss.config.cjs
  index.html
  src/
    main.jsx
    index.css
    App.jsx
    context/
      AuthContext.jsx
      ThemeContext.jsx
    routes/
      ProtectedRoute.jsx
    components/
      layout/
        Layout.jsx
        Sidebar.jsx
        Navbar.jsx
      auth/
        Login.jsx
      cards/
        MetricCard.jsx
      charts/
        SalesLineChart.jsx
        CategoryBarChart.jsx
      tables/
        DataTable.jsx
    data/
      analytics.js
    pages/
      Dashboard.jsx
      Analytics.jsx
      Settings.jsx
```

---

## 9. Customization Tips

- Replace mock data in `src/data/analytics.js` with real API calls.
- Swap `login` in `AuthContext.jsx` with a real login endpoint/JWT logic.
- Add more pages in `src/pages` and routes in `App.jsx`.
- Extend Tailwind config (`tailwind.config.cjs`) for your design system (colors, spacing, typography).

This codebase is intentionally small but structured to scale: contexts for cross-cutting concerns, reusable UI primitives, and clear separation of layout vs. pages vs. data.
