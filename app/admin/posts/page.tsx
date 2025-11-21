import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";

export const dynamic = 'force-dynamic';

async function getPosts() {
    const posts = await prisma.post.findMany({
        include: {
            categories: true,
            tags: true,
        },
        orderBy: {
            createdAt: "desc",
        },
    });
    return posts;
}

export default async function PostsPage() {
    const posts = await getPosts();

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-[#C778DD]">Posts</h1>
                <Link
                    href="/admin/posts/new"
                    className="flex items-center px-4 py-2 bg-[#61DAFB] text-[#282c33] font-bold rounded-md hover:bg-[#4fa8c7] transition-colors"
                >
                    <FaPlus className="mr-2" />
                    New Post
                </Link>
            </div>

            <div className="bg-[#21252b] rounded-lg border border-gray-700 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-[#282c33] text-gray-400">
                        <tr>
                            <th className="px-6 py-3">Title</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Categories</th>
                            <th className="px-6 py-3">Date</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        {posts.map((post) => (
                            <tr key={post.id} className="hover:bg-[#2c313a] transition-colors">
                                <td className="px-6 py-4 font-medium text-white">{post.title}</td>
                                <td className="px-6 py-4">
                                    <span
                                        className={`px-2 py-1 text-xs font-bold rounded-full ${post.status === "PUBLISHED"
                                            ? "bg-green-900 text-green-300"
                                            : "bg-yellow-900 text-yellow-300"
                                            }`}
                                    >
                                        {post.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-400">
                                    {post.categories.map((c) => c.name).join(", ")}
                                </td>
                                <td className="px-6 py-4 text-gray-400">
                                    {formatDate(post.createdAt)}
                                </td>
                                <td className="px-6 py-4 text-right space-x-3">
                                    <Link
                                        href={`/admin/posts/edit/${post.id}`}
                                        className="text-[#61DAFB] hover:text-white transition-colors"
                                    >
                                        <FaEdit className="inline" />
                                    </Link>
                                    {/* Delete functionality would typically be a client component or form action */}
                                    <button className="text-red-500 hover:text-red-300 transition-colors">
                                        <FaTrash className="inline" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {posts.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                                    No posts found. Create one to get started.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
