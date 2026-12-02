import React, { useState } from 'react';
import Head from 'next/head';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { MapPin, Phone, Mail, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Head>
        <title>Contact Us | Nutri Elan Foods</title>
        <meta
          name="description"
          content="Reach Nutri Elan Foods in Bengaluru for product inquiries, order support, allergens, or school & bulk orders."
        />
      </Head>

      <Header />

      <main id="main-content" className="pt-36 pb-24 bg-transparent min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.25em] text-terracotta-600 block mb-3">
              Always Here for Parents
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-forest-900">
              We&apos;d love to hear from you.
            </h1>
            <p className="mt-3 text-base text-[#635B55] leading-relaxed">
              Questions about ingredients, feeding stages, orders, or bulk school packs? Our Bengaluru team is glad to help.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Left: Verified Contact Info */}
            <div className="bg-oat-50 rounded-[2rem] p-8 sm:p-10 border border-forest-900/10 shadow-xs space-y-8">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-forest-900 mb-1">
                  Nutri Elan Foods Pvt. Ltd.
                </h2>
                <p className="text-xs font-mono text-[#635B55]">
                  Bengaluru, Karnataka · India
                </p>
              </div>

              <div className="space-y-6 text-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-forest-900 text-harvest-300 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-semibold block text-forest-900">Office Address</span>
                    <p className="text-xs text-[#635B55] leading-relaxed mt-1">
                      #3/23, 6th A Cross, BSK 1st Stage, Bengaluru, Karnataka – 560050, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-forest-900 text-harvest-300 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-semibold block text-forest-900">Customer Care</span>
                    <a
                      href="tel:+919972387879"
                      className="text-sm text-terracotta-600 font-semibold hover:underline block mt-1"
                    >
                      +91 99723 87879
                    </a>
                    <a
                      href="tel:+919606966558"
                      className="text-xs text-[#635B55] hover:text-forest-900 block mt-0.5"
                    >
                      +91 96069 66558
                    </a>
                    <span className="text-[11px] text-[#635B55] block mt-1">
                      Mon – Sat: 9:30 AM to 6:30 PM IST
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-forest-900 text-harvest-300 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-semibold block text-forest-900">Email</span>
                    <a
                      href="mailto:nutrielanfoods@gmail.com"
                      className="text-sm text-terracotta-600 font-semibold hover:underline block mt-1"
                    >
                      nutrielanfoods@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-forest-900/10 text-xs text-[#635B55] font-mono space-y-1">
                <p>Marketing FSSAI Lic: 11225334001585</p>
                <p>Manufacturing FSSAI Lic: 11224999000111</p>
              </div>
            </div>

            {/* Right: Message Form */}
            <div className="bg-oat-50 rounded-[2rem] p-8 sm:p-10 border border-forest-900/10 shadow-xs">
              <h2 className="font-serif text-2xl font-semibold text-forest-900 mb-1">
                Send a Message
              </h2>
              <p className="text-xs text-[#635B55] mb-6">
                Our nutrition desk typically replies within 24 hours.
              </p>

              {submitted ? (
                <div className="p-8 text-center bg-forest-50 rounded-2xl border border-forest-900/10 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-elan-green mx-auto" />
                  <h3 className="font-serif text-2xl font-semibold text-forest-900">
                    Thank you, {formData.name || 'Friend'}!
                  </h3>
                  <p className="text-xs text-[#635B55] max-w-sm mx-auto">
                    Your inquiry has been noted. Our Bengaluru team will reach out shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        subject: 'General Inquiry',
                        message: '',
                      });
                    }}
                    className="mt-4 px-6 py-2.5 bg-forest-900 text-oat-100 text-xs font-semibold rounded-full hover:bg-terracotta-500 transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-forest-900 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Priya Sharma"
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-forest-900/15 text-xs focus:ring-2 focus:ring-forest-700 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-forest-900 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@domain.com"
                        className="w-full px-4 py-3 rounded-2xl bg-white border border-forest-900/15 text-xs focus:ring-2 focus:ring-forest-700 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-forest-900 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-3 rounded-2xl bg-white border border-forest-900/15 text-xs focus:ring-2 focus:ring-forest-700 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-forest-900 mb-1.5">
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-forest-900/15 text-xs focus:ring-2 focus:ring-forest-700 focus:outline-none"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Order Tracking">Order Tracking &amp; Delivery</option>
                      <option value="Product Ingredients & Nutrition">Ingredients &amp; Nutrition</option>
                      <option value="Bulk & School Orders">Bulk &amp; School Orders</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-forest-900 mb-1.5">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="How can we assist your family today?"
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-forest-900/15 text-xs focus:ring-2 focus:ring-forest-700 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 bg-forest-900 text-oat-100 text-xs font-semibold rounded-full hover:bg-terracotta-500 transition-colors flex items-center justify-center gap-2 shadow-md"
                  >
                    <span>Submit Inquiry</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
