export const FAVORITES_CHANGE_EVENT = "favorites-change";

export function getFavoriteIds(): string[] {
  const storedFavorites = localStorage.getItem("favorite");

  if (!storedFavorites) {
    return [];
  }

  const parsedFavorites: unknown = JSON.parse(storedFavorites);

  if (!Array.isArray(parsedFavorites)) {
    return [];
  }

  return parsedFavorites.filter(
    (favoriteId): favoriteId is string => typeof favoriteId === "string",
  );
}

export function saveFavoriteIds(favoriteIds: string[]): void {
  localStorage.setItem("favorite", JSON.stringify(favoriteIds));
  window.dispatchEvent(new Event(FAVORITES_CHANGE_EVENT));
}
