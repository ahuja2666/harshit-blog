import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const postId = searchParams.get("postId");
    const status = searchParams.get("status"); // approved, pending, spam (though schema only has approved boolean)

    // Schema has `approved` boolean. So status=pending means approved=false.

    try {
        const where: any = {};

        if (postId) {
            where.postId = postId;
        }

        if (status === "approved") {
            where.approved = true;
        } else if (status === "pending") {
            where.approved = false;
        }

        const comments = await prisma.comment.findMany({
            where,
            include: {
                post: {
                    select: {
                        title: true,
                        slug: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        return NextResponse.json(comments);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch comments" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { postId, author, email, content } = body;

        if (!postId || !author || !email || !content) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const comment = await prisma.comment.create({
            data: {
                postId,
                author,
                email,
                content,
                approved: false, // Default to pending
            },
        });

        return NextResponse.json(comment);
    } catch (error) {
        return NextResponse.json({ error: "Failed to create comment" }, { status: 500 });
    }
}
