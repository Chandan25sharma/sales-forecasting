# FMCG Dashboard - Local Development Setup

This is a Next.js 15 application with TypeScript, Tailwind CSS, and Shadcn/ui components for FMCG business analytics.

## Prerequisites

- Node.js (v18 or later)
- NPM (comes with Node.js)

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/       # Reusable UI components
│   ├── layout/      # Layout components
│   └── ui/          # Shadcn/ui components
└── lib/             # Utility functions and configurations
```

## Features

- 📊 Interactive sales dashboard with charts
- 📈 Sales trends and analytics
- 🏢 Branch and region performance tracking
- 👥 Top salespersons leaderboard
- 📦 Product performance metrics
- 📱 Responsive design

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui
- **Charts**: Recharts
- **Icons**: Lucide React

## Development Notes

This project has been cleaned up for local NPM development:
- Removed Bun dependencies and lock files
- Removed Biome formatter configuration
- Removed same.ai/same-runtime dependencies
- Removed Netlify deployment configuration
- Configured for standard React JSX (not custom runtime)

The dashboard currently uses mock data for demonstration purposes.