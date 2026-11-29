"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("suggestion");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const subjectLabels: Record<string, string> = {
    suggestion: "Animal or Name Suggestion",
    bug: "Technical Issue Report",
    feedback: "General Feedback",
    partnership: "Partnership Inquiry",
    other: "General Inquiry",
  };

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const topic = subjectLabels[subject] || "General Inquiry";
    const mailSubject = encodeURIComponent(`[BestAnimalNames] ${topic} from ${name.trim()}`);
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:support@bestanimalnames.com?subject=${mailSubject}&body=${mailBody}`;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-green-200 max-w-xl mx-auto text-center space-y-4">
        <div className="text-4xl">✅</div>
        <h2 className="text-2xl font-bold text-gray-800">Ready to Send in Your Email App</h2>
        <p className="text-gray-600 leading-relaxed">
          Your message to <strong>support@bestanimalnames.com</strong> has been prepared in your default email app.
          If it did not open automatically, please email us directly at{" "}
          <a href="mailto:support@bestanimalnames.com" className="text-primary font-semibold underline">
            support@bestanimalnames.com
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
          className="inline-block bg-primary text-white font-semibold px-6 py-2.5 rounded-full hover:bg-primary-dark transition-colors"
        >
          Write Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 max-w-xl mx-auto space-y-5"
    >
      <div>
        <label htmlFor="contact-name" className="block font-semibold text-sm mb-1">
          Your Name <span className="text-red-500">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
          className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="block font-semibold text-sm mb-1">
          Your Email <span className="text-red-500">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
        />
      </div>
      <div>
        <label htmlFor="contact-subject" className="block font-semibold text-sm mb-1">
          Subject
        </label>
        <select
          id="contact-subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
        >
          <option value="suggestion">Animal or Name Suggestion</option>
          <option value="bug">Report a Technical Issue</option>
          <option value="feedback">General Feedback</option>
          <option value="partnership">Partnership Inquiry</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div>
        <label htmlFor="contact-message" className="block font-semibold text-sm mb-1">
          Your Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what is on your mind..."
          className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white resize-y"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-primary text-white font-bold py-3 rounded-full hover:bg-primary-dark transition-colors"
      >
        Send Message ✉️
      </button>
    </form>
  );
}
