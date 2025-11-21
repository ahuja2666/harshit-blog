"use client";

import { useState, useEffect } from "react";
import { FaCheck, FaTimes, FaTrash } from "react-icons/fa";
import toast from "react-hot-toast";
import { formatDate } from "@/lib/utils";

interface Comment {
    id: string;
    author: string;
    email: string;
    content: string;
    approved: boolean;
    createdAt: string;
    post: {
        title: string;
        slug: string;
    };
}

export default function CommentsPage() {
    const [comments, setComments] = useState<Comment[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchComments = async () => {
        try {
            const res = await fetch("/api/comments");
            const data = await res.json();
            setComments(data);
        } catch (error) {
            toast.error("Failed to fetch comments");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchComments();
    }, []);

    const handleApprove = async (id: string, approved: boolean) => {
        try {
            const res = await fetch(`/api/comments/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ approved }),
            });

            if (!res.ok) throw new Error("Failed to update comment");

            toast.success(approved ? "Comment approved" : "Comment unapproved");
            fetchComments();
        } catch (error) {
            toast.error("Action failed");
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this comment?")) return;

        try {
            const res = await fetch(`/api/comments/${id}`, {
                method: "DELETE",
            });

            if (!res.ok) throw new Error("Failed to delete comment");

            toast.success("Comment deleted");
            fetchComments();
        } catch (error) {
            toast.error("Delete failed");
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-[#C778DD]">Comments</h1>

            <div className="bg-[#21252b] rounded-lg border border-gray-700 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-[#282c33] text-gray-400">
                        <tr>
                            <th className="px-6 py-3">Author</th>
                            <th className="px-6 py-3">Comment</th>
                            <th className="px-6 py-3">Post</th>
                            <th className="px-6 py-3">Date</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        {comments.map((comment) => (
                            <tr key={comment.id} className="hover:bg-[#2c313a] transition-colors">
                                <td className="px-6 py-4">
                                    <div className="font-medium text-white">{comment.author}</div>
                                    <div className="text-sm text-gray-500">{comment.email}</div>
                                </td>
                                <td className="px-6 py-4 text-gray-300 max-w-xs truncate" title={comment.content}>
                                    {comment.content}
                                </td>
                                <td className="px-6 py-4 text-gray-400">
                                    {comment.post.title}
                                </td>
                                <td className="px-6 py-4 text-gray-400 whitespace-nowrap">
                                    {formatDate(comment.createdAt)}
                                </td>
                                <td className="px-6 py-4">
                                    <span
                                        className={`px-2 py-1 text-xs font-bold rounded-full ${comment.approved
                                                ? "bg-green-900 text-green-300"
                                                : "bg-yellow-900 text-yellow-300"
                                            }`}
                                    >
                                        {comment.approved ? "Approved" : "Pending"}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right space-x-2 whitespace-nowrap">
                                    {!comment.approved && (
                                        <button
                                            onClick={() => handleApprove(comment.id, true)}
                                            className="text-green-500 hover:text-green-300 transition-colors p-1"
                                            title="Approve"
                                        >
                                            <FaCheck />
                                        </button>
                                    )}
                                    {comment.approved && (
                                        <button
                                            onClick={() => handleApprove(comment.id, false)}
                                            className="text-yellow-500 hover:text-yellow-300 transition-colors p-1"
                                            title="Unapprove"
                                        >
                                            <FaTimes />
                                        </button>
                                    )}
                                    <button
                                        onClick={() => handleDelete(comment.id)}
                                        className="text-red-500 hover:text-red-300 transition-colors p-1"
                                        title="Delete"
                                    >
                                        <FaTrash />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {comments.length === 0 && !loading && (
                            <tr>
                                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                                    No comments found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
