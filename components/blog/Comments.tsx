"use client";

import { useState } from "react";
import { formatDate } from "@/lib/utils";
import toast from "react-hot-toast";

interface Comment {
    id: string;
    author: string;
    content: string;
    createdAt: string;
}

export default function Comments({ postId, comments }: { postId: string; comments: Comment[] }) {
    const [author, setAuthor] = useState("");
    const [email, setEmail] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/comments", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ postId, author, email, content }),
            });

            if (!res.ok) throw new Error("Failed to post comment");

            toast.success("Comment submitted for moderation");
            setAuthor("");
            setEmail("");
            setContent("");
        } catch (error) {
            toast.error("Failed to post comment");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8 mt-12 pt-8 border-t border-gray-700">
            <h3 className="text-2xl font-bold text-[#C778DD]">Comments ({comments.length})</h3>

            <div className="space-y-6">
                {comments.map((comment) => (
                    <div key={comment.id} className="bg-[#21252b] p-4 rounded-lg border border-gray-700">
                        <div className="flex justify-between items-center mb-2">
                            <span className="font-bold text-white">{comment.author}</span>
                            <span className="text-xs text-gray-500">{formatDate(comment.createdAt)}</span>
                        </div>
                        <p className="text-gray-300">{comment.content}</p>
                    </div>
                ))}
                {comments.length === 0 && (
                    <p className="text-gray-500">No comments yet. Be the first to share your thoughts!</p>
                )}
            </div>

            <div className="bg-[#21252b] p-6 rounded-lg border border-gray-700 space-y-4">
                <h4 className="text-lg font-bold text-white">Leave a Comment</h4>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400">Name</label>
                            <input
                                type="text"
                                value={author}
                                onChange={(e) => setAuthor(e.target.value)}
                                className="w-full px-4 py-2 mt-1 bg-[#282c33] border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C778DD] text-white"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2 mt-1 bg-[#282c33] border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C778DD] text-white"
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400">Comment</label>
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            rows={4}
                            className="w-full px-4 py-2 mt-1 bg-[#282c33] border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C778DD] text-white"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-2 font-bold text-white bg-[#C778DD] rounded-md hover:bg-[#a655bd] transition-colors disabled:opacity-50"
                    >
                        {loading ? "Submitting..." : "Submit Comment"}
                    </button>
                </form>
            </div>
        </div>
    );
}
