'use client';
import { useEffect, useState} from "react";
import RecipeCardList from "./RecipeCardList";
import type { CategoryFilterValue, Recipe, sortType } from "@/types/recipe";
import CategoryFilter from "./CategoryFilter";
import { recipes } from "@/data/recipes";
import SearchInput from "./SearchInput";
import SortSelect from "./SortSelect";
import { getUserRecipes } from "@/lib/userRecipes";

export default function RecipeCatalog() {
    const [selectedCategory, setSelectedCategory] = useState<CategoryFilterValue>('all');
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [sortOption, setSortOption] = useState<sortType>("Default");
    const [userRecipes, setUserRecipes] = useState<Recipe[]>([]);
    useEffect(() => {
        const newUserRecipes = getUserRecipes();
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUserRecipes(newUserRecipes);
    }, []);
    const allRecipes = [...recipes, ...userRecipes];
    const filteredRecipes = allRecipes
        .filter((recipe) => recipe.category === selectedCategory || selectedCategory === "all")
        .filter((recipe) => recipe.title.toLowerCase().includes(searchQuery.trim().toLowerCase()));

    const displayedRecipes = [...filteredRecipes].sort((a, b) => {
        if (sortOption === "Alphabetical") {
            return a.title.localeCompare(b.title);
        }

        if (sortOption === "Cooking time") {
            return a.cookingTime - b.cookingTime;
        }

        return 0;
    });

    return (
        <div>
            <SearchInput searchQuery={searchQuery} onSearchQueryChange={setSearchQuery} onSelectCategory={setSelectedCategory}/>
            <CategoryFilter selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
            <SortSelect sortOption={sortOption} setSortOption={setSortOption}/>
            {displayedRecipes.length > 0 ? (
                <RecipeCardList recipes={displayedRecipes} />
            ) : (
                <p className="px-4 py-12 text-center text-gray-500 sm:px-6 lg:px-8" role="status">
                    No recipes found. Try adjusting your search or filters.
                </p>
            )}
        </div>
    );
}