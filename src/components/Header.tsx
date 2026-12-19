"use client";
import Image from "next/image";
import Link from 'next/link';
import { usePathname } from "next/navigation";
export default function Header() {
    const pathname = usePathname();
    return (
        <header className="flex flex-wrap items-center justify-between gap-3 bg-white px-4 py-4 text-white sm:px-6 sm:py-6 lg:px-20 lg:py-10">
            <Link href="/">
            <Image
                className="h-[30px] w-[110px] dark:invert max-[560px]:h-[22px] max-[560px]:w-[80px]"
                src="/images/logo.svg"
                alt="Foodieland logo"
                width={400}
                height={400}
                priority
            />
            </Link>
            <nav className="flex items-center">
                <Link href="/" className="rounded-md px-3 py-2 font-inter text-base font-medium text-gray-600 hover:text-gray-900 max-[560px]:px-2 max-[560px]:py-1 max-[560px]:text-xs">
                    Home
                </Link>
                <Link href="/favorites" className="rounded-md px-3 py-2 font-inter text-base font-medium text-gray-600 hover:text-gray-900 max-[560px]:px-2 max-[560px]:py-1 max-[560px]:text-xs">
                    Favorites
                </Link>
            </nav>
            {pathname !== "/recipes/new" && <Link href="/recipes/new" className="rounded-lg bg-black px-4 py-2 font-inter text-base font-medium text-white hover:bg-gray-900 max-[560px]:px-2 max-[560px]:py-2 max-[560px]:text-xs">
                + Add recipe
            </Link>}
        </header>
    );
}