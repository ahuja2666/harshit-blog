import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { slugify } from "@/lib/utils";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const category = searchParams.get("category");
    const tag = searchParams.get("tag");

    try {
        const where: any = {};

        if (status) {
            where.status = status.toUpperCase();
        }

        if (category) {
            where.categories = {
                some: {
                    slug: category
                }
            };
        }

        if (tag) {
            where.tags = {
                some: {
                    slug: tag
                }
            };
        }

        const posts = await prisma.post.findMany({
            where,
            include: {
                categories: true,
                tags: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        return NextResponse.json(posts);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const session = await getServerSession(authOptions);

    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await request.json();
        const { title, content, excerpt, featuredImage, status, categories, tags, metaTitle, metaDescription, focusKeyword } = body;

        let slug = body.slug;
        if (!slug) {
            slug = title.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "");
        }

        // Ensure unique slug
        let uniqueSlug = slug;
        let count = 1;
        while (await prisma.post.findUnique({ where: { slug: uniqueSlug } })) {
            uniqueSlug = `${slug}-${count}`;
            count++;
        }

        const post = await prisma.post.create({
            data: {
                title,
                slug: uniqueSlug,
                content,
                excerpt,
                featuredImage,
                status,
                published: status === "PUBLISHED",
                publishedAt: status === "PUBLISHED" ? new Date() : null,
                metaTitle,
                metaDescription,
                focusKeyword,
                categories: {
                    connect: categories?.map((id: string) => ({ id })),
                },
                tags: {
                    connect: tags?.map((id: string) => ({ id })),
                },
            },
        });

        return NextResponse.json(post);
    } catch (error) {
        console.error("Error creating post:", error);
        return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
    }
}
