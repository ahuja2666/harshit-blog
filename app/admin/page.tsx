import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { FaFileAlt, FaComments, FaCheckCircle, FaHourglassHalf } from "react-icons/fa";

export const dynamic = 'force-dynamic';

async function getStats() {
    const totalPosts = await prisma.post.count();
    const publishedPosts = await prisma.post.count({ where: { status: "PUBLISHED" } });
    const draftPosts = await prisma.post.count({ where: { status: "DRAFT" } });
    const totalComments = await prisma.comment.count();
    const pendingComments = await prisma.comment.count({ where: { approved: false } });

    return {
        totalPosts,
        publishedPosts,
        draftPosts,
        totalComments,
        pendingComments,
    };
}

export default async function AdminDashboard() {
    const stats = await getStats();

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-[#C778DD]">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-[#21252b] p-6 rounded-lg border border-gray-700">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-sm">Total Posts</p>
                            <p className="text-2xl font-bold text-white">{stats.totalPosts}</p>
                        </div>
                        <FaFileAlt className="text-[#61DAFB] text-3xl" />
                    </div>
                </div>

                <div className="bg-[#21252b] p-6 rounded-lg border border-gray-700">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-sm">Published</p>
                            <p className="text-2xl font-bold text-white">{stats.publishedPosts}</p>
                        </div>
                        <FaCheckCircle className="text-green-500 text-3xl" />
                    </div>
                </div>

                <div className="bg-[#21252b] p-6 rounded-lg border border-gray-700">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-sm">Drafts</p>
                            <p className="text-2xl font-bold text-white">{stats.draftPosts}</p>
                        </div>
                        <FaFileAlt className="text-yellow-500 text-3xl" />
                    </div>
                </div>

                <div className="bg-[#21252b] p-6 rounded-lg border border-gray-700">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-sm">Pending Comments</p>
                            <p className="text-2xl font-bold text-white">{stats.pendingComments}</p>
                        </div>
                        <FaComments className="text-red-500 text-3xl" />
                    </div>
                </div>
            </div>

            <div className="flex space-x-4">
                <Link href="/admin/posts/new" className="px-6 py-3 bg-[#C778DD] text-white rounded-md hover:bg-[#a655bd] transition-colors">
                    Create New Post
                </Link>
                <Link href="/admin/comments" className="px-6 py-3 bg-[#21252b] border border-gray-600 text-white rounded-md hover:bg-[#282c33] transition-colors">
                    Manage Comments
                </Link>
            </div>
        </div>
    );
}
