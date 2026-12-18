import { recipes } from "@/data/recipes";
import type { Recipe, RecipePageProps } from "@/types/recipe";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export function generateStaticParams() {
  return recipes.map(({ id }) => ({ id }));
}

export default async function RecipePage({ params }: RecipePageProps) {
  const { id } = await params;
  const recipe: Recipe | undefined = recipes.find((recipe) => recipe.id === id);

  if (!recipe) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 font-inter text-gray-800 sm:px-6 sm:py-12 lg:px-8">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-gray-900"
      >
        <span aria-hidden="true">&larr;</span>
        Back to recipes
      </Link>

      <article>
        <header className="grid overflow-hidden rounded-3xl bg-blue-100 shadow-sm lg:grid-cols-2">
          <div className="relative aspect-[4/3] min-h-64 lg:order-2 lg:aspect-auto lg:min-h-[480px]">
            <Image
              alt={recipe.title}
              className="object-cover"
              src={recipe.image}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 50vw"
            />
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
            <span className="mb-4 w-fit rounded-full bg-white px-4 py-2 text-sm font-medium capitalize text-gray-600">
              {recipe.category}
            </span>
            <h1 className="mb-4 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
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
  );
}
