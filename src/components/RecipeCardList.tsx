import type { RecipeCardListProps } from "@/types/recipe";
import RecipeCard from "./RecipeCard";

export default function RecipeCardList({ recipes }: RecipeCardListProps) {
    return(
        <section id="catalog" className="mt-8 grid grid-cols-1 gap-12 px-22 max-[560px]:gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
        </section>
    )
}