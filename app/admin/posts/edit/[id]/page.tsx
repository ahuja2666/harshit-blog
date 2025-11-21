import PostForm from "@/components/admin/PostForm";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export const dynamic = 'force-dynamic';

async function getData(id: string) {
    const post = await prisma.post.findUnique({
        where: { id },
        include: {
            categories: true,
            tags: true,
        },
    });

    if (!post) return null;

    const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });
    const tags = await prisma.tag.findMany({ orderBy: { name: "asc" } });

    return { post, categories, tags };
}

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const data = await getData(id);

    if (!data) {
        notFound();
    }

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-[#C778DD]">Edit Post</h1>
            <PostForm initialData={data.post} categories={data.categories} tags={data.tags} />
        </div>
    );
}
