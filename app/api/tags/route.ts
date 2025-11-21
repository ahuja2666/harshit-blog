import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { slugify } from "@/lib/utils";

export async function GET() {
    try {
        const tags = await prisma.tag.findMany({
            include: {
                _count: {
                    select: { posts: true },
                },
            },
            orderBy: {
                name: "asc",
            },
        });

        return NextResponse.json(tags);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch tags" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const session = await getServerSession(authOptions);

    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await request.json();
        const { name } = body;

        if (!name) {
            return NextResponse.json({ error: "Name is required" }, { status: 400 });
        }

        const slug = slugify(name);

        const tag = await prisma.tag.create({
            data: {
                name,
                slug,
            },
        });

        return NextResponse.json(tag);
    } catch (error) {
        return NextResponse.json({ error: "Failed to create tag" }, { status: 500 });
    }
}
