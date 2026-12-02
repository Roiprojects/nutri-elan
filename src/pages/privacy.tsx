import React from 'react';
import Head from 'next/head';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';

export default function PrivacyPolicyPage() {
  return (
    <>
      <Head>
        <title>Privacy Policy | Nutri Elan</title>
      </Head>

      <Header theme="light" />

      <main className="pt-36 pb-24 bg-transparent min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne-600 block mb-2">
              Legal & Privacy
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-aubergine-950">
              Privacy Policy
            </h1>
            <p className="text-xs text-gray-500 mt-2">
              Last updated: November 2026 • Nutri Elan Foods Pvt Ltd
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-ivory-300 shadow-sm space-y-6 text-sm text-aubergine-800 leading-relaxed">
            <p>
              Nutri Elan Foods Private Limited (“Nutri Elan”, “we”, “our”, or “us”) respects your privacy and is committed to protecting your personal data in accordance with the Information Technology Act, 2000 and Digital Personal Data Protection Act, 2023.
            </p>

            <h2 className="font-serif text-lg font-bold text-aubergine-950">
              1. Information We Collect
            </h2>
            <p>
              When you purchase products or register on our website, we collect your name, shipping address, telephone number, email address, and order transaction details required for order fulfilment and statutory tax invoicing.
            </p>

            <h2 className="font-serif text-lg font-bold text-aubergine-950">
              2. How We Use Your Data
            </h2>
            <p>
              Your data is solely used to dispatch orders, notify you of courier tracking updates, comply with FSSAI record-keeping mandates, and provide customer support. We never sell, rent, or lease customer data to third-party marketing brokers.
            </p>

            <h2 className="font-serif text-lg font-bold text-aubergine-950">
              3. Payment Security
            </h2>
            <p>
              All online payment transactions are processed through PCI-DSS Level 1 compliant payment gateways. We do not store sensitive debit/credit card numbers or UPI MPINs on our servers.
            </p>

            <h2 className="font-serif text-lg font-bold text-aubergine-950">
              4. Contact Us
            </h2>
            <p>
              For questions regarding privacy, reach out to our grievance officer at{' '}
              <span className="font-mono font-semibold">care@nutrielan.com</span> or via post at #3/23, 6th A Cross, BSK 1st Stage, Bengaluru, Karnataka - 560050.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
