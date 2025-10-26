import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getBlogPostBySlug, getBlogPosts, getBlogCategories, getBlogTags } from '@/lib/api/blog';
import { BlogContent } from '@/components/blog/blog-content';
import { BlogSidebar } from '@/components/blog/blog-sidebar';
import { BlogPost } from '@prisma/client';

interface BlogPostPageProps {
    params: {
        slug: string;
    };
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
    const post = await getBlogPostBySlug(params.slug);

    if (!post) {
        return {
            title: 'مطلب یافت نشد',
        };
    }

    return {
        title: `${post.title} | وبلاگ خودرو`,
        description: post.excerpt,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            images: [post.image],
            type: 'article',
            publishedTime: post.createdAt.toISOString(),
            authors: [post.author],
        },
    };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const post = await getBlogPostBySlug(params.slug);

    if (!post || !post.published) {
        notFound();
    }

    const [categories, tags, recentPosts] = await Promise.all([
        getBlogCategories(),
        getBlogTags(),
        getBlogPosts({ limit: 5, published: true })
    ]);

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        <BlogContent post={post} />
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

export async function generateStaticParams() {
    const { posts } = await getBlogPosts({ limit: 100, published: true });

    return posts.map((post: BlogPost) => ({
        slug: post.slug,
    }));
}
