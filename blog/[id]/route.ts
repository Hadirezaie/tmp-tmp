import { NextRequest, NextResponse } from 'next/server';
import { getBlogPostById, updateBlogPost, deleteBlogPost } from '@/lib/api/blog';

interface Context {
    params: {
        id: string;
    };
}

export async function GET(request: NextRequest, context: Context) {
    try {
        const { id } = context.params;
        const post = await getBlogPostById(id);

        if (!post) {
            return NextResponse.json(
                { error: 'Blog post not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(post);
    } catch (error) {
        console.error('Error fetching blog post:', error);
        return NextResponse.json(
            { error: 'Error fetching blog post' },
            { status: 500 }
        );
    }
}

export async function PUT(request: NextRequest, context: Context) {
    try {
        const { id } = context.params;
        const body = await request.json();

        const existingPost = await getBlogPostById(id);
        if (!existingPost) {
            return NextResponse.json(
                { error: 'Blog post not found' },
                { status: 404 }
            );
        }

        const updatedPost = await updateBlogPost(id, body);
        return NextResponse.json(updatedPost);
    } catch (error) {
        console.error('Error updating blog post:', error);
        return NextResponse.json(
            { error: 'Error updating blog post' },
            { status: 500 }
        );
    }
}

export async function DELETE(request: NextRequest, context: Context) {
    try {
        const { id } = context.params;

        const existingPost = await getBlogPostById(id);
        if (!existingPost) {
            return NextResponse.json(
                { error: 'Blog post not found' },
                { status: 404 }
            );
        }

        await deleteBlogPost(id);
        return NextResponse.json({ message: 'Blog post deleted successfully' });
    } catch (error) {
        console.error('Error deleting blog post:', error);
        return NextResponse.json(
            { error: 'Error deleting blog post' },
            { status: 500 }
        );
    }
}