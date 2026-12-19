import type { RecipeCardListProps } from "@/types/recipe";
import RecipeCard from "./RecipeCard";

export default function RecipeCardList({ recipes }: RecipeCardListProps) {
    return(
        <section id="catalog" className="mt-8 grid grid-cols-1 gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-8">
        {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
        </section>
    )
}