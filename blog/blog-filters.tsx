'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

interface BlogFiltersProps {
    categories: string[];
    tags: string[];
}

export function BlogFilters({ categories, tags }: BlogFiltersProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
    const [selectedTag, setSelectedTag] = useState(searchParams.get('tag') || '');
    const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');

    useEffect(() => {
        const params = new URLSearchParams();

        if (selectedCategory) params.set('category', selectedCategory);
        if (selectedTag) params.set('tag', selectedTag);
        if (searchQuery) params.set('search', searchQuery);

        // Remove page parameter when filters change
        params.delete('page');

        const queryString = params.toString();
        const url = queryString ? `/blog?${queryString}` : '/blog';

        router.push(url);
    }, [selectedCategory, selectedTag, searchQuery, router]);

    const clearFilters = () => {
        setSelectedCategory('');
        setSelectedTag('');
        setSearchQuery('');
    };

    const hasActiveFilters = selectedCategory || selectedTag || searchQuery;

    return (
        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6 mb-6 sm:mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Search Input */}
                <div className="md:col-span-2">
                    <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                        جستجو در مطالب
                    </label>
                    <div className="relative">
                        <input
                            type="text"
                            id="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="عنوان، محتوا یا نویسنده..."
                            className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        />
                        <svg
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>

                {/* Category Filter */}
                <div>
                    <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                        دسته‌بندی
                    </label>
                    <select
                        id="category"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    >
                        <option value="">همه دسته‌بندی‌ها</option>
                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Tag Filter */}
                <div>
                    <label htmlFor="tag" className="block text-sm font-medium text-gray-700 mb-2">
                        برچسب
                    </label>
                    <select
                        id="tag"
                        value={selectedTag}
                        onChange={(e) => setSelectedTag(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    >
                        <option value="">همه برچسب‌ها</option>
                        {tags.map((tag) => (
                            <option key={tag} value={tag}>
                                {tag}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Active Filters and Clear Button */}
            {hasActiveFilters && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="text-sm text-gray-600">فیلترهای فعال:</span>

                    {selectedCategory && (
                        <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                            دسته: {selectedCategory}
                            <button
                                onClick={() => setSelectedCategory('')}
                                className="hover:text-blue-600 transition-colors"
                            >
                                ×
                            </button>
                        </span>
                    )}

                    {selectedTag && (
                        <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                            برچسب: {selectedTag}
                            <button
                                onClick={() => setSelectedTag('')}
                                className="hover:text-green-600 transition-colors"
                            >
                                ×
                            </button>
                        </span>
                    )}

                    {searchQuery && (
                        <span className="inline-flex items-center gap-1 bg-orange-100 text-orange-800 px-2 py-1 rounded text-sm">
                            جستجو: {searchQuery}
                            <button
                                onClick={() => setSearchQuery('')}
                                className="hover:text-orange-600 transition-colors"
                            >
                                ×
                            </button>
                        </span>
                    )}

                    <button
                        onClick={clearFilters}
                        className="text-sm text-red-600 hover:text-red-700 font-medium transition-colors"
                    >
                        حذف همه فیلترها
                    </button>
                </div>
            )}
        </div>
    );
}