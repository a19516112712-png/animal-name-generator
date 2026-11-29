import { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — BestAnimalNames | Get in Touch",
  description:
    "Contact the BestAnimalNames editorial team. Send questions, animal suggestions, corrections, feedback, or partnership inquiries. We respond within 48 hours.",
  openGraph: {
    title: "Contact Us — BestAnimalNames",
    description: "Get in touch with the BestAnimalNames team. We welcome your questions and feedback.",
  },
  twitter: {
    card: "summary",
    title: "Contact Us — BestAnimalNames",
    description: "Get in touch with the BestAnimalNames team.",
  },
  alternates: { canonical: "https://bestanimalnames.com/contact/" },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://bestanimalnames.com/" },
    { "@type": "ListItem", position: 2, name: "Contact Us", item: "https://bestanimalnames.com/contact/" },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <nav className="max-w-7xl mx-auto px-4 py-3 text-sm text-gray-500 flex gap-1 flex-wrap" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span className="text-gray-300">/</span>
        <span className="text-gray-800 font-medium">Contact Us</span>
      </nav>
      <section className="bg-gradient-to-br from-primary to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-14 text-center">
          <h1 className="text-4xl font-extrabold mb-4">📧 Contact Us</h1>
          <p className="text-indigo-100 text-lg max-w-xl mx-auto">
            We would love to hear from you. Questions, suggestions, corrections, or a friendly hello!
          </p>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 py-10 space-y-8">
        <ContactForm />
        <div className="max-w-xl mx-auto space-y-4 text-gray-600">
          <h2 className="text-2xl font-bold text-center text-gray-800">📬 Support Information</h2>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="font-semibold text-gray-800">Email us directly:</p>
            <p className="mt-1">
              <a href="mailto:support@bestanimalnames.com" className="text-primary font-medium hover:underline">
                support@bestanimalnames.com
              </a>
            </p>
            <p className="text-sm mt-2">
              We aim to respond to all inquiries within <strong>48 hours</strong> during weekdays.
            </p>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mt-6">Why Contact Us?</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Suggest a New Animal</strong> — Missing an animal? Let us know and we will consider adding it.</li>
            <li><strong>Share a Name Idea</strong> — Submit a creative name for our editorial collections.</li>
            <li><strong>Report an Issue</strong> — Broken links, formatting problems, or factual corrections.</li>
            <li><strong>Partnership Inquiries</strong> — Collaborations and editorial inquiries.</li>
            <li><strong>General Feedback</strong> — Ideas for new features or naming guides.</li>
          </ul>
        </div>
      </section>
    </>
  );
}
