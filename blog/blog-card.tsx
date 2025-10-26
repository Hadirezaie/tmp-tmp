import Link from 'next/link';
import Image from 'next/image';
import { BlogPost } from '@prisma/client';

interface BlogCardProps {
    post: BlogPost;
    featured?: boolean;
}

export function BlogCard({ post, featured = false }: BlogCardProps) {
    if (featured) {
        return (
            <article className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <Link href={`/blog/${post.slug}`} className="block">
                    <div className="md:flex">
                        <div className="md:flex-1 relative h-64 md:h-auto">
                            <Image
                                src={post.image}
                                alt={post.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                                priority
                            />
                        </div>
                        <div className="md:flex-1 p-6 md:p-8 flex flex-col justify-center">
                            <div className="flex items-center gap-3 text-sm text-gray-600 mb-3">
                                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                                    {post.category}
                                </span>
                                <span>•</span>
                                <time dateTime={post.createdAt.toISOString()}>
                                    {new Date(post.createdAt).toLocaleDateString('fa-IR')}
                                </time>
                            </div>
                            <h3 className="font-bold text-xl md:text-2xl lg:text-3xl mb-3 line-clamp-2">
                                {post.title}
                            </h3>
                            <p className="text-gray-700 text-base md:text-lg mb-4 line-clamp-3">
                                {post.excerpt}
                            </p>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <span className="font-medium">توسط {post.author}</span>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                    <span className="flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                        {post.views}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Link>
            </article>
        );
    }

    return (
        <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            <Link href={`/blog/${post.slug}`} className="block">
                <div className="relative h-48 sm:h-56 md:h-64 lg:h-48 xl:h-56">
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                </div>
                <div className="p-4 sm:p-6">
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                            {post.category}
                        </span>
                        <span>•</span>
                        <time dateTime={post.createdAt.toISOString()}>
                            {new Date(post.createdAt).toLocaleDateString('fa-IR')}
                        </time>
                    </div>
                    <h3 className="font-bold text-lg sm:text-xl mb-3 line-clamp-2 leading-tight">
                        {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base mb-4 line-clamp-3 leading-relaxed">
                        {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500 font-medium">توسط {post.author}</span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            {post.views}
                        </span>
                    </div>
                </div>
            </Link>
        </article>
    );
}