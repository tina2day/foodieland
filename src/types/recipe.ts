export type Category = 
        | 'breakfast'
        | 'vegan'
        | 'meat'
        | 'dessert'
        | 'lunch'
        | 'chocolate';

export type Recipe = {
    id: string;
    title: string;
    category: Category;
    description: string;
    image: string;
    cookingTime: number;
    servings: number;
    ingredients: string[];
    instructions: string[];
};
export interface RecipeCardProps {
    recipe: Recipe;
}
export interface RecipeCardListProps {
    recipes: Recipe[];
}
export type CategoryFilterValue = 'all' | Category;
export type CategoryItem = {
    id: CategoryFilterValue;
    name: string;
    image: string;
}
export type sortType = "Alphabetical" | "Cooking time" | "Default";
export type RecipePageProps = {
    params: Promise<{
        id: string;
    }>
}
export type RecipeFormData = {
    title: string;
    description: string;
    image: string;
    category: Category | "";
    servings: string;
    cookingTime: string;
    ingredients: string;
    instructions: string;
}