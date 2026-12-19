import { categories } from "@/data/categories";
import type { CategoryFilterValue } from "@/types/recipe";
import Image from "next/image";

function CategoryImage({ src, name }: { src: string; name: string }) {
    return (
        <div className="relative h-24">
            <Image
                src={src}
                alt=""
                width={140}
                height={100}
                aria-hidden="true"
                className="absolute top-8 left-1/2 h-24 w-full -translate-x-1/2 scale-90 object-contain opacity-30 blur-lg"
            />
            <Image
                src={src}
                alt={name}
                width={140}
                height={100}
                className="relative z-10 h-24 w-full object-contain"
            />
        </div>
    );
}

export default function CategoryFilter({ selectedCategory, onSelectCategory }: { selectedCategory: CategoryFilterValue; onSelectCategory: (category: CategoryFilterValue) => void }) {
    return (
        <section className="mb-8 px-4 font-inter sm:px-6 lg:px-8">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">Categories</h2>

                <button
                    type="button"
                    onClick={() => onSelectCategory("all")}
                    aria-pressed={selectedCategory === "all"}
                    className="rounded-full px-4 py-2 font-medium hover:bg-gray-100"
                >
                    All
                </button>
            </div>

            <div className="flex flex-nowrap gap-4 overflow-x-auto pb-2 justify-between">
                {categories.filter((category) => category.id !== "all")
                .map((category) => (
                    <button
                        key={category.id}
                        type="button"
                        onClick={() => onSelectCategory(category.id)}
                        aria-pressed={selectedCategory === category.id}
                        className={`w-36 shrink-0 rounded-xl border text-left transition ${
                                selectedCategory === category.id
                                    ? "border-blue-500 ring-2 ring-blue-200"
                                    : "border-gray-200 hover:border-gray-400"
                            }`}
                    >
                            <CategoryImage src={category.image} name={category.name} />
                            <span className="block p-3 font-medium">
                                {category.name}
                            </span>
                    </button>
                ))}
            </div>
        </section>
    );
}