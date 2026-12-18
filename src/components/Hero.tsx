import Image from "next/image";
export default function Hero() {
    return (
        <section className="flex w-full justify-center bg-white px-4 py-6 dark:bg-gray-900 max-[560px]:px-3 max-[560px]:py-4 sm:px-6 sm:py-8 lg:px-20 lg:py-10">
            <div className="relative flex w-full flex-col justify-center rounded-t-3xl bg-blue-100 p-6 max-[560px]:p-4 sm:p-8 lg:min-h-[620px] lg:w-1/2 rounded-l-3xl rounded-tr-none lg:p-12">
                <h1 className="mb-10 text-left font-inter text-3xl font-semibold max-[560px]:mb-6 max-[560px]:text-2xl md:text-5xl xl:text-6xl dark:text-white">
                    Spicy delicious chicken wings
                </h1>
                <p className="mb-6 text-justify font-regular text-sm text-gray-500 max-[560px]:mb-4 max-[560px]:text-xs md:text-sm lg:mb-8 lg:text-base dark:text-gray-400">
                    Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore
                    et dolore magna aliqut enim ad minim
                </p>
                <div className="mb-8 flex flex-wrap justify-start gap-3 max-[560px]:mb-6 max-[560px]:gap-2">
                    <div className="flex items-center gap-[10px] rounded-xl bg-blue-200 p-2 max-[560px]:gap-2 max-[560px]:p-1.5">
                        <Image
                            className="h-[20px] w-[20px] max-[560px]:h-4 max-[560px]:w-4"
                            src="/images/Timer.svg"
                            alt="Timer logo"
                            width={500}
                            height={300}
                        />
                        <p className="whitespace-nowrap font-inter text-sm font-medium text-gray-600 max-[560px]:text-xs">30 Minutes</p>
                    </div>
                    <div className="flex items-center gap-[10px] rounded-xl bg-blue-200 p-2 max-[560px]:gap-2 max-[560px]:p-1.5">
                        <Image
                            className="h-[20px] w-[20px] max-[560px]:h-4 max-[560px]:w-4"
                            src="/images/ForkKnife.svg"
                            alt="Fork and Knife logo"
                            width={500}
                            height={300}
                        />
                        <p className="whitespace-nowrap font-inter text-sm font-medium text-gray-600 max-[560px]:text-xs">Chicken</p>
                    </div>
                </div>
                <div className="mt-auto flex justify-end pt-4 max-[560px]:pt-3 lg:pt-8">
                    <a href="#catalog" className="inline-flex items-center gap-2 whitespace-nowrap rounded-2xl bg-black px-4 py-4 font-inter font-medium text-white hover:bg-gray-600 max-[560px]:gap-1.5 max-[560px]:px-3 max-[560px]:py-3 max-[560px]:text-sm">
                        View Recipes
                        <Image
                            className="h-[20px] w-[20px] max-[560px]:h-4 max-[560px]:w-4"
                            src="/images/PlayCircle.svg"
                            alt="Play Circle logo"
                            width={500}
                            height={300}
                        />
                    </a>
                </div>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-b-3xl bg-blue-100 lg:aspect-auto lg:min-h-[620px] lg:w-1/2 rounded-r-3xl rounded-bl-none">
                <Image
                    className="object-cover"
                    src="/images/recipe.png"
                    alt="Favorite Recipes"
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                />
            </div>
        </section>
    );
}