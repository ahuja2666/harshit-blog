import PostForm from "@/components/admin/PostForm";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic';

async function getData() {
    const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });
    const tags = await prisma.tag.findMany({ orderBy: { name: "asc" } });
    return { categories, tags };
}

export default async function NewPostPage() {
    const { categories, tags } = await getData();

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-[#C778DD]">Create New Post</h1>
            <PostForm categories={categories} tags={tags} />
        </div>
    );
}
