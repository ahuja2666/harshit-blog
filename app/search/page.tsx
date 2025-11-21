"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { FaSearch } from "react-icons/fa";

interface Post {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    featuredImage: string | null;
    createdAt: string;
    categories: { id: string; name: string }[];
}

function SearchContent() {
    const searchParams = useSearchParams();
    const initialQuery = searchParams.get("q") || "";
    const [query, setQuery] = useState(initialQuery);
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true);
            try {
                const res = await fetch("/api/posts?status=PUBLISHED");
                const data = await res.json();
                setPosts(data);
            } catch (error) {
                console.error("Failed to fetch posts");
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    const filteredPosts = posts.filter((post) => {
        const searchContent = query.toLowerCase();
        return (
            post.title.toLowerCase().includes(searchContent) ||
            post.excerpt?.toLowerCase().includes(searchContent)
        );
    });

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-[#C778DD]">Search</h1>

            <div className="relative">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search posts..."
                    className="w-full px-6 py-4 bg-[#21252b] border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C778DD] text-white text-lg pl-12"
                />
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
            </div>

            <div className="space-y-4">
                <p className="text-gray-400">
                    {loading
                        ? "Loading..."
                        : `Found ${filteredPosts.length} result${filteredPosts.length !== 1 ? "s" : ""}`}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPosts.map((post) => (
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
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="text-center py-12 text-gray-400">Loading...</div>}>
            <SearchContent />
        </Suspense>
    );
}
