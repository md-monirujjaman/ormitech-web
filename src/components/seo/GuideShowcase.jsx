import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PostMeta, { PostImage } from "@/components/blog/postMeta";

// The newest articles on the home page: a cover, the title and two lines of each. Dark, like the sections around it.
export default function GuideShowcase({ posts, title }) {
  return (
    <section aria-labelledby="guides-title" className="bg-[#05060A] py-12 sm:py-16">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.16em] text-brand">Blog</p>
            <h2 id="guides-title" className="mt-2 text-[28px] font-bold leading-tight tracking-[-0.02em] text-white sm:text-[34px]">{title}</h2>
          </div>
          <Link href="/blog" className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-[13px] font-semibold text-white/80 transition-colors hover:border-brand/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50">
            All guides
            <ArrowRight size={14} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {posts.map(post => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[.03] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-brand/60 hover:shadow-[0_24px_48px_-28px_rgba(242,13,69,.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50">
                <div className="relative aspect-[16/9] overflow-hidden">
                  {post.image
                    // A very wide cover (a logo strip) is shown whole on white; cropping it to the frame leaves unreadable letters.
                    ? <PostImage post={post} className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${post.image.width / post.image.height > 3 ? "!bg-[#fff] !object-contain px-6" : "!bg-white/5"}`} />
                    : <div aria-hidden className="h-full w-full bg-[radial-gradient(120%_90%_at_15%_10%,rgba(242,13,69,.55),transparent_60%),linear-gradient(135deg,#1A0A10,#0B0D12)]" />}
                  {post.category && <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[.1em] text-white backdrop-blur">{post.category}</span>}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <PostMeta post={post} light />
                  <h3 className="mt-2 line-clamp-3 text-[15.5px] font-semibold leading-snug text-white">{post.title}</h3>
                  {post.excerpt && <p className="mt-1.5 line-clamp-2 text-[13px] leading-6 text-white/55">{post.excerpt}</p>}
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[13px] font-semibold text-brand">
                    Read guide
                    <ArrowRight size={14} aria-hidden className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
