import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { GoogleAnalytics } from "@next/third-parties/google";

export const metadata: Metadata = {
  title: "BestAnimalNames — Curated Pet & Animal Name Guides + Name Finder",
  description:
    "Discover thoughtful, recall-friendly names for dogs, cats, birds, small pets, reptiles, farm animals, and wildlife. Explore 40 curated species guides, an interactive Name Finder Studio, and practical naming advice.",
  keywords:
    "animal names, pet name generator, dog names, cat names, bird names, pet naming guide, interactive name finder",
  metadataBase: new URL("https://bestanimalnames.com"),
  openGraph: {
    title: "BestAnimalNames — Curated Pet & Animal Name Guides",
    description:
      "Handpicked pet and animal names across 40 flagship species, interactive syllable & style Name Finder Studio, and practical naming guides.",
    type: "website",
    siteName: "BestAnimalNames",
  },
  twitter: {
    card: "summary_large_image",
    title: "BestAnimalNames — Curated Pet & Animal Name Guides",
    description: "Curated names, interactive Name Finder Studio, and practical naming guides for 40 animal species.",
  },
  robots: "index, follow",
  manifest: "/manifest.json",
  other: {
    "p:domain_verify": "acc18c9aa2855ead49c874b6cac9cb61",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "BestAnimalNames",
  url: "https://bestanimalnames.com",
  description:
    "Curated pet and animal naming resource featuring 40 flagship species collections, an interactive Name Finder Studio, and trainer-informed naming guides.",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://bestanimalnames.com/animals/?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <link rel="manifest" href="/manifest.json" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6710458178434465"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body className="min-h-screen flex flex-col bg-[#f8fafc] text-[#1e293b]">
        <GoogleAnalytics gaId="G-C9HPD23Y02" />
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <nav
            className="max-w-7xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2 sm:gap-4"
            aria-label="Main navigation"
          >
            <Link
              href="/"
              prefetch={false}
              className="text-sm sm:text-xl font-bold text-primary hover:text-primary-dark transition-colors shrink-0 whitespace-nowrap"
            >
              🐾 BestAnimalNames
            </Link>
            <div className="flex items-center gap-2.5 sm:gap-6 text-xs sm:text-sm font-medium text-gray-600 shrink-0">
              <Link
                href="/name-finder/"
                prefetch={false}
                className="text-primary font-semibold hover:text-primary-dark transition-colors whitespace-nowrap"
              >
                <span className="hidden sm:inline">Name </span>Finder
              </Link>
              <Link href="/animals/" prefetch={false} className="hover:text-primary transition-colors whitespace-nowrap">
                Animals
              </Link>
              <Link href="/guides/" prefetch={false} className="hover:text-primary transition-colors whitespace-nowrap">
                Guides
              </Link>
              <Link href="/blog/" prefetch={false} className="hover:text-primary transition-colors whitespace-nowrap">
                Blog
              </Link>
              <Link href="/about/" prefetch={false} className="hidden md:inline hover:text-primary transition-colors whitespace-nowrap">
                About
              </Link>
              <Link href="/contact/" prefetch={false} className="hidden md:inline hover:text-primary transition-colors whitespace-nowrap">
                Contact
              </Link>
            </div>
          </nav>
        </header>
        <main className="flex-1" aria-label="Main content">
          {children}
        </main>
        <footer className="bg-gray-900 text-gray-400 py-12" aria-label="Site footer">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 mb-8">
            <div>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wide mb-3">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about/" prefetch={false} className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/editorial-policy/" prefetch={false} className="hover:text-white transition-colors">Editorial Policy</Link></li>
                <li><Link href="/how-we-create-content/" prefetch={false} className="hover:text-white transition-colors">How We Create Content</Link></li>
                <li><Link href="/contact/" prefetch={false} className="hover:text-white transition-colors">Contact Us</Link></li>
                <li><Link href="/faq/" prefetch={false} className="hover:text-white transition-colors">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wide mb-3">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/privacy-policy/" prefetch={false} className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms/" prefetch={false} className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="/disclaimer/" prefetch={false} className="hover:text-white transition-colors">Disclaimer</Link></li>
                <li><Link href="/cookie-policy/" prefetch={false} className="hover:text-white transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wide mb-3">Explore</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/name-finder/" prefetch={false} className="hover:text-white transition-colors">Name Finder Studio</Link></li>
                <li><Link href="/animals/" prefetch={false} className="hover:text-white transition-colors">All 40 Animals</Link></li>
                <li><Link href="/animal/dog/" prefetch={false} className="hover:text-white transition-colors">Dog Names</Link></li>
                <li><Link href="/animal/cat/" prefetch={false} className="hover:text-white transition-colors">Cat Names</Link></li>
                <li><Link href="/animal/parrot/" prefetch={false} className="hover:text-white transition-colors">Parrot Names</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wide mb-3">Naming Guides</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/guide/how-to-name-your-dog/" prefetch={false} className="hover:text-white transition-colors">How to Name Your Dog</Link></li>
                <li><Link href="/guide/how-to-name-your-cat/" prefetch={false} className="hover:text-white transition-colors">How to Name Your Cat</Link></li>
                <li><Link href="/guide/japanese-animal-names/" prefetch={false} className="hover:text-white transition-colors">Japanese Animal Names</Link></li>
                <li><Link href="/guide/mythological-animal-names/" prefetch={false} className="hover:text-white transition-colors">Mythological Names</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wide mb-3">Featured Blog</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/blog/complete-guide-choosing-pet-name/" prefetch={false} className="hover:text-white transition-colors">Choosing a Lasting Name</Link></li>
                <li><Link href="/blog/teach-your-pet-its-name/" prefetch={false} className="hover:text-white transition-colors">7-Day Name Training</Link></li>
                <li><Link href="/blog/unique-cat-names-stand-out/" prefetch={false} className="hover:text-white transition-colors">Unique Cat Names</Link></li>
                <li><Link href="/blog/norse-viking-animal-names/" prefetch={false} className="hover:text-white transition-colors">Norse Viking Names</Link></li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} BestAnimalNames.com. All rights reserved.</p>
            <p>
              Independent pet &amp; animal naming resource ·{" "}
              <a href="/sitemap.xml" className="hover:text-gray-300 underline">
                XML Sitemap
              </a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
