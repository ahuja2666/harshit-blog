"use client";

import { useSession } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect } from "react";
import { FaChartLine, FaFileAlt, FaTags, FaComments, FaCog, FaSignOutAlt } from "react-icons/fa";
import { signOut } from "next-auth/react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { data: session, status } = useSession();
    const router = useRouter();
    const pathname = usePathname();

    // Allow login page to render without authentication
    const isLoginPage = pathname === "/admin/login";

    useEffect(() => {
        if (status === "unauthenticated" && !isLoginPage) {
            router.push("/admin/login");
        }
    }, [status, router, isLoginPage]);

    // For login page, render without layout
    if (isLoginPage) {
        return <>{children}</>;
    }

    if (status === "loading") {
        return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
    }

    if (!session) {
        return null;
    }

    const navItems = [
        { name: "Dashboard", href: "/admin", icon: FaChartLine },
        { name: "Posts", href: "/admin/posts", icon: FaFileAlt },
        { name: "Categories", href: "/admin/categories", icon: FaTags },
        { name: "Tags", href: "/admin/tags", icon: FaTags },
        { name: "Comments", href: "/admin/comments", icon: FaComments },
        { name: "Settings", href: "/admin/settings", icon: FaCog },
    ];

    return (
        <div className="flex min-h-[calc(100vh-80px)]">
            <aside className="w-64 bg-[#21252b] border-r border-gray-700 hidden md:block">
                <nav className="p-4 space-y-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${isActive
                                    ? "bg-[#C778DD] text-white"
                                    : "text-gray-400 hover:bg-[#282c33] hover:text-white"
                                    }`}
                            >
                                <item.icon />
                                <span>{item.name}</span>
                            </Link>
                        );
                    })}
                    <button
                        onClick={() => signOut({ callbackUrl: "/admin/login" })}
                        className="flex items-center space-x-3 px-4 py-3 rounded-md text-gray-400 hover:bg-[#282c33] hover:text-white w-full text-left mt-8"
                    >
                        <FaSignOutAlt />
                        <span>Logout</span>
                    </button>
                </nav>
            </aside>
            <main className="flex-1 p-8 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
