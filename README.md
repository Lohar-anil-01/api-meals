# Gourmet Hub 🍳

Gourmet Hub is a premium, state-of-the-art recipe exploration dashboard built using **React** and **Vite**. It features a modern, glassmorphic dark-themed user interface, allowing culinary enthusiasts to search, filter, and discover recipes from around the world. Powered by FreeAPI.

## ✨ Features

- **🎨 Premium UI/UX**: Designed with a sleek glassmorphic dark theme, custom typography (Outfit & Inter), smooth micro-animations, and responsive grid layouts.
- **🔍 Real-time Search**: Search for meals dynamically by title, tags, region, category, or ingredients.
- **🏷️ Multi-Filter Controls**: Filter recipes by category (Vegetarian, Seafood, Dessert, etc.) or origin area (Indian, British, Japanese, French, etc.).
- **🔤 Advanced Sorting**: Sort recipes alphabetically, by category, or by origin region.
- **📖 Interactive Lightbox Modals**: Open detailed recipe drawers featuring tabbed views for a structured ingredients checklist and formatted cooking guide steps.
- **✨ Polished UX States**: Shimmering skeleton screens for loading and customized empty states for missing query items.

## 🛠️ Tech Stack

- **Core**: React 19 (Hooks, StrictMode)
- **Bundler**: Vite 8
- **Styling**: Custom CSS (Vanilla variables, glassmorphic utilities, backdrop filters)
- **API Integration**: FreeAPI Meals Endpoint
- **Code Quality**: ESLint

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/gourmet-hub.git
   ```
2. Navigate to the project directory:
   ```bash
   cd gourmet-hub
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

To start the development server:
```bash
npm run dev
```
Open your browser and visit `http://localhost:5173`.

### Production Build

To compile the application for production:
```bash
npm run build
```
Preview the production build locally:
```bash
npm run preview
```

### Code Quality (Linting)

To run the linter and verify code consistency:
```bash
npm run lint
```

## 📂 Project Structure

```
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── EmptyState.jsx       # Custom Plate SVG fallback component
│   │   ├── EmptyState.css
│   │   ├── Header.jsx           # Search bars, categories, origin and sorting filters
│   │   ├── Header.css
│   │   ├── MealCard.jsx         # Card component with YouTube and view triggers
│   │   ├── MealCard.css
│   │   ├── MealModal.jsx        # Detailed recipe modal with tabs
│   │   ├── MealModal.css
│   │   ├── SkeletonLoader.jsx   # Shimmer effect cards loader
│   │   ├── SkeletonLoader.css
│   │   App.css                  # Core app container layouts
│   │   App.jsx                  # State management, filter computations
│   │   index.css                # Global tokens, resets, animations, and scrollbars
│   │   main.jsx                 # Client entry point
├── index.html                   # HTML entry point with custom fonts & metadata
├── package.json
└── vite.config.js
```

## 📄 License

This project is licensed under the MIT License.
