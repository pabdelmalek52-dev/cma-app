# Coastal CMA - Application Architecture

This is a **React-based CMA (Comparative Market Analysis) application** with the following architecture:

## Core Technologies
- **React 19** - Frontend framework
- **TypeScript** - Type safety
- **Create React App** - Build tooling and scaffolding

## Styling & UI
- **Tailwind CSS 3.4** - Utility-first CSS framework with custom theming (ocean-inspired colors)
- **Framer Motion 12** - Animations and interactions
- **Custom design system** with primary blues/teals and semantic colors

## State Management & Data
- **React Hook Form 7** - Form management
- **TanStack Query 5** (React Query) - Server state management and caching
- **Zustand 5** - Client-side state management
- **Recharts 3** - Data visualization/charts

## Routing & Navigation
- **React Router DOM 7** - Client-side routing with three main modes:
  - Smart Mode (/)
  - Guided Mode (/guided) 
  - Pro Mode (/pro)

## Testing
- **Jest** - Test framework
- **React Testing Library** - Component testing utilities

## Application Structure
The app appears to be a real estate CMA tool with three different user experience modes, likely targeting different user skill levels or use cases for property market analysis.