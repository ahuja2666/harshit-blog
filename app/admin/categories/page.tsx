"use client";

import { useState, useEffect } from "react";
import { FaTrash, FaPlus } from "react-icons/fa";
import toast from "react-hot-toast";

interface Category {
    id: string;
    name: string;
    slug: string;
    _count: {
        posts: number;
    };
}

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [newCategory, setNewCategory] = useState("");
    const [loading, setLoading] = useState(false);

    const fetchCategories = async () => {
        const res = await fetch("/api/categories");
        const data = await res.json();
        setCategories(data);
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newCategory.trim()) return;

        setLoading(true);
        try {
            const res = await fetch("/api/categories", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: newCategory }),
            });

            if (!res.ok) throw new Error("Failed to create category");

            toast.success("Category created");
            setNewCategory("");
            fetchCategories();
        } catch (error) {
            toast.error("Failed to create category");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-[#C778DD]">Categories</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                    <div className="bg-[#21252b] p-6 rounded-lg border border-gray-700 space-y-4">
                        <h3 className="text-lg font-bold text-white">Add New Category</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400">Name</label>
                                <input
                                    type="text"
                                    value={newCategory}
                                    onChange={(e) => setNewCategory(e.target.value)}
                                    className="w-full px-4 py-2 mt-1 bg-[#282c33] border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C778DD] text-white"
                                    placeholder="e.g. React"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full px-4 py-2 font-bold text-white bg-[#C778DD] rounded-md hover:bg-[#a655bd] transition-colors disabled:opacity-50"
                            >
                                {loading ? "Adding..." : "Add Category"}
                            </button>
                        </form>
                    </div>
                </div>

                <div className="md:col-span-2">
                    <div className="bg-[#21252b] rounded-lg border border-gray-700 overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-[#282c33] text-gray-400">
                                <tr>
                                    <th className="px-6 py-3">Name</th>
                                    <th className="px-6 py-3">Slug</th>
                                    <th className="px-6 py-3">Posts</th>
                                    {/* <th className="px-6 py-3 text-right">Actions</th> */}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700">
                                {categories.map((category) => (
                                    <tr key={category.id} className="hover:bg-[#2c313a] transition-colors">
                                        <td className="px-6 py-4 font-medium text-white">{category.name}</td>
                                        <td className="px-6 py-4 text-gray-400">{category.slug}</td>
                                        <td className="px-6 py-4 text-gray-400">{category._count.posts}</td>
                                        {/* <td className="px-6 py-4 text-right">
                      <button className="text-red-500 hover:text-red-300 transition-colors">
                        <FaTrash />
                      </button>
                    </td> */}
                                    </tr>
                                ))}
                                {categories.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                                            No categories found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
