import GuideShowcase from "@/components/seo/GuideShowcase";
import RelatedLinks from "@/components/seo/RelatedLinks";
import { getBlogPosts } from "@/lib/blog";

// Links to blog articles from a marketing page: the given slugs, or the newest `latest` ones. The titles come from
// the blog itself, so an unpublished article drops out instead of leaving a broken link. The page stays up without
// the block when the blog API cannot be reached.
export default async function RelatedGuides({ slugs, latest, title = "Related guides", dark = false }) {
  const posts = await getBlogPosts().catch(() => []);
  const chosen = slugs ? slugs.map(slug => posts.find(post => post.slug === slug)).filter(Boolean) : posts.filter(post => !post.noindex).slice(0, latest);
  if (chosen.length === 0) return null;
  if (latest && dark) return <GuideShowcase posts={chosen} title={title} />;
  return <RelatedLinks items={chosen.map(post => ({ path: `/blog/${post.slug}`, title: post.title }))} eyebrow="Blog" title={title} dark={dark} />;
}
