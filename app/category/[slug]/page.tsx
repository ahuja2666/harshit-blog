import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { notFound } from "next/navigation";

export const dynamic = 'force-dynamic';

async function getCategory(slug: string) {
    const category = await prisma.category.findUnique({
        where: { slug },
        include: {
            posts: {
                where: { status: "PUBLISHED" },
                include: {
                    categories: true,
                },
                orderBy: { createdAt: "desc" },
            },
        },
    });
    return category;
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const category = await getCategory(slug);

    if (!category) {
        notFound();
    }

    return (
        <div className="space-y-12">
            <header className="text-center space-y-4">
                <h1 className="text-4xl font-bold text-[#C778DD]">Category: {category.name}</h1>
                <p className="text-gray-400">{category.posts.length} posts found</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.posts.map((post) => (
                    <article key={post.id} className="bg-[#21252b] rounded-lg border border-gray-700 overflow-hidden hover:border-[#C778DD] transition-colors group flex flex-col">
                        <Link href={`/blog/${post.slug}`} className="block flex-1">
                            {post.featuredImage && (
                                <div className="h-48 w-full relative overflow-hidden">
                                    <img
                                        src={post.featuredImage}
                                        alt={post.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                            )}
                            <div className="p-6 space-y-3 flex flex-col h-full">
                                <div className="flex gap-2 flex-wrap">
                                    {post.categories.map((cat) => (
                                        <span key={cat.id} className="text-xs font-bold text-[#61DAFB] uppercase tracking-wider">
                                            {cat.name}
                                        </span>
                                    ))}
                                </div>
                                <h3 className="text-xl font-bold text-white group-hover:text-[#61DAFB] transition-colors line-clamp-2">
                                    {post.title}
                                </h3>
                                <p className="text-gray-400 line-clamp-3 text-sm flex-1">
                                    {post.excerpt}
                                </p>
                                <div className="flex items-center text-xs text-gray-500 space-x-2 pt-4 mt-auto">
                                    <span>{formatDate(post.createdAt)}</span>
                                    <span>•</span>
                                    <span>3 min read</span>
                                </div>
                            </div>
                        </Link>
                    </article>
                ))}
            </div>
        </div>
    );
}
