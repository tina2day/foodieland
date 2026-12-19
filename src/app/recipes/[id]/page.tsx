import RecipeDetails from "@/components/RecipeDetails";
import UserRecipeDetails from "@/components/UserRecipeDetails";
import { recipes } from "@/data/recipes";
import type { RecipePageProps } from "@/types/recipe";

export function generateStaticParams() {
    return recipes.map(({ id }) => ({ id }));
}

export default async function RecipePage({
    params,
}: RecipePageProps) {
    const { id } = await params;

    const recipe = recipes.find((recipe) => recipe.id === id);

    if (!recipe) {
        return <UserRecipeDetails key={id} id={id} />;
    }

    return <RecipeDetails recipe={recipe} />;
}