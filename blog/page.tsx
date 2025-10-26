import { Metadata } from 'next';
import { getBlogPosts, getBlogCategories, getBlogTags } from '@/lib/api/blog';
import { BlogCard } from '@/components/blog/blog-card';
import { BlogFilters } from '@/components/blog/blog-filters';
import { BlogSidebar } from '@/components/blog/blog-sidebar';
import { Pagination } from '@/components/ui/pagination';

interface BlogPageProps {
    searchParams: {
        page?: string;
        category?: string;
        tag?: string;
        search?: string;
    };
}

export const metadata: Metadata = {
    title: 'وبلاگ | مقالات و اخبار خودرو',
    description: 'آخرین مقالات، اخبار و مطالب آموزشی در زمینه خودرو',
};

export default async function BlogPage({ searchParams }: BlogPageProps) {
    const page = parseInt(searchParams.page || '1');
    const limit = 9;

    const [blogData, categories, tags, recentPosts] = await Promise.all([
        getBlogPosts({
            page,
            limit,
            category: searchParams.category,
            tag: searchParams.tag,
            published: true,
            search: searchParams.search
        }),
        getBlogCategories(),
        getBlogTags(),
        getBlogPosts({ limit: 5, published: true })
    ]);

    const { posts, pagination } = blogData;

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-8 sm:mb-12">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        وبلاگ خودرو
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        آخرین مقالات، اخبار و مطالب آموزشی در زمینه خودرو را در اینجا بخوانید
                    </p>
                </div>

                {/* Filters */}
                <BlogFilters categories={categories} tags={tags} />

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        {posts.length === 0 ? (
                            <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
                                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                <h3 className="text-lg font-medium text-gray-900 mb-2">مطلبی یافت نشد</h3>
                                <p className="text-gray-600">
                                    {searchParams.search || searchParams.category || searchParams.tag
                                        ? 'با فیلترهای انتخاب شده هیچ مطلبی وجود ندارد.'
                                        : 'هنوز هیچ مطلبی منتشر نشده است.'}
                                </p>
                            </div>
                        ) : (
                            <>
                                {/* Featured Post */}
                                {page === 1 && posts.length > 0 && (
                                    <div className="mb-8">
                                        <BlogCard post={posts[0]} featured={true} />
                                    </div>
                                )}

                                {/* Posts Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
                                    {posts.slice(page === 1 ? 1 : 0).map((post) => (
                                        <BlogCard key={post.id} post={post} />
                                    ))}
                                </div>

                                {/* Pagination */}
                                {pagination.pages > 1 && (
                                    <Pagination
                                        currentPage={pagination.page}
                                        totalPages={pagination.pages}
                                        baseUrl="/blog"
                                        searchParams={searchParams}
                                    />
                                )}
                            </>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <BlogSidebar
                            categories={categories}
                            tags={tags}
                            recentPosts={recentPosts.posts}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}