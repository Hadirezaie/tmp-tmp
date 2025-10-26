import Image from 'next/image';
import { BlogPost } from '@prisma/client';

interface BlogContentProps {
    post: BlogPost;
}

export function BlogContent({ post }: BlogContentProps) {
    return (
        <article className="bg-white rounded-xl shadow-sm border overflow-hidden">
            {/* Header */}
            <div className="relative h-64 sm:h-80 md:h-96">
                <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
                    priority
                />
                <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex flex-wrap items-center gap-4 text-sm mb-3">
                        <span className="bg-blue-600 text-white px-3 py-1 rounded-full font-medium">
                            {post.category}
                        </span>
                        <time dateTime={post.createdAt.toISOString()} className="font-medium">
                            {new Date(post.createdAt).toLocaleDateString('fa-IR', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </time>
                        <span className="flex items-center gap-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            {post.views} بازدید
                        </span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 leading-tight">
                        {post.title}
                    </h1>
                    <div className="flex items-center gap-2 text-lg">
                        <span className="font-semibold">نویسنده:</span>
                        <span>{post.author}</span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 md:p-12">
                {/* Excerpt */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
                    <p className="text-blue-800 text-lg leading-relaxed font-medium">
                        {post.excerpt}
                    </p>
                </div>

                {/* Main Content */}
                <div className="prose prose-lg max-w-none 
          prose-headings:text-gray-900
          prose-p:text-gray-700 prose-p:leading-relaxed
          prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
          prose-strong:text-gray-900
          prose-em:text-gray-600
          prose-blockquote:border-blue-300 prose-blockquote:bg-blue-50 prose-blockquote:text-gray-700
          prose-ul:text-gray-700 prose-ol:text-gray-700
          prose-li:leading-relaxed
          prose-hr:border-gray-300
          prose-table:border-gray-300
          prose-th:bg-gray-100
          prose-img:rounded-lg
          prose-pre:bg-gray-900
          prose-code:text-gray-800 prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded
        ">
                    <div dangerouslySetInnerHTML={{ __html: formatContent(post.content) }} />
                </div>

                {/* Tags */}
                {post.tags.length > 0 && (
                    <div className="mt-12 pt-8 border-t border-gray-200">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-gray-700 font-medium">برچسب‌ها:</span>
                            {post.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors cursor-pointer"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </article>
    );
}

// Helper function to format content (you can enhance this based on your needs)
function formatContent(content: string): string {
    // Basic formatting - you might want to use a proper markdown parser
    return content
        .replace(/\n/g, '<br>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>');
}