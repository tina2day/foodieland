import { categories } from "@/data/categories";
import type { CategoryFilterValue, CategoryItem } from "@/types/recipe";

export default function SearchInput({searchQuery, onSearchQueryChange, onSelectCategory}: {searchQuery: string; onSearchQueryChange: (query: string) => void; onSelectCategory: (category: CategoryFilterValue) => void;}) {
    return (
        <div className="mb-8 px-4 sm:px-6 lg:px-8">
            <label htmlFor="search" className="sr-only">Search</label>
            <input
                type="text"
                id="search"
                placeholder="Search recipes..."
                value={searchQuery}
                className="w-full max-w-xl border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) => {onSearchQueryChange(e.target.value);
                            const needCategory: CategoryItem| undefined = categories.find((category)=>{
                        return e.target.value.trim().toLowerCase().includes(category.id);
                    });
                    if(needCategory) {
                        onSelectCategory(needCategory.id);
                    }else {
                        onSelectCategory("all");
                    }                    }}
            />
        </div>
    );
}