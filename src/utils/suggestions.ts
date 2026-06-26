import { meals } from "../data/meals";

export function getRandomMeal() {
  return meals[Math.floor(Math.random() * meals.length)];
}

export function suggestByMood(mood: string) {
  if (mood === "lazy") {
    return meals.find(m => m.time <= "15 mins") || meals[0];
  }

  if (mood === "healthy") {
    return meals.find(m => m.category === "Rice") || meals[0];
  }

  return getRandomMeal();
}