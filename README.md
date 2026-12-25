# Weekly Meal Planner & Shopping List

A responsive React application for browsing recipes, planning meals across a 7-day calendar (Breakfast, Lunch, Dinner), adding custom recipes, and automatically generating a categorized shopping list with metric unit conversions.

## Features

- **Recipe Catalog**: Search by recipe name, filter by dietary tags, cooking time, and meal type, and sort by name, cooking time, or difficulty.
- **Weekly Meal Plan**: 7-day × 3-meal planner supporting drag-and-drop (`@dnd-kit/core`), tap-to-place selection, and a keyboard/tap-friendly Quick Assign modal.
- **Undo History**: Up to 30 undo steps for meal plan additions, moves/swaps, removals, and clearing the week.
- **Auto-Generated Shopping List**: Updates automatically when the meal plan changes, combines identical ingredients across recipes, groups items by aisle category, and converts metric units (`g` ↔ `kg`, `ml` ↔ `l`).
- **Add Custom Recipes**: Validated form modal with dynamic ingredient rows (add/remove) that syncs custom recipes with the catalog and shopping list.
- **Application States & Responsiveness**: Includes loading skeletons, empty states, error retry UI, and adaptive desktop/mobile layouts.

## Tech Stack

- **Framework**: React 19, Vite, Tailwind CSS v4
- **State & Persistence**: Redux Toolkit, `redux-persist`, TanStack Query
- **Drag & Drop**: `@dnd-kit/core`
- **Forms & Validation**: React Hook Form, Zod

## Getting Started

```bash
npm install
npm run dev
```

Other scripts:

- `npm run build` — Build for production
- `npm run preview` — Preview the production build
- `npm run lint` — Run Oxlint

---

## Design Decisions

1. **Separated Server & Client State**:
   - Recipe catalog fetching and caching are handled with **TanStack Query** (`useRecipesQuery`), giving built-in loading, error, and retry states.
   - User-owned state (weekly meal plan, undo history, checked shopping items, and custom recipes) lives in **Redux Toolkit** with `redux-persist` so plans survive page reloads.

2. **Accessible Alternatives to Drag-and-Drop**:
   - While `@dnd-kit/core` powers dragging recipes onto slots and moving meals between slots, drag-and-drop can be cumbersome on small screens or with keyboard navigation.
   - To keep the planner usable everywhere, I added a **tap-to-place** mode (`Select` on a recipe card, then click any slot) and a **`QuickAssignModal`** (`Plan` / `Move` buttons) for keyboard and mobile users.

3. **Snapshot-Based Undo (`mealPlanSlice`)**:
   - Rather than tracking inverse patches for every action, `mealPlanSlice` stores immutable snapshots of `weeklyPlan` in a `past` stack (capped at 30 entries). This keeps `assignMeal`, `moveMeal` (which swaps occupied slots so meals aren't accidentally lost), `removeMeal`, and `clearWeek` simple and predictable to undo.

4. **Automatic Metric Aggregation in the Shopping List**:
   - In `shoppingListUtils.js`, `toBaseUnit` normalizes `g`/`kg` to grams and `ml`/`l` to millilitres before summing identical ingredients (matched case-insensitively by name and unit family). `formatConvertedAmount` then formats totals ≥ 1000 back into `kg` or `l`. This keeps the UI clean without requiring a separate manual converter.

5. **Performance & Bundle Splitting**:
   - `AddRecipeModal` (along with React Hook Form and Zod validation) is lazy-loaded via `React.lazy` so it is only fetched when the user opens the form.

6. **Responsive Layout Adaptation**:
   - On desktop, filters sit in a sticky sidebar and the planner renders a full 7-day matrix. On mobile, filters move into a slide-over drawer and the planner switches to a day-tabbed single-day view to avoid horizontal scrolling.

---

## Improvements Given More Time

- **Automated Test Suite**: Add unit tests (Vitest) for `shoppingListUtils` (edge cases in unit conversion and ingredient merging), `recipeFilterUtils`, and `mealPlanSlice` undo/swap logic, plus component/integration tests with React Testing Library.
- **TypeScript Migration**: Convert the codebase to TypeScript for stricter type safety across Redux slices, Zod schemas, and component props.
- **Richer Unit Conversions & Serving Scaling**: Support imperial/culinary conversions (e.g., `tsp` ↔ `tbsp` ↔ `cup`, `oz` ↔ `lb`), add a display-unit preference toggle (metric/imperial), and allow scaling recipe servings per meal slot so the shopping list adjusts quantities proportionally.
- **Keyboard Shortcuts & Accessibility Polish**: Bind `Ctrl+Z` / `Cmd+Z` to trigger Undo, and add `@dnd-kit` keyboard sensor announcements for screen readers.
- **Export & Multi-Week Planning**: Allow exporting/printing or copying the shopping list to clipboard, and saving/reusing meal plan templates across multiple weeks.
