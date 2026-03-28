# LocTech Portfolio

A modern, responsive portfolio website for **LocTech** — a next-generation geospatial intelligence company that bridges the gap between complex spatial data and actionable business decisions.

## Features

- **Animated Hero Section** — Full-screen landing with smooth Framer Motion entrance animations
- **Services Showcase** — Bento-grid layout highlighting core GIS & spatial data expertise
- **Tech Stack Marquee** — Auto-scrolling banner of industry-leading technologies
- **Portfolio / Case Studies** — Real-world project highlights with results-driven metrics
- **Products Section** — Overview of flagship products (TerraStream & RouteOptima)
- **Contact Form** — Inquiry form for product, service, and partnership inquiries
- **Multi-page Routing** — Home and About pages via React Router

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS |
| Animations | Framer Motion |
| State Management | Redux Toolkit |
| Routing | React Router v7 |
| Icons | Lucide React |
| GIS / Data | Esri ArcGIS, QGIS, Google Earth Engine, PostGIS, Python |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/UsmanMaliik/Portfolio.git
cd Portfolio

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── app/            # Redux store
├── component/      # Shared UI components (Navbar, Footer, ScrollToTop)
├── features/       # Redux slices
├── pages/          # Route-level page components (Home, About)
├── sections/       # Page sections (Hero, Services, Portfolio, TechStack, Contact)
└── assets/         # Static images and media
```

## License

ISC
