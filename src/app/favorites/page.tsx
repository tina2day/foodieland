'use client';

import RecipeCard from "@/components/RecipeCard";
import { recipes } from "@/data/recipes";
import { FAVORITES_CHANGE_EVENT, getFavoriteIds } from "@/lib/favorites";
import { useEffect, useState } from "react";

export default function FavoritesPage() {
  const [favoriteIds, setFavoriteIds] = useState<string[] | null>(null);

  useEffect(() => {
    const syncFavorites = () => {
      setFavoriteIds(getFavoriteIds());
    };

    syncFavorites();
    window.addEventListener(FAVORITES_CHANGE_EVENT, syncFavorites);
    window.addEventListener("storage", syncFavorites);

    return () => {
      window.removeEventListener(FAVORITES_CHANGE_EVENT, syncFavorites);
      window.removeEventListener("storage", syncFavorites);
    };
  }, []);

  const favoriteRecipes = favoriteIds
    ? recipes.filter((recipe) => favoriteIds.includes(recipe.id))
    : [];

  return (
    <main
      aria-busy={favoriteIds === null}
      className="mx-auto w-full max-w-7xl px-4 py-8 font-inter text-gray-800 sm:px-6 sm:py-12 lg:px-8"
    >
      {favoriteIds === null ? (
        <p role="status">Loading favorites...</p>
      ) : favoriteRecipes.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4">
          <h1 className="text-2xl font-bold">У вас нет избранных рецептов</h1>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favoriteRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </main>
  );
}
