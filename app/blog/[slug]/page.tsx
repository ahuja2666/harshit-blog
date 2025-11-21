import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/utils";
import Comments from "@/components/blog/Comments";
import Link from "next/link";
import { Metadata } from "next";

export const dynamic = 'force-dynamic';

async function getPost(slug: string) {
    const post = await prisma.post.findUnique({
        where: { slug, status: "PUBLISHED" },
        include: {
            categories: true,
            tags: true,
            comments: {
                where: { approved: true },
                orderBy: { createdAt: "desc" },
            },
        },
    });
    return post;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPost(slug);
    if (!post) return {};

    return {
        title: post.metaTitle || post.title,
        description: post.metaDescription || post.excerpt,
        openGraph: {
            title: post.metaTitle || post.title,
            description: post.metaDescription || post.excerpt || undefined,
            images: post.featuredImage ? [post.featuredImage] : [],
        },
    };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = await getPost(slug);

    if (!post) {
        notFound();
    }

    return (
        <article className="max-w-4xl mx-auto space-y-8">
            <header className="space-y-6 text-center">
                <div className="flex justify-center gap-2 flex-wrap">
                    {post.categories.map((cat) => (
                        <Link
                            key={cat.id}
                            href={`/category/${cat.slug}`}
                            className="text-sm font-bold text-[#61DAFB] uppercase tracking-wider hover:underline"
                        >
                            {cat.name}
                        </Link>
                    ))}
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                    {post.title}
                </h1>
                <div className="flex items-center justify-center text-gray-400 space-x-4">
                    <span>{formatDate(post.createdAt)}</span>
                    <span>•</span>
                    <div className="flex gap-2">
                        {post.tags.map((tag) => (
                            <Link
                                key={tag.id}
                                href={`/tag/${tag.slug}`}
                                className="hover:text-[#C778DD] transition-colors"
                            >
                                #{tag.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </header>

            {post.featuredImage && (
                <div className="w-full h-64 md:h-96 relative overflow-hidden rounded-lg">
                    <img
                        src={post.featuredImage}
                        alt={post.title}
                        className="w-full h-full object-cover"
                    />
                </div>
            )}

            <div
                className="prose prose-invert prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <Comments postId={post.id} comments={post.comments as any} />
        </article>
    );
}
