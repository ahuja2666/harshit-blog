"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function LoginPage() {
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const result = await signIn("credentials", {
                password,
                redirect: false,
            });

            if (result?.error) {
                toast.error("Invalid password");
            } else {
                toast.success("Logged in successfully");
                router.push("/admin");
                router.refresh();
            }
        } catch (error) {
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="w-full max-w-md p-8 space-y-6 bg-[#21252b] rounded-lg shadow-lg border border-gray-700">
                <h1 className="text-2xl font-bold text-center text-[#C778DD]">Admin Login</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-400">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 mt-1 bg-[#282c33] border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C778DD] text-white"
                            placeholder="Enter admin password"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full px-4 py-2 font-bold text-white bg-[#C778DD] rounded-md hover:bg-[#a655bd] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#C778DD] disabled:opacity-50 transition-colors"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>
            </div>
        </div>
    );
}
