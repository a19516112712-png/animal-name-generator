import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllBlogPosts,
  getAnimalBySlug,
  getBlogPostBySlug,
  getGuideBySlug,
} from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllBlogPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Not Found", robots: { index: false, follow: true } };

  return {
    title: `${post.title} | BestAnimalNames`,
    description: post.description,
    openGraph: { title: post.title, description: post.description, type: "article" },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
    alternates: { canonical: `https://bestanimalnames.com/blog/${slug}/` },
    keywords: post.tags.join(", "),
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedAnimals = post.relatedAnimals
    .map((s) => getAnimalBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const relatedGuide = getGuideBySlug(post.relatedGuideSlug);
  const morePosts = getAllBlogPosts().filter((p) => p.slug !== slug).slice(0, 4);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: "BestAnimalNames Editorial Team" },
    publisher: { "@type": "Organization", name: "BestAnimalNames", url: "https://bestanimalnames.com" },
    mainEntityOfPage: `https://bestanimalnames.com/blog/${slug}/`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bestanimalnames.com/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://bestanimalnames.com/blog/" },
      { "@type": "ListItem", position: 3, name: post.title, item: `https://bestanimalnames.com/blog/${slug}/` },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <nav className="max-w-7xl mx-auto px-4 py-3 text-sm text-gray-500 flex gap-1 flex-wrap" aria-label="Breadcrumb">
        <Link href="/" prefetch={false} className="hover:text-primary">Home</Link>
        <span>/</span>
        <Link href="/blog/" prefetch={false} className="hover:text-primary">Blog</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium line-clamp-1">{post.title}</span>
      </nav>

      <section className="bg-gradient-to-br from-primary to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 py-12 md:py-16 text-center">
          <div className="flex items-center justify-center gap-3 text-xs font-semibold text-indigo-200 mb-3 flex-wrap">
            <span className="bg-white/15 px-3 py-1 rounded-full">{post.category}</span>
            <span>{post.date}</span>
            <span>{post.readingTime}</span>
            <span>By BestAnimalNames Editorial Team</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
            {post.icon} {post.title}
          </h1>
          <p className="text-indigo-100 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {post.description}
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 py-10 space-y-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-xs">
          <p className="text-gray-700 text-lg leading-relaxed">{post.intro}</p>
        </div>

        {post.sections.map((section) => (
          <section key={section.heading} className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-xs space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">{section.heading}</h2>
            {section.paragraphs.map((p, i) => (
              <p key={i} className="text-gray-700 leading-relaxed">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="space-y-2.5 pt-1">
                {section.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2.5 text-gray-700 text-sm sm:text-base leading-relaxed">
                    <span className="text-primary font-bold mt-0.5">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {post.featuredNames && post.featuredNames.length > 0 && (
          <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-xs">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">✨ Standout Name Highlights</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {post.featuredNames.map((fn) => (
                <div key={fn.name} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <div className="font-bold text-gray-900 mb-1">{fn.name}</div>
                  <p className="text-sm text-gray-600 leading-relaxed">{fn.note}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {relatedGuide && (
          <div className="bg-indigo-50/70 rounded-2xl p-6 border border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-primary mb-1">
                Related Naming Handbook
              </div>
              <div className="font-bold text-gray-900">
                {relatedGuide.icon} {relatedGuide.title}
              </div>
            </div>
            <Link
              href={`/guide/${relatedGuide.slug}/`}
              prefetch={false}
              className="bg-primary text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-primary-dark transition-colors shrink-0 text-center"
            >
              Read Guide →
            </Link>
          </div>
        )}

        {relatedAnimals.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">🐾 Explore Related Species Collections</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {relatedAnimals.map((a) => (
                <Link
                  key={a.slug}
                  href={`/animal/${a.slug}/`}
                  prefetch={false}
                  className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-2xs hover:shadow-md hover:border-primary/30 transition-all group"
                >
                  <div className="text-3xl mb-1">{a.icon}</div>
                  <div className="text-sm font-bold text-gray-800 group-hover:text-primary">{a.displayName} Names</div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {post.faq.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">❓ Quick Questions</h2>
            <div className="space-y-3">
              {post.faq.map((item, idx) => (
                <details key={idx} className="bg-white rounded-xl p-5 border border-gray-100 shadow-2xs group" open={idx === 0}>
                  <summary className="font-semibold text-gray-900 cursor-pointer group-open:text-primary">
                    {item.q}
                  </summary>
                  <p className="mt-3 text-gray-600 leading-relaxed text-sm">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        <section className="pt-4">
          <h2 className="text-xl font-bold text-gray-900 mb-4">More From Our Blog</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {morePosts.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}/`}
                prefetch={false}
                className="bg-white rounded-xl p-4 border border-gray-100 hover:border-primary/30 hover:shadow-xs transition-all"
              >
                <div className="text-xs text-gray-400 mb-1">
                  {p.category} · {p.readingTime}
                </div>
                <div className="font-bold text-gray-800 text-sm line-clamp-2">
                  {p.icon} {p.title}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
