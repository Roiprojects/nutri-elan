import React from 'react';
import { Heart, Sparkles, ShieldCheck, Leaf } from 'lucide-react';

export const IngredientHighlight: React.FC = () => {
  const highlights = [
    {
      title: 'Sprouted Heritage Ragi',
      subtitle: 'Finger Millet from Karnataka',
      description:
        'Sprouted to enhance bioavailability, our ragi provides natural calcium and easily digestible dietary fiber for growing toddlers.',
      badge: 'Bones & Teeth',
    },
    {
      title: 'Sun-Ripened Dates & Jaggery',
      subtitle: 'Ancient Natural Sweeteners',
      description:
        'Zero white refined sugar. We sweeten purely with luscious dates and iron-dense natural jaggery round for steady, crash-free energy.',
      badge: 'Zero Refined Sugar',
    },
    {
      title: 'Real Nuts & Roasted Seeds',
      subtitle: 'Almonds, Walnuts & Pumpkin Seeds',
      description:
        'Brain-fuelling healthy fats and natural proteins from California almonds, crunchy pumpkin seeds, and slow-roasted cashews.',
      badge: 'Healthy Brain Fats',
    },
    {
      title: 'Crispy Coconut & Murmura',
      subtitle: 'Pure Sunflower Oil & Spices',
      description:
        'Light, crunchy ragi murmura tossed with toasted fresh coconut slices, curry leaves, and a mild Khatta Meetha seasoning.',
      badge: 'No Maida Ever',
    },
  ];

  return (
    <section className="py-20 bg-white border-y border-ivory-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-champagne-600 block mb-2">
            Ingredient Integrity
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-aubergine-950">
            What goes into Nutri Elan is what sets us apart.
          </h2>
          <p className="mt-3 text-base text-aubergine-800/80">
            We believe children deserve genuine food made from identifiable kitchen ingredients, not industrial syrups or artificial enhancers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="bg-ivory-50 rounded-2xl p-6 border border-ivory-300/80 shadow-sm flex flex-col justify-between hover:border-champagne-400 transition-colors"
            >
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-elan-green bg-elan-green/10 px-2.5 py-1 rounded-full mb-4">
                  {item.badge}
                </span>
                <h3 className="font-serif text-lg font-bold text-aubergine-950 mb-1">
                  {item.title}
                </h3>
                <h4 className="text-xs font-medium text-champagne-600 mb-3">
                  {item.subtitle}
                </h4>
                <p className="text-sm text-aubergine-800/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
