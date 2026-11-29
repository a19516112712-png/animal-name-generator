import type { Metadata } from "next";
import Link from "next/link";
import { loadIndex, loadCategories, loadGuides, loadBlogPosts } from "@/lib/data";




const POPULAR_SLUGS = [
  "dog", "cat", "fox", "bear", "rabbit", "hamster", "horse", "parrot",
  "turtle", "fish", "snake", "bird", "lion", "tiger", "wolf", "elephant",
  "panda", "dolphin", "penguin", "dragon", "hedgehog", "frog", "owl", "unicorn",
];

const CATEGORY_LABELS = [
  { label: "🐕 Popular", href: "/animal/dog/", desc: "Dog, Cat, Fox, Bear, Rabbit…" },
  { label: "🦎 Reptiles", href: "/animal/snake/", desc: "Snake, Lizard, Turtle, Gecko…" },
  { label: "🦅 Birds", href: "/animal/parrot/", desc: "Parrot, Eagle, Owl, Penguin…" },
  { label: "🐟 Aquatic", href: "/animal/fish/", desc: "Fish, Dolphin, Whale, Shark…" },
  { label: "🐘 Safari", href: "/animal/lion/", desc: "Lion, Tiger, Elephant, Giraffe…" },
  { label: "🔮 Mythical", href: "/animal/dragon/", desc: "Dragon, Unicorn, Phoenix…" },
  { label: "🐹 Small Pets", href: "/animal/hamster/", desc: "Hamster, Guinea Pig, Rabbit…" },
  { label: "🐴 Farm", href: "/animal/horse/", desc: "Horse, Cow, Pig, Sheep, Goat…" },
];

export const metadata: Metadata = {
  title: "BestAnimalNames — Curated Animal & Pet Name Generator",
  description: "Explore curated pet and animal names across 1,650+ species with 160+ handpicked ideas each, practical naming guides, and interactive pickers. 100% free.",
  openGraph: {
    title: "BestAnimalNames — Curated Animal & Pet Name Generator",
    description: "Explore curated pet and animal names across 1,650+ species with practical naming guides and interactive pickers.",
    type: "website",
    siteName: "BestAnimalNames",
  },
  twitter: { card: "summary_large_image", title: "BestAnimalNames — Animal Name Generator", description: "1,650+ curated animal name guides — all free." },
  alternates: { canonical: "https://bestanimalnames.com/" },
  keywords: ["animal names", "pet names", "name generator", "dog names", "cat names", "bird names"],
};

