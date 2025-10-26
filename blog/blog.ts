import { BlogPost, Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';



export type BlogPostType = BlogPost;


export interface CreateBlogData {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    image: string;
    author: string;
    category: string;
    tags: string[];
    published?: boolean;
}

export interface UpdateBlogData extends Partial<CreateBlogData> { }

export interface BlogFilters {
    page?: number;
    limit?: number;
    category?: string;
    tag?: string;
    published?: boolean;
    search?: string;
}

export async function getBlogPosts(filters: BlogFilters = {}) {
    const {
        page = 1,
        limit = 10,
        category,
        tag,
        published,
        search
    } = filters;

    const skip = (page - 1) * limit;

    const where: Prisma.BlogPostWhereInput = {};

    if (category) {
        where.category = category;
    }

    if (tag) {
        where.tags = {
            has: tag
        };
    }

    if (published !== undefined) {
        where.published = published;
    }

    if (search) {
        where.OR = [
            { title: { contains: search, mode: 'insensitive' } },
            { excerpt: { contains: search, mode: 'insensitive' } },
            { content: { contains: search, mode: 'insensitive' } },
            { author: { contains: search, mode: 'insensitive' } }
        ];
    }

    const [posts, total] = await Promise.all([
        prisma.blogPost.findMany({
            where,
            skip,
            take: limit,
            orderBy: { createdAt: 'desc' },
        }),
        prisma.blogPost.count({ where })
    ]);

    return {
        posts,
        pagination: {
            page,
            limit,
            total,
            pages: Math.ceil(total / limit)
        }
    };
}

export async function getBlogPostBySlug(slug: string) {
    return prisma.blogPost.findUnique({
        where: { slug }
    });
}

export async function getBlogPostById(id: string) {
    return prisma.blogPost.findUnique({
        where: { id }
    });
}

export async function createBlogPost(data: CreateBlogData) {
    // Generate slug if not provided
    let slug = data.slug;
    if (!slug) {
        slug = data.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)+/g, '');
    }

    // Ensure slug is unique
    let uniqueSlug = slug;
    let counter = 1;
    while (await prisma.blogPost.findUnique({ where: { slug: uniqueSlug } })) {
        uniqueSlug = `${slug}-${counter}`;
        counter++;
    }

    return prisma.blogPost.create({
        data: {
            ...data,
            slug: uniqueSlug
        }
    });
}

export async function updateBlogPost(id: string, data: UpdateBlogData) {
    return prisma.blogPost.update({
        where: { id },
        data
    });
}

export async function deleteBlogPost(id: string) {
    return prisma.blogPost.delete({
        where: { id }
    });
}

export async function updateBlogPostStatus(id: string, published: boolean) {
    return prisma.blogPost.update({
        where: { id },
        data: { published }
    });
}

export async function incrementBlogViews(id: string) {
    return prisma.blogPost.update({
        where: { id },
        data: {
            views: {
                increment: 1
            }
        }
    });
}

export async function getBlogCategories() {
    const categories = await prisma.blogPost.findMany({
        where: { published: true },
        select: { category: true },
        distinct: ['category']
    });

    return categories.map(c => c.category);
}

export async function getBlogTags() {
    const posts = await prisma.blogPost.findMany({
        where: { published: true },
        select: { tags: true }
    });

    const allTags = posts.flatMap(post => post.tags);
    return [...new Set(allTags)];
}

