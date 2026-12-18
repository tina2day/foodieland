'use client';
import { useState} from "react";
import RecipeCardList from "./RecipeCardList";
import type { CategoryFilterValue, sortType } from "@/types/recipe";
import CategoryFilter from "./CategoryFilter";
import { recipes } from "@/data/recipes";
import SearchInput from "./SearchInput";
import SortSelect from "./SortSelect";

export default function RecipeCatalog() {
    const [selectedCategory, setSelectedCategory] = useState<CategoryFilterValue>('all');
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [sortOption, setSortOption] = useState<sortType>("Сброс");

    const filteredRecipes = recipes
        .filter((recipe) => recipe.category === selectedCategory || selectedCategory === "all")
        .filter((recipe) => recipe.title.toLowerCase().includes(searchQuery.trim().toLowerCase()));

    const displayedRecipes = [...filteredRecipes].sort((a, b) => {
        if (sortOption === "По алфавиту") {
            return a.title.localeCompare(b.title);
        }

        if (sortOption === "По скорости") {
            return a.cookingTime - b.cookingTime;
        }

        return 0;
    });

    return (
        <div>
            <SearchInput searchQuery={searchQuery} onSearchQueryChange={setSearchQuery} onSelectCategory={setSelectedCategory}/>
            <CategoryFilter selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
            <SortSelect sortOption={sortOption} setSortOption={setSortOption}/>
            <RecipeCardList recipes={displayedRecipes} />
        </div>
    );
}