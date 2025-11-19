"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <main className="min-h-screen">
      <Header onCategoryChange={() => {}} />

      <section className="py-20 px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="font-heading text-6xl font-light tracking-wider mb-6">
              Contact Us
            </h1>
            <p className="text-xl font-light tracking-wide opacity-70">
              We&apos;d love to hear from you
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="font-heading text-3xl font-light tracking-wider mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-heading text-xl font-light tracking-wider mb-2">
                    Customer Service
                  </h3>
                  <p className="text-base opacity-70">
                    Available Monday - Friday
                    <br />
                    9:00 AM - 6:00 PM EST
                  </p>
                </div>

                <div>
                  <h3 className="font-heading text-xl font-light tracking-wider mb-2">
                    Email
                  </h3>
                  <a
                    href="mailto:hello@aurele.com"
                    className="text-base opacity-70 hover:opacity-100 transition-smooth"
                  >
                    hello@aurele.com
                  </a>
                </div>

                <div>
                  <h3 className="font-heading text-xl font-light tracking-wider mb-2">
                    Phone
                  </h3>
                  <a
                    href="tel:+1234567890"
                    className="text-base opacity-70 hover:opacity-100 transition-smooth"
                  >
                    +1 (234) 567-890
                  </a>
                </div>

                <div>
                  <h3 className="font-heading text-xl font-light tracking-wider mb-2">
                    Address
                  </h3>
                  <p className="text-base opacity-70">
                    123 Fashion Avenue
                    <br />
                    New York, NY 10001
                    <br />
                    United States
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="font-heading text-3xl font-light tracking-wider mb-8">
                Send a Message
              </h2>

              {submitted && (
                <div className="bg-green-50 border border-green-200 p-4 mb-6 text-sm">
                  Thank you for your message! We&apos;ll get back to you
                  shortly.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs tracking-widest uppercase mb-2 opacity-80">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-3 border border-gray-medium focus:border-black outline-none transition-smooth"
                  />
                </div>

                <div>
                  <label className="block text-xs tracking-widest uppercase mb-2 opacity-80">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-3 border border-gray-medium focus:border-black outline-none transition-smooth"
                  />
                </div>

                <div>
                  <label className="block text-xs tracking-widest uppercase mb-2 opacity-80">
                    Subject *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-3 border border-gray-medium focus:border-black outline-none transition-smooth"
                  >
                    <option value="">Select a subject</option>
                    <option value="order">Order Inquiry</option>
                    <option value="product">Product Question</option>
                    <option value="shipping">Shipping & Returns</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs tracking-widest uppercase mb-2 opacity-80">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-3 py-3 border border-gray-medium focus:border-black outline-none transition-smooth resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-black text-white px-8 py-4 text-sm tracking-widest uppercase hover:bg-white hover:text-black border-2 border-black transition-smooth"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
