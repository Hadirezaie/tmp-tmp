import { NextRequest, NextResponse } from 'next/server';
import { updateBlogPostStatus, getBlogPostById } from '@/lib/api/blog';

interface Context {
    params: {
        id: string;
    };
}

export async function PATCH(request: NextRequest, context: Context) {
    try {
        const { id } = context.params;
        const body = await request.json();
        const { published } = body;

        if (typeof published !== 'boolean') {
            return NextResponse.json(
                { error: 'Published field is required and must be a boolean' },
                { status: 400 }
            );
        }

        const existingPost = await getBlogPostById(id);
        if (!existingPost) {
            return NextResponse.json(
                { error: 'Blog post not found' },
                { status: 404 }
            );
        }

        const updatedPost = await updateBlogPostStatus(id, published);
        return NextResponse.json(updatedPost);
    } catch (error) {
        console.error('Error updating blog post status:', error);
        return NextResponse.json(
            { error: 'Error updating blog post status' },
            { status: 500 }
        );
    }
}