export default async function HomePage() {
  const allAnimals = await loadIndex();
  const categories = await loadCategories();
  const guides = await loadGuides();
  const blogPosts = await loadBlogPosts();

  const animalCount = allAnimals.length;
  const categoryCount = categories.length;
  const popular = POPULAR_SLUGS.map((s) => allAnimals.find((a) => a.slug === s)).filter(
    Boolean
  ) as { slug: string; name: string; icon: string }[];

  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "BestAnimalNames",
    url: "https://bestanimalnames.com",
    description: "Discover the perfect name for any animal. Browse 989+ animal name guides with 160+ curated names each.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://bestanimalnames.com/animals/?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BestAnimalNames",
    url: "https://bestanimalnames.com",
    description: "Independent pet and animal naming resource with 989+ species and curated naming guides.",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-indigo-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-28 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Animal Name <span className="text-accent">Generator</span>
          </h1>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto mb-8">
            Find the perfect name across {animalCount}+ animal species, {guides.length}+ practical naming guides, and curated style collections — free and instant.
          </p>

          {/* Search Box */}
          <form
            action="/animals/"
            method="GET"
            className="max-w-lg mx-auto flex gap-2"
          >
            <input
              type="text"
              name="q"
              aria-label="Search animals"
              placeholder="Search animals... (e.g., dog, cat, fox)"
              className="flex-1 px-5 py-4 rounded-full bg-white text-gray-900 placeholder:text-gray-400 shadow-lg text-lg focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button
              type="submit"
              className="bg-accent hover:bg-amber-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg transition-colors cursor-pointer"
            >
              Search
            </button>
          </form>

          <div className="flex justify-center gap-4 flex-wrap mt-8">
            <Link
              href="/animal/dog/"
              className="bg-white text-primary px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              🐕 Dog Names
            </Link>
            <Link
              href="/animal/cat/"
              className="bg-white text-primary px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              🐱 Cat Names
            </Link>
            <Link
              href="/animals/"
              className="bg-white/20 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/30 transition-colors"
            >
              View All {animalCount}+ →
            </Link>
          </div>
        </div>
      </section>

      {/* Top Popular */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">⭐ Popular Animals</h2>
          <Link
            href="/animals/"
            className="text-primary font-semibold hover:underline text-sm"
          >
            See all {animalCount} animals →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {popular.map((animal) => (
            <Link
              key={animal.slug}
              href={`/animal/${animal.slug}/`}
              prefetch={false}
              className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/30 transition-all group"
            >
              <div className="text-3xl mb-2">{animal.icon}</div>
              <div className="text-sm font-semibold text-gray-800 group-hover:text-primary transition-colors truncate">
                {animal.name}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Practical Naming Tips (Editorial Value) */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-8 border border-amber-100">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">🎯 How to Pick a Pet Name That Sticks</h2>
              <p className="text-gray-600 max-w-2xl">
                Before choosing a final name, try these three trainer-approved rules that help pets recognize their name faster.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/guides/" className="bg-amber-600 text-white rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-amber-700 transition-colors">
                Read All {guides.length} Guides →
              </Link>
              <Link href="/blog/" className="bg-white border border-amber-200 rounded-full px-5 py-2.5 text-sm font-semibold text-amber-800 hover:bg-amber-50 transition-colors">
                Explore Naming Blog
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/90 rounded-xl p-5 border border-amber-100">
              <h3 className="font-bold text-gray-800 mb-1">1. Keep It 1–2 Syllables</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Short names like Milo, Luna, or Koda are crisp and easy for dogs, cats, and birds to distinguish during everyday recall and training.
              </p>
            </div>
            <div className="bg-white/90 rounded-xl p-5 border border-amber-100">
              <h3 className="font-bold text-gray-800 mb-1">2. Avoid Command Rhymes</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Skip names that sound like common cues — for example, &ldquo;Kit&rdquo; (sit), &ldquo;Beau&rdquo; (no), or &ldquo;Ray&rdquo; (stay) — so your pet never gets mixed signals.
              </p>
            </div>
            <div className="bg-white/90 rounded-xl p-5 border border-amber-100">
              <h3 className="font-bold text-gray-800 mb-1">3. Do the Front-Door Test</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Say your top three candidates out loud in a cheerful voice and imagine calling them at a park or vet clinic before deciding.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="bg-white border-y border-gray-100 py-14">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">
            📂 Browse by Animal Group
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {CATEGORY_LABELS.map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                prefetch={false}
                className="bg-gray-50 rounded-xl p-5 border border-gray-100 hover:shadow-md hover:border-primary/30 transition-all group"
              >
                <div className="font-bold text-gray-800 group-hover:text-primary transition-colors mb-1">
                  {cat.label}
                </div>
                <div className="text-sm text-gray-500">{cat.desc}</div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/animals/"
              className="inline-block bg-primary text-white font-semibold px-6 py-3 rounded-full hover:bg-primary-dark transition-colors"
            >
              Browse All {animalCount} Animals ({categoryCount} Categories) →
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Teaser */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <h2 className="text-3xl font-bold text-center mb-8">📝 Latest from Our Blog</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {blogPosts.slice(0, 3).map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}/`} prefetch={false}
              className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all group">
              <div className="text-3xl mb-2">{post.image}</div>
              <div className="text-xs text-gray-400 mb-1">{post.date} · {post.category}</div>
              <h3 className="font-bold text-gray-800 group-hover:text-primary transition-colors mb-1 line-clamp-2">{post.title}</h3>
              <p className="text-sm text-gray-500 line-clamp-2">{post.description}</p>
            </Link>
          ))}
        </div>
        {blogPosts.length > 3 && (
          <div className="text-center mt-6">
            <Link href="/blog/" className="text-primary font-semibold hover:underline">Read all {blogPosts.length} articles →</Link>
          </div>
        )}
      </section>

      {/* Guide Teaser */}
      <section className="bg-white border-y border-gray-100 py-14">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">📖 Naming Guides</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {guides.slice(0, 8).map((g) => (
              <Link key={g.slug} href={`/guide/${g.slug}/`} prefetch={false}
                className="bg-gray-50 rounded-lg px-4 py-3 text-center text-sm font-medium text-gray-700 border border-gray-100 hover:shadow-md hover:border-primary/30 transition-all">
                {g.title.split(" —")[0]}
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link href="/guides/" className="text-primary font-semibold hover:underline">Browse all {guides.length} guides →</Link>
          </div>
        </div>
      </section>

      {/* Dog & Cat SEO */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold mb-3">🐕 Most Popular Dog Names</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Dogs are loyal companions and choosing the right name helps build a lasting bond.
              Trending names like <strong>Max</strong>, <strong>Charlie</strong>, and <strong>Cooper</strong>
              remain evergreen favorites. For female dogs, <strong>Luna</strong>, <strong>Bella</strong>,
              and <strong>Daisy</strong> continue to top the charts. Two-syllable names are especially
              effective because dogs can distinguish them easily from everyday commands.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Whatever your dog&apos;s personality — goofy, noble, energetic, or calm — our
              <a href="/animal/dog/" className="text-primary font-semibold hover:underline"> dog name generator</a> offers 160+ curated names spanning cute, funny, fantasy, and unique
              categories. Browse all {allAnimals.find(a => a.slug === "dog")?.name.toLowerCase()} names or explore specific categories like
              <a href="/male-dog-names/" className="text-primary font-semibold hover:underline"> male dog names</a> and
              <a href="/female-dog-names/" className="text-primary font-semibold hover:underline"> female dog names</a>.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold mb-3">🐱 Unique & Cute Cat Names</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Cats are mysterious, elegant, and full of personality. Names like <strong>Luna</strong>,
              <strong>Oliver</strong>, and <strong>Cleo</strong> have charmed pet owners for years.
              Feline names tend to be graceful, soft-sounding, and often inspired by mythology, nature,
              and pop culture. Cats respond especially well to names ending in an &quot;ee&quot; vowel sound.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Whether your cat is a regal lounger or a mischievous explorer, our
              <a href="/animal/cat/" className="text-primary font-semibold hover:underline"> cat name generator</a> helps you find the ideal match from 160+ curated names. Explore
              <a href="/cute-cat-names/" className="text-primary font-semibold hover:underline"> cute cat names</a> and
              <a href="/funny-cat-names/" className="text-primary font-semibold hover:underline"> funny cat names</a> too.
            </p>
          </div>
        </div>
      </section>

      {/* Why Use */}
      <section className="bg-white border-t border-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">
            🐾 Why Use Animal Name Generator
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {[
              { icon: "🌍", title: `${animalCount}+ Animals`, desc: "From dogs and cats to axolotls and zebras — find names for virtually any animal." },
              { icon: "📖", title: `${guides.length}+ Naming Guides`, desc: "In-depth guides covering species advice, cultural traditions, mythology, and training tips." },
              { icon: "💕", title: "Cute Names", desc: "Adorable and sweet names perfect for pets that melt your heart." },
              { icon: "😂", title: "Funny Names", desc: "Witty, pun-filled, and hilarious names that will make everyone smile." },
              { icon: "🌟", title: "Unique Names", desc: "One-of-a-kind names you will not find anywhere else, hand-picked for originality." },
              { icon: "🎁", title: "Completely Free", desc: "No sign-ups, no subscriptions, no hidden costs. Every name, every category — always free." },
              { icon: "📱", title: "Mobile Friendly", desc: "Browse names on any device. Our site works seamlessly on phones, tablets, and desktops." },
              { icon: "🔄", title: "Updated Regularly", desc: "We refresh our name collections frequently to keep ideas fresh and relevant." },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 bg-gray-50 rounded-xl p-5 border border-gray-100">
                <div className="text-2xl flex-shrink-0 mt-0.5">{item.icon}</div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-gray-600 leading-relaxed space-y-4">
            <p>
              Naming an animal is a special moment. Whether you are bringing home a new puppy, adopting
              a rescue cat, naming a classroom hamster, or creating a character for your story, the
              right name creates an instant connection. At <strong>Animal Name Generator</strong>, we
              make that moment effortless and fun.
            </p>
            <p>
              Our site is built for speed and simplicity. No complicated menus, no pop-up ads, no
              forced account creation. Just open the animal you are interested in, scroll through
              the names, and pick your favorite. And because we are fully mobile-friendly, you can
              browse names on your phone while visiting a shelter or at the pet store.
            </p>
            <p>
              We are proud to serve a global community of animal lovers. Start exploring and discover
              why thousands of people trust Animal Name Generator for their most important naming decisions.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
