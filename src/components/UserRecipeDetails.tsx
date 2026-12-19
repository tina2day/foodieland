"use client";

import { useState, useEffect } from "react";
import type { Recipe } from "@/types/recipe";
import { getUserRecipes } from "@/lib/userRecipes";
import RecipeDetails from "./RecipeDetails";
import Link from "next/link";

type UserRecipeDetailsProps = {
    id: string;
};

export default function UserRecipeDetails({
    id,
}: UserRecipeDetailsProps) {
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

    return <RecipeDetails recipe={recipe} />;
}