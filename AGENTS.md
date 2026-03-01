# AGENTS.md - Buscador de Autos

## Project Overview
- **Type**: Vanilla JavaScript ES6 Modules webapp (no frameworks)
- **Purpose**: Interactive car search with filters (year, doors, color, gearbox)
- **Tech Stack**: HTML5, CSS3, JavaScript ESModules

---

## Commands

### Running the App
```bash
# Use any static server (ES modules require HTTP)
npx serve .
# or
npx http-server .
# or VS Code Live Server extension
```

### No Linting/Testing Configured
This is a zero-framework project. To add:
- Linting: `npm init -y && npm install eslint`
- Testing: `npm install vitest`

---

## Code Style Guidelines

### Functional Programming (MANDATORY)

#### No Classes or `this`
```javascript
// ❌ Bad
class CarFilter {
  constructor(cars) { this.cars = cars; }
  filterByYear(year) { return this.cars.filter(c => c.year === year); }
}

// ✅ Good
const filterByYear = year => car => year === 'all' || car.year === Number(year);
```

#### No Direct Mutation
```javascript
// ❌ Bad
cars.push(newCar);
car.brand = 'Toyota';

// ✅ Good
const newCars = [...cars, newCar];
const updatedCar = { ...car, brand: 'Toyota' };
```

#### Use map, filter, reduce, spread
```javascript
const filtered = cars
  .filter(byYear(year))
  .filter(byColor(color))
  .map(car => ({ ...car, price: car.price * 1.1 }));
```

#### Function Composition with pipe
```javascript
const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);

const filterCars = (cars, filters) =>
  cars.filter(pipe(
    byYear(filters.year),
    byDoors(filters.doors),
    byColor(filters.color),
    byGearbox(filters.gearbox)
  ));
```

#### Currying for Reusable Filters
```javascript
const byYear = year => car => year === 'all' || car.year === Number(year);
const byDoors = doors => car => doors === 'all' || car.doors === Number(doors);
const byColor = color => car => color === 'all' || car.color === color;
```

### File Structure (MANDATORY)
```
assets/
├── css/style.css
└── js/
    ├── app.js              ← Entry point, main composition
    ├── selectors.js        ← ALL DOM selectors centralized
    ├── data/cars.js        ← Mock car data (20+ cars)
    ├── ui/
    │   ├── render.js       ← Pure render functions
    │   └── darkMode.js     ← Theme logic with localStorage
    ├── events/
    │   └── filters.js      ← Event listeners
    └── logic/
        └── filterCars.js   ← Pure filter logic
```

### Naming Conventions
- **Files**: camelCase (`filterCars.js`, `darkMode.js`)
- **Functions**: camelCase, verb prefix (`filterByYear`, `renderCars`, `initDarkMode`)
- **Constants**: UPPER_SNAKE_CASE for config values
- **DOM Selectors**: `get` prefix (`getCarGrid()`, `getFilterYear()`)

### Error Handling
- Use try/catch for localStorage operations
- Provide fallback values: `localStorage.getItem('key') || 'default'`
- Render empty state when no results

### CSS Guidelines
- Use CSS custom properties (`:root`) for theming
- Prefix variables: `--indigo-500`, `--surface-dark`, `--text-primary`
- Dark mode via `data-theme` attribute on `<html>`
- Mobile-first responsive (1 col → 2 col → 3 col grid)

### Imports/Exports
```javascript
// app.js
import { cars } from './data/cars.js';
import { filterCars } from './logic/filterCars.js';
import { renderCars, renderEmpty } from './ui/render.js';

// selectors.js - default exports for convenience
export const getCarGrid = () => document.getElementById('car-grid');
```

### DOM Manipulation
- All selectors MUST be in `selectors.js` only
- Use `textContent` instead of `innerHTML` for text updates
- Use template literals for creating elements

---

## Data Structure

```javascript
{
  id: 1,
  brand: 'Toyota',
  model: 'Corolla',
  year: 2022,
  doors: 4,
  color: 'blanco',
  gearbox: 'automática',
  price: 22000,
  image: null  // Use SVG placeholder with car color
}
```

### Required: 20+ cars with varied:
- Brands: Toyota, Honda, Mazda, Ford, Volkswagen, Chevrolet, Hyundai, Nissan, BMW, Kia
- Years: 2015-2024
- Doors: 2, 3, 4, 5
- Colors: rojo, negro, blanco, azul, gris, plateado, verde
- Gearbox: manual, automática, CVT, doble embrague

---

## localStorage Keys
- `carfinder_theme` — 'dark' or 'light'
- `carfinder_filters` — JSON string of last filter state

---

## UI Requirements
- Dark mode default, persisted in localStorage
- Indigo color palette with glassmorphism cards
- Syne font for titles, DM Sans for body
- Animated card entry with staggered delays
- Hover: translateY(-6px) + indigo glow
- Filter panel: sidebar (desktop) / accordion (mobile)
- Result counter with animated number
- Reset button with spin animation
- Empty state with inline SVG illustration
