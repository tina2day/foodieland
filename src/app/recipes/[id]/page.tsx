import { Suspense } from "react";
import RecipeDetails from "@/components/RecipeDetails";
import UserRecipeDetails from "@/components/UserRecipeDetails";
import { recipes } from "@/data/recipes";
import type { RecipePageProps } from "@/types/recipe";

export function generateStaticParams() {
    return recipes.map(({ id }) => ({ id }));
}

export default function RecipePage({
    params,
}: RecipePageProps) {
    return (
        <Suspense
            fallback={
                <div className="py-20 text-center text-gray-500" role="status">
                    Loading recipe...
                </div>
            }
        >
            <RecipePageContent params={params} />
        </Suspense>
    );
}

async function RecipePageContent({ params }: RecipePageProps) {
    const { id } = await params;

    const recipe = recipes.find((recipe) => recipe.id === id);

    if (!recipe) {
        return <UserRecipeDetails key={id} id={id} />;
    }

    return <RecipeDetails recipe={recipe} />;
}