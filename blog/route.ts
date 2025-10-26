import { NextRequest, NextResponse } from 'next/server';
import { getBlogPosts, createBlogPost, getBlogCategories, getBlogTags } from '@/lib/api/blog';

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '10');
        const category = searchParams.get('category');
        const tag = searchParams.get('tag');
        const published = searchParams.get('published');
        const search = searchParams.get('search');

        const posts = await getBlogPosts({
            page,
            limit,
            category: category || undefined,
            tag: tag || undefined,
            published: published ? published === 'true' : undefined,
            search: search || undefined
        });

        return NextResponse.json(posts);
    } catch (error) {
        console.error('Error fetching blog posts:', error);
        return NextResponse.json(
            { error: 'Error fetching blog posts' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        // Validation
        if (!body.title || !body.content || !body.excerpt || !body.author || !body.category) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        const post = await createBlogPost(body);
        return NextResponse.json(post, { status: 201 });
    } catch (error) {
        console.error('Error creating blog post:', error);
        return NextResponse.json(
            { error: 'Error creating blog post' },
            { status: 500 }
        );
    }
}

// Get categories and tags
export async function OPTIONS(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const type = searchParams.get('type');

        if (type === 'categories') {
            const categories = await getBlogCategories();
            return NextResponse.json(categories);
        }

        if (type === 'tags') {
            const tags = await getBlogTags();
            return NextResponse.json(tags);
        }

        return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
    } catch (error) {
        console.error('Error fetching blog data:', error);
        return NextResponse.json(
            { error: 'Error fetching blog data' },
            { status: 500 }
        );
    }
}