"use client";

import { useState } from "react";
import type { Recipe } from "@/types/recipe";
import Image from "next/image";
import Link from "next/link";
type RecipeDetailsProps = {
    recipe: Recipe;
    onDelete?: () => void;
};

export default function RecipeDetails({ recipe, onDelete }: RecipeDetailsProps) {
    const [imageError, setImageError] = useState(false);
    const imageSrc = imageError ? "/images/recipe.png" : recipe.image;
    const isExternalImage = /^https?:\/\//i.test(recipe.image);

    return (
        <main className="mx-auto w-full max-w-7xl px-4 py-8 font-inter text-gray-800 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-gray-900"
        >
          <span aria-hidden="true">&larr;</span>
          Back to recipes
        </Link>
        {onDelete && (
          <button
            type="button"
            onClick={onDelete}
            className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
          >
            Delete recipe
          </button>
        )}
      </div>

      <article>
        <header className="grid overflow-hidden rounded-3xl bg-blue-100 shadow-sm lg:grid-cols-2">
          <div className="relative aspect-[4/3] min-h-64 lg:order-2 lg:aspect-auto lg:min-h-[480px]">
            <Image
              alt={recipe.title}
              className="object-cover"
              src={imageSrc}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 50vw"
              unoptimized={!imageError && isExternalImage}
              onError={() => setImageError(true)}
            />
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
            <span className="mb-4 w-fit rounded-full bg-white px-4 py-2 text-sm font-medium capitalize text-gray-600">
              {recipe.category}
            </span>
            <h1 className="mb-4 break-words text-3xl font-semibold tracking-tight text-gray-900 [overflow-wrap:anywhere] sm:text-4xl lg:text-5xl">
              {recipe.title}
            </h1>
            <p className="mb-8 max-w-xl leading-7 text-gray-600">
              {recipe.description}
            </p>

            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3">
                <Image
                  src="/images/Timer.svg"
                  alt=""
                  width={20}
                  height={20}
                />
                <div>
                  <p className="text-xs text-gray-500">Preparation time</p>
                  <p className="text-sm font-semibold text-gray-800">
                    {recipe.cookingTime} minutes
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3">
                <Image
                  src="/images/ForkKnife.svg"
                  alt=""
                  width={20}
                  height={20}
                />
                <div>
                  <p className="text-xs text-gray-500">Servings</p>
                  <p className="text-sm font-semibold text-gray-800">
                    {recipe.servings}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <section className="rounded-3xl bg-blue-50 p-6 sm:p-8">
            <h2 className="mb-6 text-2xl font-semibold text-gray-900">
              Ingredients
            </h2>
            <ul className="space-y-4">
              {recipe.ingredients.map((ingredient) => (
                <li
                  key={ingredient}
                  className="flex items-start gap-3 border-b border-blue-100 pb-4 leading-6 text-gray-600 last:border-0 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-400"
                  />
                  {ingredient}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100 sm:p-8">
            <h2 className="mb-6 text-2xl font-semibold text-gray-900">
              Instructions
            </h2>
            <ol className="space-y-5">
              {recipe.instructions.map((instruction, index) => (
                <li
                  key={instruction}
                  className="flex items-start gap-4 leading-7 text-gray-600"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-gray-800">
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{instruction}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </article>
    </main>
    )
}