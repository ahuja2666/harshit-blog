import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

export const dynamic = 'force-dynamic';

async function getPosts() {
  const posts = await prisma.post.findMany({
    where: {
      status: "PUBLISHED",
    },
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

export default async function Home() {
  const posts = await getPosts();
  const featuredPost = posts[0];
  const recentPosts = posts.slice(1);

  return (
    <div className="space-y-12">
      {featuredPost && (
        <section>
          <h2 className="text-2xl font-bold text-[#C778DD] mb-6">Featured Post</h2>
          <div className="bg-[#21252b] rounded-lg border border-gray-700 overflow-hidden hover:border-[#C778DD] transition-colors group">
            <Link href={`/blog/${featuredPost.slug}`} className="block">
              {featuredPost.featuredImage && (
                <div className="h-64 md:h-96 w-full relative overflow-hidden">
                  <img
                    src={featuredPost.featuredImage}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="p-6 md:p-8 space-y-4">
                <div className="flex gap-2 flex-wrap">
                  {featuredPost.categories.map((cat) => (
                    <span key={cat.id} className="text-xs font-bold text-[#61DAFB] uppercase tracking-wider">
                      {cat.name}
                    </span>
                  ))}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white group-hover:text-[#61DAFB] transition-colors">
                  {featuredPost.title}
                </h3>
                <p className="text-gray-400 line-clamp-3 text-lg">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center text-sm text-gray-500 space-x-4">
                  <span>{formatDate(featuredPost.createdAt)}</span>
                  <span>•</span>
                  <span>5 min read</span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section>
        <h2 className="text-2xl font-bold text-[#C778DD] mb-6">Recent Posts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentPosts.map((post) => (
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
        {posts.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No posts found. Check back later!
          </div>
        )}
      </section>
    </div>
  );
}
