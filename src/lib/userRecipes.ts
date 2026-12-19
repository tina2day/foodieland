import type { Recipe } from "@/types/recipe";

export function getUserRecipes(): Recipe[] {
    const userRecipes = localStorage.getItem("userRecipes");
    if (userRecipes === null) {
        return [];
    }
    try {
        const parsedRecipes: unknown = JSON.parse(userRecipes);
        if(Array.isArray(parsedRecipes)) {
            return parsedRecipes;
        }
    } catch {
        return [];
    }
    return [];
}

export function saveUserRecipes(recipes: Recipe[]): void {
    localStorage.setItem("userRecipes", JSON.stringify(recipes));
}