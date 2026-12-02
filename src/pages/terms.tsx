import React from 'react';
import Head from 'next/head';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';

export default function TermsPage() {
  return (
    <>
      <Head>
        <title>Terms & Conditions | Nutri Elan</title>
      </Head>

      <Header theme="light" />

      <main className="pt-36 pb-24 bg-transparent min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne-600 block mb-2">
              Legal Terms
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-aubergine-950">
              Terms & Conditions
            </h1>
            <p className="text-xs text-gray-500 mt-2">
              Nutri Elan Foods Private Limited
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-ivory-300 shadow-sm space-y-6 text-sm text-aubergine-800 leading-relaxed">
            <p>
              These Terms and Conditions govern the use of nutrielan.com and purchases of Nutri Elan food products marketed by Nutri Elan Foods Private Limited, Bengaluru.
            </p>

            <h2 className="font-serif text-lg font-bold text-aubergine-950">
              1. Pricing & Product Accuracy
            </h2>
            <p>
              All prices shown on the website represent the Maximum Retail Price (MRP) inclusive of all applicable Goods and Services Taxes (GST). All net weights and nutritional values reflect actual laboratory tested packaging declarations.
            </p>

            <h2 className="font-serif text-lg font-bold text-aubergine-950">
              2. Allergen Advisory
            </h2>
            <p>
              Nutri Elan products are manufactured in facilities handling tree nuts (almonds, walnuts, cashews), peanuts, and dairy (pure ghee). Please review ingredient and allergen statements carefully on each product page and packaging box prior to consumption.
            </p>

            <h2 className="font-serif text-lg font-bold text-aubergine-950">
              3. Governing Law & Jurisdiction
            </h2>
            <p>
              Any disputes arising from purchases or use of this website shall be subject to the exclusive jurisdiction of the competent courts in Bengaluru, Karnataka, India.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
