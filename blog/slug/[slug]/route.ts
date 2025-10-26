import { NextRequest, NextResponse } from 'next/server';
import { getBlogPostBySlug, incrementBlogViews } from '@/lib/api/blog';

interface Context {
    params: {
        slug: string;
    };
}

export async function GET(request: NextRequest, context: Context) {
    try {
        const { slug } = context.params;
        const post = await getBlogPostBySlug(slug);

        if (!post) {
            return NextResponse.json(
                { error: 'Blog post not found' },
                { status: 404 }
            );
        }

        // Increment views if the post is published and not in admin mode
        const isAdmin = request.headers.get('referer')?.includes('/admin');
        if (post.published && !isAdmin) {
            await incrementBlogViews(post.id);
        }

        return NextResponse.json(post);
    } catch (error) {
        console.error('Error fetching blog post by slug:', error);
        return NextResponse.json(
            { error: 'Error fetching blog post' },
            { status: 500 }
        );
    }
}