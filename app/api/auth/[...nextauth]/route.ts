import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials?.password) {
                    return null;
                }

                // Check against DB Admin
                const admin = await prisma.admin.findFirst();

                if (admin) {
                    const isValid = await bcrypt.compare(credentials.password, admin.password);
                    if (isValid) {
                        return { id: admin.id, name: "Admin", email: "admin@example.com" };
                    }
                } else {
                    // Fallback to Env var if no admin in DB (Initial setup)
                    const envHash = process.env.ADMIN_PASSWORD_HASH;
                    if (envHash) {
                        const isValid = await bcrypt.compare(credentials.password, envHash);
                        if (isValid) {
                            // Create the admin in DB for future
                            await prisma.admin.create({
                                data: {
                                    password: envHash // Store the hash directly
                                }
                            });
                            return { id: "init", name: "Admin", email: "admin@example.com" };
                        }
                    }
                }

                return null;
            },
        }),
    ],
    pages: {
        signIn: "/admin/login",
    },
    callbacks: {
        async session({ session, token }) {
            return session;
        },
        async jwt({ token, user }) {
            return token;
        },
    },
    secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
