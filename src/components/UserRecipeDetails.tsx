"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Recipe } from "@/types/recipe";
import { getUserRecipes, saveUserRecipes } from "@/lib/userRecipes";
import { getFavoriteIds, saveFavoriteIds } from "@/lib/favorites";
import RecipeDetails from "./RecipeDetails";
import Link from "next/link";

type UserRecipeDetailsProps = {
    id: string;
};

export default function UserRecipeDetails({
    id,
}: UserRecipeDetailsProps) {
    const router = useRouter();
    const [recipe, setRecipe] = useState<
        Recipe | null | undefined
    >(undefined);

    useEffect(() => {
        const userRecipes = getUserRecipes();

        const foundRecipe = userRecipes.find(
            (recipe) => recipe.id === id
        );

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setRecipe(foundRecipe ?? null);
    }, [id]);

    function handleDelete() {
        if (!recipe || !window.confirm("Are you sure you want to delete this recipe?")) {
            return;
        }

        try {
            const userRecipes = getUserRecipes();
            const favoriteIds = getFavoriteIds();
            saveUserRecipes(userRecipes.filter((userRecipe) => userRecipe.id !== recipe.id));
            saveFavoriteIds(favoriteIds.filter((favoriteId) => favoriteId !== recipe.id));
            router.push("/");
        } catch {
            window.alert("The recipe could not be deleted. Please try again.");
        }
    }

    if (recipe === undefined) {
        return (
            <div className="py-20 text-center text-gray-500" role="status">
                Loading recipe...
            </div>
        );
    }

    if (recipe === null) {
        return (
            <div className="py-20 text-center">
                <h1 className="mb-4 text-2xl font-semibold">
                    Recipe not found
                </h1>
                <Link
                    href="/"
                    className="text-gray-500 hover:text-black"
                >
                    Back to recipes
                </Link>
            </div>
        );
    }

    return <RecipeDetails recipe={recipe} onDelete={handleDelete} />;
}