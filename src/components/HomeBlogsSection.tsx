import { useEffect, useState } from "react";
import { CalendarDays, UserCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { type BlogListItem, getPublishedBlogs } from "../lib/blogs";

export default function HomeBlogsSection() {
  const [posts, setPosts] = useState<BlogListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;

    const load = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const result = await getPublishedBlogs(8);
        if (!alive) return;
        setPosts(result);
      } catch (err) {
        if (!alive) return;
        setError(err instanceof Error ? err.message : "Unable to load blogs.");
      } finally {
        if (alive) setIsLoading(false);
      }
    };

    load();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section id="home-blogs" className="border-t border-white/[0.07] bg-black py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(340px,500px)] lg:items-start">
          <h2 className="font-orbitron text-5xl font-semibold uppercase tracking-tight sm:text-6xl lg:text-7xl">
            Blogs
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-white/68 md:text-base">
            Here you will find practical articles, current trends and tested
            strategies that help you build high-performance digital experiences
            and grow your online presence. Whether you are an entrepreneur,
            specialist or technology enthusiast, you will find valuable
            resources to take your projects to the next level.
          </p>
        </div>

        {isLoading ? (
          <div className="mt-10 rounded-xl border border-white/10 bg-white/[0.02] p-5 text-sm text-white/70">
            Loading latest blogs...
          </div>
        ) : error ? (
          <div className="mt-10 rounded-xl border border-red-400/35 bg-red-500/10 p-5 text-sm text-red-100">
            {error}
          </div>
        ) : posts.length === 0 ? (
          <div className="mt-10 rounded-xl border border-white/10 bg-white/[0.02] p-5 text-sm text-white/70">
            No published blogs found yet.
          </div>
        ) : (
          <>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {posts.map((post) => (
                <Link key={post.id} to={`/blog/${post.slug}`} className="group bm-blog-card">
                  <span className="pointer-events-none bm-blog-card__runner" />

                  <div className="bm-blog-card__shell">
                    <div className="relative h-44 overflow-hidden rounded-t-[15px]">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,26,0)_34%,rgba(7,11,26,0.92)_100%)]" />
                      <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/55 px-3 py-1 text-[11px] font-medium tracking-wide text-white/90 backdrop-blur-sm">
                        {post.category}
                      </span>
                    </div>

                    <div className="space-y-2.5 px-4 pb-4 pt-3.5">
                      <div className="flex items-center justify-between gap-3 text-xs text-white/55">
                        <span className="inline-flex items-center gap-1.5">
                          <UserCircle2 className="h-3.5 w-3.5 text-white/70" />
                          {post.author}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays className="h-3.5 w-3.5 text-white/70" />
                          {post.date}
                        </span>
                      </div>

                      <h3 className="line-clamp-2 text-xl font-semibold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-[#d7dcff]">
                        {post.title}
                      </h3>

                      <p className="line-clamp-2 text-sm leading-relaxed text-white/62">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-white/12 bg-white/[0.03] px-5 py-6 text-center sm:px-8 sm:py-7">
              <p className="text-sm leading-relaxed text-white/72 sm:text-base">
                Explore more practical insights on design, development, and digital growth in our complete blog archive.
              </p>
              <Link
                to="/blog"
                className="mt-5 inline-flex items-center justify-center rounded-full border border-[#6fff00]/70 bg-[#6fff00] px-7 py-2.5 text-sm font-medium text-black transition-all duration-200 hover:shadow-[0_0_20px_rgba(111,255,0,0.35)]"
              >
                View More
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
