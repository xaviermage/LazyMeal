export async function generateMealFromAI(mood: string) {
  const meals = {
    lazy: "Instant Noodles with Egg\nIngredients: noodles, egg\nSteps: boil, mix, eat",
    healthy: "Veggie Salad Bowl\nIngredients: lettuce, tomato\nSteps: chop, mix",
    protein: "Chicken Rice Bowl\nIngredients: chicken, rice\nSteps: cook chicken, serve with rice"
  };

  return meals[mood as keyof typeof meals] || meals.lazy;
}