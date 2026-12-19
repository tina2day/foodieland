"use client";
import { categories } from "@/data/categories"
import { useState, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import type { Recipe, RecipeFormData } from "@/types/recipe";
import { getUserRecipes, saveUserRecipes } from "@/lib/userRecipes";
export default function RecipeForm() {
    const categoriesForm = categories.filter((category) => category.id !== "all");
    const fieldClassName = "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100";
    const router = useRouter();
    const [formData, setFormData] = useState<RecipeFormData>({
        title: "",
        description: "",
        image: "",
        category: "",
        servings: "",
        cookingTime: "",
        ingredients: "",
        instructions: "",
    });
    function onSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        if(formData.category !== "") {
            const toLines = (value: string) =>
                value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
            const newRecipe:Recipe = {
            id: crypto.randomUUID(),
            title: formData.title,
            description: formData.description,
            image: formData.image,
            category: formData.category,
            servings: Number(formData.servings),
            cookingTime: Number(formData.cookingTime),
            ingredients: toLines(formData.ingredients),
            instructions: toLines(formData.instructions),
        } 
        const userRecipes: Recipe[] = getUserRecipes();
        saveUserRecipes([...userRecipes, newRecipe]);
        router.push("/");
        }
    }
    return (
        <section className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100 sm:p-10">
            <div className="mb-8">
                <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                    Create a recipe
                </h1>
                <p className="mt-3 leading-6 text-gray-500">
                    Add the details below to share your favorite dish.
                </p>
            </div>

            <form className="space-y-5" onSubmit={onSubmit}>
                <div>
                    <label htmlFor="recipe-title" className="mb-2 block text-sm font-medium text-gray-700">
                        Recipe name
                    </label>
                    <input
                        id="recipe-title"
                        value={formData.title}
                        name="title"
                        type="text"
                        placeholder="e.g. Creamy tomato pasta"
                        className={fieldClassName}
                        onChange={(e) => {setFormData((prev) => {return {...prev, title: e.target.value}})}}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="recipe-description" className="mb-2 block text-sm font-medium text-gray-700">
                        Description
                    </label>
                    <textarea
                        id="recipe-description"
                        name="description"
                        rows={4}
                        value={formData.description}
                        placeholder="Tell us what makes this recipe special..."
                        className={`${fieldClassName} resize-y`}
                        onChange={(e) => {setFormData((prev) => {return {...prev, description: e.target.value}})}}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="recipe-image" className="mb-2 block text-sm font-medium text-gray-700">
                        Image URL
                    </label>
                    <input
                        id="recipe-image"
                        name="image"
                        type="url"
                        value={formData.image}
                        placeholder="https://example.com/image.jpg"
                        className={fieldClassName}
                        onChange={(e) => {setFormData((prev) => {return {...prev, image: e.target.value}})}}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="recipe-category" className="mb-2 block text-sm font-medium text-gray-700">
                        Category
                    </label>
                    <select
                        id="recipe-category"
                        name="category"
                        value={formData.category}
                        className={`${fieldClassName} appearance-none`}
                        onChange={(e) => {
                            const selectedCategory = categoriesForm.find((category) => category.id === e.target.value)?.id;
                            if (selectedCategory && selectedCategory !== "all") {
                                setFormData((prev) => ({ ...prev, category: selectedCategory }));
                            }
                        }}
                        required
                    >
                        <option value="" disabled>Select a category</option>
                        {categoriesForm.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label htmlFor="recipe-cooking-time" className="mb-2 block text-sm font-medium text-gray-700">
                            Preparation time (min)
                        </label>
                        <input
                            id="recipe-cooking-time"
                            name="cookingTime"
                            value={formData.cookingTime}
                            type="number"
                            min={1}
                            placeholder="30"
                            className={fieldClassName}
                            onChange={(e) => {setFormData((prev) => {return {...prev, cookingTime: e.target.value}})}}
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="recipe-servings" className="mb-2 block text-sm font-medium text-gray-700">
                            Servings
                        </label>
                        <input
                            id="recipe-servings"
                            name="servings"
                            type="number"
                            value={formData.servings}
                            min={1}
                            placeholder="2"
                            className={fieldClassName}
                            onChange={(e) => {setFormData((prev) => {return {...prev, servings: e.target.value}})}}
                            required
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="recipe-ingredients" className="mb-2 block text-sm font-medium text-gray-700">
                        Ingredients
                    </label>
                    <textarea
                        id="recipe-ingredients"
                        name="ingredients"
                        rows={5}
                        value={formData.ingredients}
                        placeholder={"Enter one ingredient per line, e.g.\n2 eggs\n1 cup flour"}
                        className={`${fieldClassName} resize-y`}
                        onChange={(e) => {setFormData((prev) => {return {...prev, ingredients: e.target.value}})}}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="recipe-instructions" className="mb-2 block text-sm font-medium text-gray-700">
                        Instructions
                    </label>
                    <textarea
                        id="recipe-instructions"
                        name="instructions"
                        rows={6}
                        value={formData.instructions}
                        placeholder={"Enter one step per line, e.g.\nPreheat the oven.\nMix the ingredients."}
                        className={`${fieldClassName} resize-y`}
                        onChange={(e) => {setFormData((prev) => {return {...prev, instructions: e.target.value}})}}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full rounded-xl bg-black px-5 py-3.5 font-medium text-white transition hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-200"
                >
                    Add recipe
                </button>
            </form>
        </section>
    )
}