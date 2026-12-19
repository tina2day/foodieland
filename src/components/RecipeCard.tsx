'use client';

import type { RecipeCardProps } from "@/types/recipe";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
    FAVORITES_CHANGE_EVENT,
    getFavoriteIds,
    saveFavoriteIds,
} from "@/lib/favorites";

export default function RecipeCard({ recipe }: RecipeCardProps) {
    const [isFavorite, setIsFavorite] = useState(false);
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        const syncFavorite = () => {
            setIsFavorite(getFavoriteIds().includes(recipe.id));
        };

        syncFavorite();
        window.addEventListener(FAVORITES_CHANGE_EVENT, syncFavorite);
        window.addEventListener("storage", syncFavorite);

        return () => {
            window.removeEventListener(FAVORITES_CHANGE_EVENT, syncFavorite);
            window.removeEventListener("storage", syncFavorite);
        };
    }, [recipe.id]);

    const toggleFavorite = () => {
        const favoriteIds = getFavoriteIds();
        const updatedFavoriteIds = isFavorite
            ? favoriteIds.filter((id) => id !== recipe.id)
            : [...favoriteIds, recipe.id];

        saveFavoriteIds(updatedFavoriteIds);
        setIsFavorite(updatedFavoriteIds.includes(recipe.id));
    };
    const imageSrc = imageError ? "/images/recipe.png" : recipe.image;
    const isExternalImage = /^https?:\/\//i.test(recipe.image);

    return (
        <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl bg-[#E7FAFE] shadow-md transition-transform hover:scale-105 max-[560px]:max-w-[250px]">
            <div className="relative w-full">
                <Link href={`/recipes/${recipe.id}`}>
                    <Image
                        className="block h-auto w-full rounded-2xl"
                        src={imageSrc}
                        alt={recipe.title}
                        width={300}
                        height={200}
                        unoptimized={!imageError && isExternalImage}
                        onError={() => setImageError(true)}
                    />
                </Link>
                <button
                    type="button"
                    aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                    aria-pressed={isFavorite}
                    onClick={toggleFavorite}
                    className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-black/10 max-[560px]:h-9 max-[560px]:w-9"
                >
                    <svg
                        aria-hidden="true"
                        className={`h-6 w-6 max-[560px]:h-5 max-[560px]:w-5 ${
                            isFavorite ? "fill-pink-500 stroke-pink-500" : "fill-none stroke-gray-500"
                        }`}
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
                    </svg>
                </button>
            </div>
            <Link href={`/recipes/${recipe.id}`}>
                <h2 className="mt-2 mb-2 min-h-14 break-words px-2 font-bold leading-6 text-gray-800 [overflow-wrap:anywhere] max-[560px]:text-lg">
                    {recipe.title}
                </h2>
            </Link>
            <div className="mb-4 ml-2 flex flex-wrap justify-start gap-3 max-[560px]:mb-6 max-[560px]:gap-2">
                <div className="flex items-center gap-[10px] rounded-xl bg-white p-2 max-[560px]:gap-2 max-[560px]:p-1.5">
                    <Image
                        className="h-[20px] w-[20px] max-[560px]:h-4 max-[560px]:w-4"
                        src="/images/Timer.svg"
                        alt="Timer logo"
                        width={500}
                        height={300}
                    />
                    <p className="whitespace-nowrap font-inter text-sm font-medium text-gray-600 max-[560px]:text-xs">{recipe.cookingTime} Minutes</p>
                </div>
                <div className="flex items-center gap-[10px] rounded-xl bg-white p-2 max-[560px]:gap-2 max-[560px]:p-1.5">
                    <Image
                        className="h-[20px] w-[20px] max-[560px]:h-4 max-[560px]:w-4"
                        src="/images/ForkKnife.svg"
                        alt="Fork and Knife logo"
                        width={500}
                        height={300}
                    />
                    <p className="whitespace-nowrap font-inter text-sm font-medium text-gray-600 max-[560px]:text-xs">{recipe.category.charAt(0).toUpperCase() + recipe.category.slice(1)}</p>
                </div>
            </div>
        </div>
    )
}