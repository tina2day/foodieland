import type { sortType } from '@/types/recipe';

export default function SortSelect({sortOption, setSortOption}:{sortOption:sortType; setSortOption:(value:sortType) => void}) {
    return (
        <section className="mb-8 flex justify-end px-4 sm:px-6 lg:px-8">
            <label className="inline-flex items-center gap-3 text-sm font-medium text-gray-500">
                Sort by
                <span className="relative">
                    <select value={sortOption}
                    onChange={(e) => {
                        setSortOption(e.target.value as sortType);
                    }}
                    className="cursor-pointer appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-4 pr-11 text-sm font-medium text-gray-700 shadow-sm transition hover:border-gray-300 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100">
                        <option>Alphabetical</option>
                        <option>Cooking time</option>
                        <option>Default</option>
                    </select>
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="none"
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                    >
                        <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </span>
            </label>
        </section>
    )
}