import React, { useState } from 'react';
import Head from 'next/head';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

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
        <title>Contact Customer Care | Nutri Elan</title>
        <meta
          name="description"
          content="Get in touch with Nutri Elan customer care in Bangalore. Inquire about orders, bulk supply, or our whole food nutrition recipes."
        />
      </Head>

      <Header theme="light" />

      <div className="pt-28 pb-20 bg-ivory-50 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne-600 block mb-2">
              Always Here for You
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-aubergine-950">
              We’d Love to Hear From You
            </h1>
            <p className="mt-3 text-base text-aubergine-800/80 leading-relaxed">
              Have questions about feeding, allergens, or custom order quantities? Our Bengaluru team is ready to help.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left: Contact Info & Address */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-ivory-300 shadow-sm space-y-8">
              <div>
                <h2 className="font-serif text-2xl font-bold text-aubergine-950 mb-2">
                  Headquarters & Sales Office
                </h2>
                <p className="text-sm text-aubergine-800/80">
                  NUTRI ELAN FOODS PRIVATE LIMITED
                </p>
              </div>

              <div className="space-y-6 text-sm text-aubergine-900">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-ivory-100 flex items-center justify-center flex-shrink-0 text-champagne-600 border border-ivory-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold block text-aubergine-950">Address</span>
                    <p className="text-xs text-aubergine-800 leading-relaxed mt-1">
                      #3/23, 6th A Cross, BSK 1st Stage, Bengaluru, Karnataka - 560050, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-ivory-100 flex items-center justify-center flex-shrink-0 text-champagne-600 border border-ivory-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold block text-aubergine-950">Customer Care Hotline</span>
                    <a
                      href="tel:+919606966558"
                      className="text-xs text-elan-blue font-semibold hover:underline block mt-1"
                    >
                      +91-96069 66558
                    </a>
                    <span className="text-[11px] text-gray-500 block">
                      Mon to Sat: 9:30 AM to 6:30 PM IST
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-ivory-100 flex items-center justify-center flex-shrink-0 text-champagne-600 border border-ivory-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold block text-aubergine-950">Email Inquiries</span>
                    <a
                      href="mailto:care@nutrielan.com"
                      className="text-xs text-elan-blue font-semibold hover:underline block mt-1"
                    >
                      care@nutrielan.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-ivory-200 text-xs text-gray-500 font-mono space-y-1">
                <p>Marketing FSSAI Lic: 11225334001585</p>
                <p>Manufacturing FSSAI Lic: 11224999000111</p>
              </div>
            </div>

            {/* Right: Interactive Message Form */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-ivory-300 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-aubergine-950 mb-2">
                Send a Message
              </h2>
              <p className="text-xs text-aubergine-800/80 mb-6">
                Fill in the form and our nutrition desk will respond within 24 hours.
              </p>

              {submitted ? (
                <div className="p-8 text-center bg-ivory-50 rounded-2xl border border-ivory-300 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-elan-green mx-auto" />
                  <h3 className="font-serif text-xl font-bold text-aubergine-950">
                    Thank You, {formData.name || 'Friend'}!
                  </h3>
                  <p className="text-xs text-aubergine-800 max-w-sm mx-auto">
                    Your inquiry has been received. Our team will contact you shortly via email or phone.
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
                    className="mt-4 px-6 py-2 bg-aubergine-950 text-ivory-50 text-xs font-semibold rounded-full"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-aubergine-950 mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="e.g. Priya Sharma"
                      className="w-full px-4 py-2.5 rounded-xl border border-ivory-300 text-xs focus:ring-2 focus:ring-champagne-400 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-aubergine-950 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="you@domain.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-ivory-300 text-xs focus:ring-2 focus:ring-champagne-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-aubergine-950 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-2.5 rounded-xl border border-ivory-300 text-xs focus:ring-2 focus:ring-champagne-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-aubergine-950 mb-1">
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-ivory-300 text-xs focus:ring-2 focus:ring-champagne-400 focus:outline-none"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Order Tracking">Order Tracking & Delivery</option>
                      <option value="Product Ingredients & Nutrition">Product Ingredients & Nutrition</option>
                      <option value="Bulk & School Orders">Bulk & School Orders</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-aubergine-950 mb-1">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="How can we assist your family today?"
                      className="w-full px-4 py-2.5 rounded-xl border border-ivory-300 text-xs focus:ring-2 focus:ring-champagne-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 bg-aubergine-950 text-ivory-50 text-xs font-bold rounded-full hover:bg-champagne-500 hover:text-aubergine-950 transition-colors flex items-center justify-center gap-2 shadow-md"
                  >
                    <span>Submit Inquiry</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
