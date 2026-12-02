import React, { useState } from 'react';
import Head from 'next/head';
import { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { ProductGallery } from '../../components/products/ProductGallery';
import { ProductCard } from '../../components/products/ProductCard';
import { PRODUCTS, getProductBySlug } from '../../data/products';
import { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';
import {
  Star,
  ShoppingBag,
  ShieldCheck,
  CheckCircle2,
  Heart,
  ChevronRight,
  Plus,
  Minus,
  Sparkles,
  Info,
  Truck,
  RotateCcw,
} from 'lucide-react';

interface ProductPageProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailPage({
  product,
  relatedProducts,
}: ProductPageProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'ingredients' | 'nutrition' | 'preparation' | 'details'>(
    'ingredients'
  );

  if (!product) return null;

  return (
    <>
      <Head>
        <title>{`${product.name} (₹${product.mrp}) | Nutri Elan`}</title>
        <meta name="description" content={product.shortDescription} />
      </Head>

      <Header theme="light" />

      <div className="pt-36 pb-24 bg-transparent min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 mb-8">
            <Link href="/" className="hover:text-aubergine-900">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/shop" className="hover:text-aubergine-900">
              Shop
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-semibold text-aubergine-950">{product.name}</span>
          </nav>

          {/* Main Product Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left: Authentic Photo Gallery & 3D Viewer */}
            <div>
              <ProductGallery
                images={product.galleryImages}
                productName={product.name}
                product={product}
              />
            </div>

            {/* Right: Product Purchase Controls and Information */}
            <div className="space-y-6">
              {/* Category & Net Qty badge */}
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-aubergine-950 text-ivory-50 text-xs font-semibold rounded-full uppercase tracking-wider">
                  {product.category}
                </span>
                <span className="px-3 py-1 bg-champagne-400 text-aubergine-950 text-xs font-bold rounded-full">
                  Net Wt: {product.netQty}
                </span>
                <span className="text-xs text-elan-green font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> In Stock
                </span>
              </div>

              {/* Title & Tagline */}
              <div>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-aubergine-950 leading-tight">
                  {product.name}
                </h1>
                <p className="text-sm font-medium text-champagne-600 mt-1">
                  {product.tagline}
                </p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-bold text-aubergine-950">
                  {product.rating} / 5.0
                </span>
                <span className="text-xs text-gray-500">
                  ({product.reviewCount} verified family reviews)
                </span>
              </div>

              {/* Price Banner */}
              <div className="p-4 bg-white rounded-2xl border border-ivory-300 shadow-sm flex items-baseline justify-between">
                <div>
                  <span className="text-xs text-gray-500 block">Maximum Retail Price</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-3xl font-bold text-aubergine-950">
                      ₹{product.mrp}
                    </span>
                    <span className="text-xs text-gray-400">
                      (Inclusive of all taxes)
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono font-semibold text-elan-blue block">
                    FSSAI Lic: {product.fssaiNumber}
                  </span>
                </div>
              </div>

              {/* Short Description */}
              <p className="text-base text-aubergine-800/90 leading-relaxed">
                {product.fullDescription}
              </p>

              {/* Key Highlights */}
              <div className="space-y-2">
                {product.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-aubergine-900 font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-champagne-500 flex-shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              {/* Quantity selector and Add to Cart */}
              <div className="pt-4 border-t border-ivory-300 flex flex-col sm:flex-row items-center gap-4">
                <div className="flex items-center border border-ivory-300 rounded-full bg-white px-2 py-1 shadow-sm">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-2 text-aubergine-900 hover:text-champagne-600 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 font-mono font-bold text-aubergine-950 text-sm">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-2 text-aubergine-900 hover:text-champagne-600 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 w-full py-3.5 px-8 bg-aubergine-950 text-ivory-50 text-sm font-semibold rounded-full shadow-lg hover:bg-champagne-500 hover:text-aubergine-950 transition-all flex items-center justify-center gap-2 group active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag • ₹{product.mrp * quantity}</span>
                </button>
              </div>

              {/* Delivery and Guarantee notes */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-ivory-300 text-xs text-aubergine-800">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-champagne-500" />
                  <span>Ships within 24-48 hours across India</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-champagne-500" />
                  <span>Freshness & Quality Guaranteed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Deep Tabs: Ingredients, Nutrition Table, Preparation & Packaging */}
          <div className="mt-20 bg-white rounded-3xl border border-ivory-300 p-6 sm:p-10 shadow-sm">
            {/* Tab Navigation */}
            <div className="flex flex-wrap items-center gap-3 border-b border-ivory-300 pb-4 mb-8">
              <button
                type="button"
                onClick={() => setActiveTab('ingredients')}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'ingredients'
                    ? 'bg-aubergine-950 text-ivory-50 shadow-sm'
                    : 'bg-ivory-100 text-aubergine-900 hover:bg-ivory-200'
                }`}
              >
                Ingredients & Allergens
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('nutrition')}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'nutrition'
                    ? 'bg-aubergine-950 text-ivory-50 shadow-sm'
                    : 'bg-ivory-100 text-aubergine-900 hover:bg-ivory-200'
                }`}
              >
                Verified Nutritional Table
              </button>

              {product.preparation && (
                <button
                  type="button"
                  onClick={() => setActiveTab('preparation')}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                    activeTab === 'preparation'
                      ? 'bg-aubergine-950 text-ivory-50 shadow-sm'
                      : 'bg-ivory-100 text-aubergine-900 hover:bg-ivory-200'
                  }`}
                >
                  Preparation Method
                </button>
              )}

              <button
                type="button"
                onClick={() => setActiveTab('details')}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'details'
                    ? 'bg-aubergine-950 text-ivory-50 shadow-sm'
                    : 'bg-ivory-100 text-aubergine-900 hover:bg-ivory-200'
                }`}
              >
                Packaging & Manufacturer
              </button>
            </div>

            {/* Tab Contents */}
            {activeTab === 'ingredients' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-lg font-bold text-aubergine-950 mb-3">
                    Ingredients List (from packaging declaration)
                  </h3>
                  <p className="text-sm text-aubergine-900 font-mono bg-ivory-50 p-4 rounded-xl border border-ivory-200 leading-relaxed">
                    {product.rawIngredientsText}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {product.ingredients.map((ing, i) => (
                    <div
                      key={i}
                      className="px-3.5 py-2 bg-ivory-100 rounded-xl text-xs font-medium text-aubergine-900 capitalize border border-ivory-200"
                    >
                      {ing}
                    </div>
                  ))}
                </div>

                {product.allergens.length > 0 && (
                  <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                    <span className="text-xs font-bold text-amber-900 block mb-1">
                      Allergen Advice
                    </span>
                    <p className="text-xs text-amber-800">
                      {product.allergens.join(' ')}
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'nutrition' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-aubergine-950">
                    Nutritional Information (Lab Verified per Packaging)
                  </h3>
                  <span className="text-xs text-gray-500 font-mono">
                    Serving size: {product.nutrition.servingSize}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-ivory-100 text-aubergine-950 border-b border-ivory-300">
                        <th className="py-3 px-4 font-bold">Nutritional Parameter</th>
                        <th className="py-3 px-4 font-bold">Per 100g</th>
                        {product.nutritionPerServing && (
                          <th className="py-3 px-4 font-bold">
                            Per Serving ({product.nutritionPerServing.servingSize})
                          </th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ivory-200 text-aubergine-900">
                      <tr>
                        <td className="py-3 px-4 font-medium">Energy (Kcal)</td>
                        <td className="py-3 px-4 font-mono font-semibold">{product.nutrition.energyKcal}</td>
                        {product.nutritionPerServing && (
                          <td className="py-3 px-4 font-mono">{product.nutritionPerServing.energyKcal}</td>
                        )}
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-medium">Protein (g)</td>
                        <td className="py-3 px-4 font-mono font-semibold">{product.nutrition.proteinG}</td>
                        {product.nutritionPerServing && (
                          <td className="py-3 px-4 font-mono">{product.nutritionPerServing.proteinG}</td>
                        )}
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-medium">Carbohydrates (g)</td>
                        <td className="py-3 px-4 font-mono font-semibold">{product.nutrition.carbsG}</td>
                        {product.nutritionPerServing && (
                          <td className="py-3 px-4 font-mono">{product.nutritionPerServing.carbsG}</td>
                        )}
                      </tr>
                      <tr>
                        <td className="py-3 px-4 pl-8 text-gray-600">Total Sugars (g)</td>
                        <td className="py-3 px-4 font-mono">{product.nutrition.totalSugarsG}</td>
                        {product.nutritionPerServing && (
                          <td className="py-3 px-4 font-mono">{product.nutritionPerServing.totalSugarsG}</td>
                        )}
                      </tr>
                      <tr>
                        <td className="py-3 px-4 pl-8 text-gray-600">Added Sugar (g)</td>
                        <td className="py-3 px-4 font-mono font-semibold">{product.nutrition.addedSugarsG}</td>
                        {product.nutritionPerServing && (
                          <td className="py-3 px-4 font-mono">{product.nutritionPerServing.addedSugarsG}</td>
                        )}
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-medium">Dietary Fibre (g)</td>
                        <td className="py-3 px-4 font-mono font-semibold">{product.nutrition.dietaryFibreG}</td>
                        {product.nutritionPerServing && (
                          <td className="py-3 px-4 font-mono">{product.nutritionPerServing.dietaryFibreG}</td>
                        )}
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-medium">Total Fat (g)</td>
                        <td className="py-3 px-4 font-mono font-semibold">{product.nutrition.totalFatG}</td>
                        {product.nutritionPerServing && (
                          <td className="py-3 px-4 font-mono">{product.nutritionPerServing.totalFatG}</td>
                        )}
                      </tr>
                      <tr>
                        <td className="py-3 px-4 pl-8 text-gray-600">Saturated Fat (g)</td>
                        <td className="py-3 px-4 font-mono">{product.nutrition.saturatedFatG}</td>
                        {product.nutritionPerServing && (
                          <td className="py-3 px-4 font-mono">{product.nutritionPerServing.saturatedFatG}</td>
                        )}
                      </tr>
                      <tr>
                        <td className="py-3 px-4 pl-8 text-gray-600">Trans Fat (g)</td>
                        <td className="py-3 px-4 font-mono">{product.nutrition.transFatG}</td>
                        {product.nutritionPerServing && (
                          <td className="py-3 px-4 font-mono">{product.nutritionPerServing.transFatG}</td>
                        )}
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-medium">Cholesterol (mg)</td>
                        <td className="py-3 px-4 font-mono">{product.nutrition.cholesterolMg}</td>
                        {product.nutritionPerServing && (
                          <td className="py-3 px-4 font-mono">{product.nutritionPerServing.cholesterolMg}</td>
                        )}
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-medium">Sodium (mg)</td>
                        <td className="py-3 px-4 font-mono font-semibold">{product.nutrition.sodiumMg}</td>
                        {product.nutritionPerServing && (
                          <td className="py-3 px-4 font-mono">{product.nutritionPerServing.sodiumMg}</td>
                        )}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'preparation' && product.preparation && (
              <div className="space-y-4">
                <h3 className="font-serif text-lg font-bold text-aubergine-950 mb-3">
                  How to Prepare
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {product.preparation.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-5 bg-ivory-100 rounded-2xl border border-ivory-300 space-y-2"
                    >
                      <span className="w-8 h-8 rounded-full bg-aubergine-950 text-ivory-50 flex items-center justify-center text-xs font-bold">
                        {idx + 1}
                      </span>
                      <p className="text-xs text-aubergine-900 leading-relaxed font-medium">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'details' && (
              <div className="space-y-4 text-xs text-aubergine-900">
                <h3 className="font-serif text-lg font-bold text-aubergine-950 mb-3">
                  Verified Manufacturing & Statutory Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-ivory-50 p-6 rounded-2xl border border-ivory-200">
                  <div className="space-y-2">
                    <span className="font-bold text-aubergine-950 block">Manufactured by:</span>
                    <p className="leading-relaxed">{product.manufacturer}</p>
                    <span className="font-mono text-elan-blue font-bold block">
                      FSSAI Lic No: {product.fssaiNumber}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <span className="font-bold text-aubergine-950 block">Marketed & Sold by:</span>
                    <p className="leading-relaxed">{product.marketingBy}</p>
                    <span className="font-mono text-elan-blue font-bold block">
                      FSSAI Lic No: {product.marketingFssai}
                    </span>
                    <p className="pt-2 font-medium">
                      Customer Care: <span className="font-mono">{product.customerCare}</span>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Related Products Section */}
          {relatedProducts.length > 0 && (
            <div className="mt-20">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-aubergine-950 text-center mb-10">
                You May Also Love
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {relatedProducts.map((rel) => (
                  <ProductCard key={rel.id} product={rel} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = PRODUCTS.map((p) => ({
    params: { slug: p.slug },
  }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = params?.slug as string;
  const product = getProductBySlug(slug);

  if (!product) {
    return { notFound: true };
  }

  const relatedProducts = PRODUCTS.filter((p) => p.slug !== slug).slice(0, 3);

  return {
    props: {
      product,
      relatedProducts,
    },
  };
};
