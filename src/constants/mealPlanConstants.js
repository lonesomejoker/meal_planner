/**
 * Core domain constants for the Weekly Meal Planner.
 */

export const DAYS_OF_WEEK = [
  { key: "sunday", label: "Sunday", short: "Sun" },
  { key: "monday", label: "Monday", short: "Mon" },
  { key: "tuesday", label: "Tuesday", short: "Tue" },
  { key: "wednesday", label: "Wednesday", short: "Wed" },
  { key: "thursday", label: "Thursday", short: "Thu" },
  { key: "friday", label: "Friday", short: "Fri" },
  { key: "saturday", label: "Saturday", short: "Sat" },
];

export const MEAL_SLOTS = [
  { key: "breakfast", label: "Breakfast" },
  { key: "lunch", label: "Lunch" },
  { key: "dinner", label: "Dinner" },
];

export const DIET_OPTIONS = [
  { value: "all", label: "All diets" },
  { value: "vegetarian", label: "Vegetarian" },
  { value: "vegan", label: "Vegan" },
  { value: "dairy-free", label: "Dairy-free" },
  { value: "gluten-free", label: "Gluten-free" },
];

export const COOKING_TIME_FILTERS = [
  { value: "all", label: "Any time" },
  { value: "quick", label: "15 min or less" },
  { value: "medium", label: "30 min or less" },
  { value: "long", label: "Under 60 min" },
  { value: "slow", label: "60+ min" },
];

export const SORT_OPTIONS = [
  { value: "name-asc", label: "Name (A–Z)" },
  { value: "name-desc", label: "Name (Z–A)" },
  { value: "time-asc", label: "Cooking time (Fastest)" },
  { value: "time-desc", label: "Cooking time (Slowest)" },
  { value: "difficulty", label: "Difficulty (Easy first)" },
];

export const INGREDIENT_CATEGORIES = [
  "Vegetables",
  "Fruit",
  "Dairy & eggs",
  "Meat & fish",
  "Bakery",
  "Pantry",
  "Spices",
  "Other",
];

export const UNIT_OPTIONS = [
  { value: "", label: "To taste / none" },
  { value: "g", label: "g (grams)" },
  { value: "kg", label: "kg (kilograms)" },
  { value: "ml", label: "ml (millilitres)" },
  { value: "l", label: "l (litres)" },
  { value: "piece", label: "piece" },
  { value: "slice", label: "slice" },
  { value: "clove", label: "clove" },
  { value: "tsp", label: "tsp" },
  { value: "tbsp", label: "tbsp" },
  { value: "cup", label: "cup" },
];

export const DIFFICULTY_OPTIONS = ["easy", "medium", "hard"];

export const DEFAULT_INGREDIENT_ROW = {
  name: "",
  quantity: "",
  unit: "g",
  category: "Vegetables",
};
