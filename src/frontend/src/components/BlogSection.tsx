import { Clock, Tag } from "lucide-react";
import type { BlogPost } from "../backend.d";
import { useGetBlogPosts } from "../hooks/useQueries";
import { useScrollReveal } from "../hooks/useScrollReveal";

const FALLBACK_POSTS: BlogPost[] = [
  {
    title: "Building Scalable MERN Stack Apps: Architecture Patterns for 2024",
    slug: "mern-architecture-2024",
    excerpt:
      "Learn the architectural patterns that make MERN applications scale to millions of users, including microservices, caching strategies, and database sharding.",
    category: "Architecture",
    date: "2024-01-15",
    readingTime: BigInt(8),
  },
  {
    title: "Optimizing React Performance: From 3s to 300ms Load Time",
    slug: "react-performance-optimization",
    excerpt:
      "A deep-dive into the techniques I used to reduce a client's React app load time by 90% — code splitting, lazy loading, memoization, and bundle analysis.",
    category: "Performance",
    date: "2024-02-03",
    readingTime: BigInt(12),
  },
  {
    title: "Node.js Security Best Practices Every Developer Must Know",
    slug: "nodejs-security-best-practices",
    excerpt:
      "Comprehensive guide to securing your Node.js APIs against SQL injection, XSS, CSRF, rate limiting, and the most common vulnerabilities in production apps.",
    category: "Security",
    date: "2024-02-28",
    readingTime: BigInt(10),
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  Architecture: "var(--palette-primary)",
  Performance: "#f59e0b",
  Security: "#ef4444",
  Tutorial: "#8b5cf6",
  DevOps: "#06b6d4",
  "Best Practices": "#10b981",
};

function BlogCard({ post, delay }: { post: BlogPost; delay: number }) {
  const ref = useScrollReveal(0.1);
  const categoryColor =
    CATEGORY_COLORS[post.category] || "var(--palette-primary)";

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="reveal h-full"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <article className="glass-card h-full flex flex-col group cursor-pointer hover:-translate-y-2 hover:shadow-glow transition-all duration-300">
        {/* Category top accent */}
        <div
          className="h-1 rounded-full -mx-6 -mt-6 rounded-t-2xl mb-4"
          style={{
            background: `linear-gradient(90deg, ${categoryColor}, transparent)`,
          }}
        />

        {/* Category badge */}
        <div className="flex items-center gap-2 mb-3">
          <span
            className="flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-1 rounded-full"
            style={{
              background: `${categoryColor}18`,
              color: categoryColor,
              border: `1px solid ${categoryColor}30`,
            }}
          >
            <Tag size={9} />
            {post.category}
          </span>
        </div>

        <h3 className="font-display font-bold text-base text-foreground leading-snug mb-3 group-hover:gradient-text transition-all duration-300 line-clamp-2">
          {post.title}
        </h3>

        <p className="text-foreground/60 font-body text-sm leading-relaxed mb-5 flex-1 line-clamp-3">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between pt-3 border-t border-white/8 mt-auto">
          <span className="text-xs font-body text-foreground/40">
            {formattedDate}
          </span>
          <span className="flex items-center gap-1 text-xs font-body text-foreground/40">
            <Clock size={10} />
            {Number(post.readingTime)} min read
          </span>
        </div>

        {/* Hover arrow */}
        <div className="mt-3 flex items-center gap-1 text-xs gradient-text font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Read Article →
        </div>
      </article>
    </div>
  );
}

export default function BlogSection() {
  const { data: posts } = useGetBlogPosts();
  const sectionRef = useScrollReveal(0.1);

  const displayPosts =
    posts && posts.length > 0 ? posts.slice(0, 3) : FALLBACK_POSTS;

  return (
    <section id="blog" className="py-24 sm:py-32 relative overflow-hidden">
      {/* BG glow */}
      <div
        className="absolute top-1/2 right-0 w-96 h-96 rounded-full pointer-events-none opacity-10"
        style={{
          background:
            "radial-gradient(circle, var(--palette-accent) 0%, transparent 70%)",
          filter: "blur(80px)",
          transform: "translateY(-50%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div
          ref={sectionRef as React.RefObject<HTMLDivElement>}
          className="reveal mb-12 flex items-end justify-between flex-wrap gap-4"
        >
          <div>
            <p className="text-sm font-mono uppercase tracking-widest gradient-text mb-2">
              Insights
            </p>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-foreground">
              <span className="section-heading">Latest Articles</span>
            </h2>
          </div>
          <button
            type="button"
            className="btn-glass-outline px-5 py-2 rounded-full text-sm font-body font-semibold flex-shrink-0"
          >
            View All Posts →
          </button>
        </div>

        {/* Blog grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayPosts.map((post, i) => (
            <BlogCard key={post.slug} post={post} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
