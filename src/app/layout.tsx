import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { GoogleAnalytics } from "@next/third-parties/google";

export const metadata: Metadata = {
  title: "BestAnimalNames — Curated Animal & Pet Name Generator",
  description:
    "Explore curated pet and animal names across 1,650+ species with practical naming guides, style filters, and interactive name pickers. 100% free.",
  keywords:
    "animal names, pet name generator, dog names, cat names, male names, female names, cute names, naming guides",
  metadataBase: new URL("https://bestanimalnames.com"),
  openGraph: {
    title: "BestAnimalNames — Curated Animal & Pet Name Generator",
    description: "Explore curated pet and animal names across 1,650+ species with naming guides and interactive pickers.",
    type: "website",
    siteName: "BestAnimalNames",
  },
  twitter: {
    card: "summary_large_image",
    title: "BestAnimalNames — Curated Animal & Pet Name Generator",
    description: "Curated male, female, cute, funny, and unique names for 1,650+ animals.",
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
  description: "Curated animal and pet name generator with 989+ species, naming guides, and interactive pickers.",
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: "https://bestanimalnames.com/animals/?q={search_term_string}" },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <link rel="manifest" href="/manifest.json" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6710458178434465" crossOrigin="anonymous"></script>
      </head>
      <body className="min-h-screen flex flex-col bg-[#f8fafc] text-[#1e293b]">
        <GoogleAnalytics gaId="G-C9HPD23Y02" />
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4" aria-label="Main navigation">
            <Link href="/" prefetch={false} className="text-lg sm:text-xl font-bold text-primary hover:text-primary-dark transition-colors shrink-0">
              🐾 BestAnimalNames
            </Link>
            <div className="flex items-center gap-4 sm:gap-6 text-sm font-medium text-gray-600">
              <Link href="/animals/" prefetch={false} className="hover:text-primary transition-colors">Animals</Link>
              <Link href="/guides/" prefetch={false} className="hover:text-primary transition-colors">Guides</Link>
              <Link href="/blog/" prefetch={false} className="hover:text-primary transition-colors">Blog</Link>
              <Link href="/about/" prefetch={false} className="hidden sm:inline hover:text-primary transition-colors">About</Link>
              <Link href="/contact/" prefetch={false} className="hidden sm:inline hover:text-primary transition-colors">Contact</Link>
            </div>
          </nav>
        </header>
        <main className="flex-1" aria-label="Main content">{children}</main>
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
                <li><Link href="/animals/" prefetch={false} className="hover:text-white transition-colors">All Animals</Link></li>
                <li><Link href="/guides/" prefetch={false} className="hover:text-white transition-colors">Naming Guides</Link></li>
                <li><Link href="/blog/" prefetch={false} className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="/animal/dog/" prefetch={false} className="hover:text-white transition-colors">Dog Names</Link></li>
                <li><Link href="/animal/cat/" prefetch={false} className="hover:text-white transition-colors">Cat Names</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wide mb-3">Popular Guides</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/guide/how-to-name-your-dog/" prefetch={false} className="hover:text-white transition-colors">How to Name Your Dog</Link></li>
                <li><Link href="/guide/how-to-name-your-cat/" prefetch={false} className="hover:text-white transition-colors">How to Name Your Cat</Link></li>
                <li><Link href="/guide/japanese-animal-names/" prefetch={false} className="hover:text-white transition-colors">Japanese Animal Names</Link></li>
                <li><Link href="/guide/mythological-animal-names/" prefetch={false} className="hover:text-white transition-colors">Mythological Names</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wide mb-3">Latest Blog</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/blog/top-100-dog-names-2024/" prefetch={false} className="hover:text-white transition-colors">Top 100 Dog Names</Link></li>
                <li><Link href="/blog/unique-cat-names-stand-out/" prefetch={false} className="hover:text-white transition-colors">Unique Cat Names</Link></li>
                <li><Link href="/blog/mythological-animal-names/" prefetch={false} className="hover:text-white transition-colors">Mythological Names</Link></li>
                <li><Link href="/blog/norse-viking-animal-names/" prefetch={false} className="hover:text-white transition-colors">Norse Viking Names</Link></li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} BestAnimalNames.com. All rights reserved.</p>
            <p>Independent pet &amp; animal naming resource · <a href="/sitemap.xml" className="hover:text-gray-300 underline">XML Sitemap</a></p>
          </div>
        </footer>
      </body>
    </html>
  );
}
