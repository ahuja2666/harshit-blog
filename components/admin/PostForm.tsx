"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Tiptap from "./Tiptap";
import toast from "react-hot-toast";
import { slugify } from "@/lib/utils";

interface Category {
    id: string;
    name: string;
}

interface Tag {
    id: string;
    name: string;
}

interface PostFormProps {
    initialData?: any;
    categories: Category[];
    tags: Tag[];
}

export default function PostForm({ initialData, categories, tags }: PostFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        slug: "",
        content: "",
        excerpt: "",
        featuredImage: "",
        status: "DRAFT",
        categories: [] as string[],
        tags: [] as string[],
        metaTitle: "",
        metaDescription: "",
        focusKeyword: "",
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title || "",
                slug: initialData.slug || "",
                content: initialData.content || "",
                excerpt: initialData.excerpt || "",
                featuredImage: initialData.featuredImage || "",
                status: initialData.status || "DRAFT",
                categories: initialData.categories?.map((c: any) => c.id) || [],
                tags: initialData.tags?.map((t: any) => t.id) || [],
                metaTitle: initialData.metaTitle || "",
                metaDescription: initialData.metaDescription || "",
                focusKeyword: initialData.focusKeyword || "",
            });
        }
    }, [initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => {
            const newData = { ...prev, [name]: value };
            if (name === "title" && !initialData) {
                newData.slug = slugify(value);
            }
            return newData;
        });
    };

    const handleContentChange = (content: string) => {
        setFormData((prev) => ({ ...prev, content }));
    };

    const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedOptions = Array.from(e.target.selectedOptions, (option) => option.value);
        setFormData((prev) => ({ ...prev, categories: selectedOptions }));
    };

    const handleTagChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedOptions = Array.from(e.target.selectedOptions, (option) => option.value);
        setFormData((prev) => ({ ...prev, tags: selectedOptions }));
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        const uploadToast = toast.loading("Uploading image...");

        try {
            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });

            if (!res.ok) throw new Error("Upload failed");

            const data = await res.json();
            setFormData((prev) => ({ ...prev, featuredImage: data.secure_url }));
            toast.success("Image uploaded", { id: uploadToast });
        } catch (error) {
            toast.error("Upload failed", { id: uploadToast });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const url = initialData ? `/api/posts/${initialData.id}` : "/api/posts";
            const method = initialData ? "PUT" : "POST";

            const res = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error("Failed to save post");

            toast.success(initialData ? "Post updated" : "Post created");
            router.push("/admin/posts");
            router.refresh();
        } catch (error) {
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full px-4 py-2 bg-[#282c33] border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C778DD] text-white"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Content</label>
                        <Tiptap content={formData.content} onChange={handleContentChange} />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Excerpt</label>
                        <textarea
                            name="excerpt"
                            value={formData.excerpt}
                            onChange={handleChange}
                            rows={3}
                            className="w-full px-4 py-2 bg-[#282c33] border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C778DD] text-white"
                        />
                    </div>

                    <div className="space-y-4 border-t border-gray-700 pt-6">
                        <h3 className="text-lg font-bold text-[#C778DD]">SEO Settings</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-gray-400">Meta Title</label>
                                <input
                                    type="text"
                                    name="metaTitle"
                                    value={formData.metaTitle}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 bg-[#282c33] border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C778DD] text-white"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-gray-400">Focus Keyword</label>
                                <input
                                    type="text"
                                    name="focusKeyword"
                                    value={formData.focusKeyword}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 bg-[#282c33] border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C778DD] text-white"
                                />
                            </div>
                            <div className="col-span-full space-y-2">
                                <label className="block text-sm font-medium text-gray-400">Meta Description</label>
                                <textarea
                                    name="metaDescription"
                                    value={formData.metaDescription}
                                    onChange={handleChange}
                                    rows={2}
                                    className="w-full px-4 py-2 bg-[#282c33] border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C778DD] text-white"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-[#21252b] p-6 rounded-lg border border-gray-700 space-y-4">
                        <h3 className="text-lg font-bold text-[#C778DD]">Publish</h3>
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-400">Status</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full px-4 py-2 bg-[#282c33] border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C778DD] text-white"
                            >
                                <option value="DRAFT">Draft</option>
                                <option value="PUBLISHED">Published</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-400">Slug</label>
                            <input
                                type="text"
                                name="slug"
                                value={formData.slug}
                                onChange={handleChange}
                                className="w-full px-4 py-2 bg-[#282c33] border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C778DD] text-white"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full px-4 py-2 font-bold text-white bg-[#C778DD] rounded-md hover:bg-[#a655bd] transition-colors disabled:opacity-50"
                        >
                            {loading ? "Saving..." : "Save Post"}
                        </button>
                    </div>

                    <div className="bg-[#21252b] p-6 rounded-lg border border-gray-700 space-y-4">
                        <h3 className="text-lg font-bold text-[#C778DD]">Featured Image</h3>
                        {formData.featuredImage && (
                            <img src={formData.featuredImage} alt="Featured" className="w-full h-40 object-cover rounded-md mb-2" />
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#282c33] file:text-[#C778DD] hover:file:bg-[#333842]"
                        />
                    </div>

                    <div className="bg-[#21252b] p-6 rounded-lg border border-gray-700 space-y-4">
                        <h3 className="text-lg font-bold text-[#C778DD]">Categories</h3>
                        <select
                            multiple
                            name="categories"
                            value={formData.categories}
                            onChange={handleCategoryChange}
                            className="w-full px-4 py-2 bg-[#282c33] border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C778DD] text-white h-32"
                        >
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                        <p className="text-xs text-gray-500">Hold Ctrl/Cmd to select multiple</p>
                    </div>

                    <div className="bg-[#21252b] p-6 rounded-lg border border-gray-700 space-y-4">
                        <h3 className="text-lg font-bold text-[#C778DD]">Tags</h3>
                        <select
                            multiple
                            name="tags"
                            value={formData.tags}
                            onChange={handleTagChange}
                            className="w-full px-4 py-2 bg-[#282c33] border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C778DD] text-white h-32"
                        >
                            {tags.map((tag) => (
                                <option key={tag.id} value={tag.id}>
                                    {tag.name}
                                </option>
                            ))}
                        </select>
                        <p className="text-xs text-gray-500">Hold Ctrl/Cmd to select multiple</p>
                    </div>
                </div>
            </div>
        </form>
    );
}
