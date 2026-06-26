import { createContext, useState, ReactNode, useContext } from "react";

export type Meal = {
  id: string;
  name: string;
  image: string;
  ingredients: string[];
  steps?: string[];
};

type FavoritesContextType = {
  favorites: Meal[];
  addFavorite: (meal: Meal) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
};

export const FavoritesContext = createContext<FavoritesContextType | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Meal[]>([]);

  const addFavorite = (meal: Meal) => {
    setFavorites((prev) => {
      const exists = prev.some((m) => m.id === meal.id);
      if (exists) return prev;
      return [...prev, meal];
    });
  };

  const removeFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((m) => m.id !== id));
  };

  const isFavorite = (id: string) => {
    return favorites.some((m) => m.id === id);
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

// SAFE HOOK (prevents runtime errors)
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used inside FavoritesProvider");
  }
  return context;
}