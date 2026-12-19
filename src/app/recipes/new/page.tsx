import { recipes } from "@/data/recipes";
import RecipeForm from "@/components/RecipeForm";

export function generateStaticParams() {
  return recipes.map(({ id }) => ({ id }));
}

export default async function NewRecipePage() {

  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-7xl items-center justify-center px-4  font-inter text-gray-800 sm:px-6 lg:px-8">
      <RecipeForm />
    </main>
  );
}
