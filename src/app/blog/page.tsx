import type { Metadata } from "next";
import Link from "next/link";
import { getAllBlogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "BestAnimalNames Blog — Pet Naming Tips, Themes & Training Guides",
  description:
    "Read our curated pet naming articles covering dog & cat personality naming, 7-day name training, nature & food themes, Norse & literary inspiration, and adoption advice.",
  openGraph: {
    title: "BestAnimalNames Blog",
    description: "Practical pet naming tips, curated themes, and training guides.",
    type: "website",
  },
  alternates: { canonical: "https://bestanimalnames.com/blog/" },
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "BestAnimalNames Blog",
    description: "Curated pet naming tips, behavioral advice, and creative name themes.",
    url: "https://bestanimalnames.com/blog/",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />

      <nav className="max-w-7xl mx-auto px-4 py-3 text-sm text-gray-500 flex gap-1 flex-wrap" aria-label="Breadcrumb">
        <Link href="/" prefetch={false} className="hover:text-primary">Home</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">Blog</span>
      </nav>

      <section className="bg-gradient-to-br from-primary to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-14 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">📝 Pet Naming Blog</h1>
          <p className="text-indigo-100 text-lg max-w-2xl mx-auto">
            {posts.length} original editorial articles on pet naming psychology, recall training, coat-color ideas, and timeless cultural themes.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-2xl p-6 shadow-xs border border-gray-100 hover:shadow-md hover:border-primary/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                  <span className="bg-primary/10 text-primary font-semibold px-2.5 py-0.5 rounded-full">
                    {post.category}
                  </span>
                  <span>
                    {post.date} · {post.readingTime}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2 leading-snug">
                  <Link href={`/blog/${post.slug}/`} prefetch={false} className="hover:text-primary transition-colors">
                    {post.icon} {post.title}
                  </Link>
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{post.description}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/blog/${post.slug}/`}
                  prefetch={false}
                  className="text-sm font-semibold text-primary hover:underline shrink-0"
                >
                  Read Article →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
