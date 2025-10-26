'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BlogPost } from '@prisma/client';

interface BlogSidebarProps {
    categories: string[];
    tags: string[];
    recentPosts: BlogPost[];
}

export function BlogSidebar({ categories, tags, recentPosts }: BlogSidebarProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            window.location.href = `/blog?search=${encodeURIComponent(searchQuery)}`;
        }
    };

    return (
        <aside className="space-y-8">
            {/* Search */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="font-bold text-lg mb-4 text-gray-900">جستجو در وبلاگ</h3>
                <form onSubmit={handleSearch} className="relative">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="کلمه کلیدی را وارد کنید..."
                        className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    />
                    <button
                        type="submit"
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>
                </form>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="font-bold text-lg mb-4 text-gray-900">دسته‌بندی‌ها</h3>
                <ul className="space-y-2">
                    {categories.map((category) => (
                        <li key={category}>
                            <Link
                                href={`/blog?category=${encodeURIComponent(category)}`}
                                className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors group"
                            >
                                <span className="text-gray-700 group-hover:text-blue-600 transition-colors">
                                    {category}
                                </span>
                                <svg className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Recent Posts */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="font-bold text-lg mb-4 text-gray-900">مطالب اخیر</h3>
                <div className="space-y-4">
                    {recentPosts.map((post) => (
                        <Link
                            key={post.id}
                            href={`/blog/${post.slug}`}
                            className="flex gap-3 group hover:no-underline"
                        >
                            <div className="flex-shrink-0 w-16 h-16 relative rounded-lg overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="font-medium text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors mb-1">
                                    {post.title}
                                </h4>
                                <time className="text-xs text-gray-500">
                                    {isClient ? new Date(post.createdAt).toLocaleDateString('fa-IR') : ''}
                                </time>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Popular Tags */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="font-bold text-lg mb-4 text-gray-900">برچسب‌های پرطرفدار</h3>
                <div className="flex flex-wrap gap-2">
                    {tags.slice(0, 10).map((tag) => (
                        <Link
                            key={tag}
                            href={`/blog?tag=${encodeURIComponent(tag)}`}
                            className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 hover:text-gray-900 transition-colors"
                        >
                            #{tag}
                        </Link>
                    ))}
                </div>
            </div>
        </aside>
    );
}