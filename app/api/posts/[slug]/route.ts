import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ slug: string }> }
) {
    const { slug } = await params;
    try {
        const post = await prisma.post.findUnique({
            where: {
                slug,
            },
            include: {
                categories: true,
                tags: true,
                comments: {
                    where: { approved: true },
                    orderBy: { createdAt: 'desc' }
                }
            },
        });

        if (!post) {
            return NextResponse.json({ error: "Post not found" }, { status: 404 });
        }

        return NextResponse.json(post);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch post" }, { status: 500 });
    }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ slug: string }> }
) {
    const session = await getServerSession(authOptions);

    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // In this route, params.slug acts as the ID for PUT requests
    const { slug: id } = await params;

    try {
        const body = await request.json();
        const { title, slug, content, excerpt, featuredImage, status, categories, tags, metaTitle, metaDescription, focusKeyword } = body;

        const post = await prisma.post.update({
            where: { id },
            data: {
                title,
                slug,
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
                    set: [], // Clear existing
                    connect: categories?.map((id: string) => ({ id })),
                },
                tags: {
                    set: [], // Clear existing
                    connect: tags?.map((id: string) => ({ id })),
                },
            },
        });

        return NextResponse.json(post);
    } catch (error) {
        console.error("Error updating post:", error);
        return NextResponse.json({ error: "Failed to update post" }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ slug: string }> }
) {
    const session = await getServerSession(authOptions);

    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // In this route, params.slug acts as the ID for DELETE requests
    const { slug: id } = await params;

    try {
        await prisma.post.delete({
            where: { id },
        });

        return NextResponse.json({ message: "Post deleted successfully" });
    } catch (error) {
        return NextResponse.json({ error: "Failed to delete post" }, { status: 500 });
    }
}
