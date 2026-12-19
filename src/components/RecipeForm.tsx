"use client";
import { categories } from "@/data/categories"
import { useState, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import type { Recipe, RecipeFormData } from "@/types/recipe";
import { getUserRecipes, saveUserRecipes } from "@/lib/userRecipes";

type RecipeFormErrors = Partial<Record<keyof RecipeFormData, string>>;

function toLines(value: string) {
    return value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
}

function isHttpsUrl(value: string) {
    try {
        return new URL(value).protocol === "https:";
    } catch {
        return false;
    }
}

function FieldError({ id, message }: { id: string; message?: string }) {
    if (!message) {
        return null;
    }

    return (
        <p id={id} className="mt-1 text-sm text-red-600" role="alert">
            {message}
        </p>
    );
}

export default function RecipeForm() {
    const categoriesForm = categories.filter((category) => category.id !== "all");
    const fieldClassName = "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100";
    const router = useRouter();
    const [errors, setErrors] = useState<RecipeFormErrors>({});
    const [saveError, setSaveError] = useState<string | null>(null);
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

    function updateFormField<Key extends keyof RecipeFormData>(
        field: Key,
        value: RecipeFormData[Key],
    ) {
        setFormData((previous) => ({ ...previous, [field]: value }));
        setErrors((previous) => ({ ...previous, [field]: undefined }));
        setSaveError(null);
    }

    function onSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        const title = formData.title.trim();
        const description = formData.description.trim();
        const image = formData.image.trim();
        const ingredients = toLines(formData.ingredients);
        const instructions = toLines(formData.instructions);
        const cookingTime = Number(formData.cookingTime);
        const servings = Number(formData.servings);
        const selectedCategory = categoriesForm.find(
            (category) => category.id === formData.category,
        );
        const nextErrors: RecipeFormErrors = {};

        if (!title) {
            nextErrors.title = "Recipe name is required.";
        }
        if (!description) {
            nextErrors.description = "Description is required.";
        }
        if (!selectedCategory || selectedCategory.id === "all") {
            nextErrors.category = "Please select a valid category.";
        }
        if (!isHttpsUrl(image)) {
            nextErrors.image = "Enter a valid HTTPS image URL.";
        }
        if (!Number.isInteger(cookingTime) || cookingTime <= 0) {
            nextErrors.cookingTime = "Enter a positive whole number of minutes.";
        }
        if (!Number.isInteger(servings) || servings <= 0) {
            nextErrors.servings = "Enter a positive whole number of servings.";
        }
        if (ingredients.length === 0) {
            nextErrors.ingredients = "Enter at least one ingredient.";
        }
        if (instructions.length === 0) {
            nextErrors.instructions = "Enter at least one preparation step.";
        }

        setErrors(nextErrors);
        setSaveError(null);

        if (Object.keys(nextErrors).length > 0 || !selectedCategory || selectedCategory.id === "all") {
            return;
        }

        const newRecipe: Recipe = {
            id: crypto.randomUUID(),
            title,
            description,
            image,
            category: selectedCategory.id,
            servings,
            cookingTime,
            ingredients,
            instructions,
        };

        try {
            saveUserRecipes([...getUserRecipes(), newRecipe]);
        } catch {
            setSaveError("Your recipe could not be saved. Please try again.");
            return;
        }

        router.push("/");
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

            <form className="space-y-5" onSubmit={onSubmit} noValidate>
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
                        onChange={(e) => updateFormField("title", e.target.value)}
                        aria-invalid={Boolean(errors.title)}
                        aria-describedby={errors.title ? "recipe-title-error" : undefined}
                    />
                    <FieldError id="recipe-title-error" message={errors.title} />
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
                        onChange={(e) => updateFormField("description", e.target.value)}
                        aria-invalid={Boolean(errors.description)}
                        aria-describedby={errors.description ? "recipe-description-error" : undefined}
                    />
                    <FieldError id="recipe-description-error" message={errors.description} />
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
                        onChange={(e) => updateFormField("image", e.target.value)}
                        aria-invalid={Boolean(errors.image)}
                        aria-describedby={errors.image ? "recipe-image-error" : undefined}
                    />
                    <FieldError id="recipe-image-error" message={errors.image} />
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
                                updateFormField("category", selectedCategory);
                            }
                        }}
                        aria-invalid={Boolean(errors.category)}
                        aria-describedby={errors.category ? "recipe-category-error" : undefined}
                    >
                        <option value="" disabled>Select a category</option>
                        {categoriesForm.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                    <FieldError id="recipe-category-error" message={errors.category} />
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
                            step={1}
                            placeholder="30"
                            className={fieldClassName}
                            onChange={(e) => updateFormField("cookingTime", e.target.value)}
                            aria-invalid={Boolean(errors.cookingTime)}
                            aria-describedby={errors.cookingTime ? "recipe-cooking-time-error" : undefined}
                        />
                        <FieldError id="recipe-cooking-time-error" message={errors.cookingTime} />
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
                            step={1}
                            placeholder="2"
                            className={fieldClassName}
                            onChange={(e) => updateFormField("servings", e.target.value)}
                            aria-invalid={Boolean(errors.servings)}
                            aria-describedby={errors.servings ? "recipe-servings-error" : undefined}
                        />
                        <FieldError id="recipe-servings-error" message={errors.servings} />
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
                        onChange={(e) => updateFormField("ingredients", e.target.value)}
                        aria-invalid={Boolean(errors.ingredients)}
                        aria-describedby={errors.ingredients ? "recipe-ingredients-error" : undefined}
                    />
                    <FieldError id="recipe-ingredients-error" message={errors.ingredients} />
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
                        onChange={(e) => updateFormField("instructions", e.target.value)}
                        aria-invalid={Boolean(errors.instructions)}
                        aria-describedby={errors.instructions ? "recipe-instructions-error" : undefined}
                    />
                    <FieldError id="recipe-instructions-error" message={errors.instructions} />
                </div>

                {saveError && (
                    <p className="text-sm text-red-600" role="alert">
                        {saveError}
                    </p>
                )}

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