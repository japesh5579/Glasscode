import { getAllPosts } from "@/lib/blog"
import { ArrowLeft, ArrowRight, Clock } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Blog — GlassCode",
  description: "Real insights on full-stack dev, AI, e-commerce, and digital growth for Indian and global businesses — by GlassCode.",
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="bg-gray-950 min-h-screen text-white">

      {/* Top gradient glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#8B00FF]/20 blur-[120px] pointer-events-none z-0" />

      <main className="relative z-10 max-w-5xl mx-auto px-6 pt-32 pb-24">

        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-gray-500 hover:text-white font-semibold mb-12 transition-colors"
        >
          <ArrowLeft size={14} /> Back to home
        </Link>

        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#8B00FF]/15 border border-[#8B00FF]/30 text-[#BF5AF2] text-[10px] font-bold tracking-[0.18em] uppercase mb-5">
            <span className="w-1 h-1 rounded-full bg-[#BF5AF2] animate-pulse" />
            GlassCode Blog
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight leading-[1.05]">
            Studio Notes &amp;<br />
            <span className="bg-gradient-to-r from-[#BF5AF2] to-[#8B00FF] bg-clip-text text-transparent">
              Real Insights
            </span>
          </h1>
          <p className="text-gray-400 max-w-lg text-sm leading-relaxed">
            No fluff. Just what we actually learned building products for Indian startups, global brands, and everything in between.
          </p>
        </div>

        {/* Featured post */}
        {posts[0] && (
          <Link href={`/blog/${posts[0].slug}`} className="group block mb-8">
            <article className="relative rounded-2xl overflow-hidden border border-white/10 hover:border-[#8B00FF]/40 transition-all duration-300 bg-white/5 backdrop-blur-sm hover:bg-white/8">
              <div className="flex flex-col md:flex-row">
                <div className="relative md:w-2/5 h-56 md:h-auto overflow-hidden bg-gray-900 shrink-0">
                  <img
                    src={posts[0].cover}
                    alt={posts[0].title}
                    className="w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-100 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-gray-950/60 md:block hidden" />
                  <div className="absolute top-4 left-4">
                    <span className="px-2.5 py-1 rounded-full bg-[#8B00FF] text-white text-[9px] font-black tracking-widest uppercase">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="flex-1 p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4 text-[10px] text-gray-500 font-semibold">
                      <span>{new Date(posts[0].date).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}</span>
                      <span>·</span>
                      <Clock size={10} />
                      <span>{posts[0].readTime}</span>
                    </div>
                    <h2 className="text-2xl font-black text-white leading-tight mb-3 group-hover:text-[#BF5AF2] transition-colors duration-200">
                      {posts[0].title}
                    </h2>
                    <p className="text-sm text-gray-400 leading-relaxed mb-5">{posts[0].description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {posts[0].tags.map(t => (
                        <span key={t} className="px-2 py-0.5 text-[9px] rounded-md bg-[#8B00FF]/10 text-[#BF5AF2] border border-[#8B00FF]/20 font-semibold">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#BF5AF2] group-hover:gap-3 transition-all duration-200">
                    Read article <ArrowRight size={12} />
                  </div>
                </div>
              </div>
            </article>
          </Link>
        )}

        {/* Rest of posts */}
        {posts.length > 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {posts.slice(1).map(post => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group block h-full">
                <article className="rounded-2xl overflow-hidden border border-white/10 hover:border-[#8B00FF]/30 transition-all duration-300 bg-white/5 backdrop-blur-sm hover:bg-white/8 h-full flex flex-col">
                  <div className="relative h-48 overflow-hidden bg-gray-900">
                    <img
                      src={post.cover}
                      alt={post.title}
                      className="w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-100 opacity-75 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 to-transparent" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3 text-[10px] text-gray-500 font-semibold">
                      <span>{new Date(post.date).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}</span>
                      <span>·</span>
                      <Clock size={10} />
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="font-black text-white text-[15px] leading-snug mb-2 group-hover:text-[#BF5AF2] transition-colors duration-200 flex-1">
                      {post.title}
                    </h2>
                    <p className="text-[11px] text-gray-500 leading-relaxed mb-4">{post.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 3).map(t => (
                        <span key={t} className="px-2 py-0.5 text-[9px] rounded-md bg-[#8B00FF]/10 text-[#BF5AF2] border border-[#8B00FF]/20 font-semibold">{t}</span>
                      ))}
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}

        {posts.length === 0 && (
          <div className="text-center py-24 text-gray-600">
            <p className="text-sm">No posts yet. Check back soon.</p>
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 rounded-2xl border border-white/10 bg-gradient-to-br from-[#8B00FF]/10 to-transparent p-8 text-center">
          <p className="text-gray-400 text-sm mb-4">Have a project in mind? Let&apos;s build it.</p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#BF5AF2] to-[#8B00FF] text-white text-xs font-black hover:opacity-90 transition-opacity"
          >
            Talk to GlassCode <ArrowRight size={12} />
          </Link>
        </div>

      </main>
    </div>
  )
}