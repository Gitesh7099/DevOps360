import { Info, UtensilsCrossed } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { DEMO_IMAGES, DINING_MENU } from '../data/siteConfig';

export function DiningPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', ...DINING_MENU.map((m) => m.category)];

  const visibleMenus =
    selectedCategory === 'All'
      ? DINING_MENU
      : DINING_MENU.filter((m) => m.category === selectedCategory);

  return (
    <div className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-14 border-b border-[#183D2B]/12 dark:border-[#F7F2E8]/12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
            Farm-to-Table Garden Pavilion
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-6xl font-semibold text-[#183D2B] dark:text-[#F7F2E8] text-balance">
            Fresh from Our Farm, Served with Love
          </h1>
          <p className="mt-4 text-base text-[#252B25]/80 dark:text-[#F4EDE0]/80 leading-relaxed">
            Unhurried countryside dining inspired by traditional Maharashtrian and Indian home recipes—served warm on brass platters overlooking flowering gardens and quiet crop terraces.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              to="/book?type=day_picnic"
              className="px-6 py-3 rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Reserve a Dining Experience
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6 rounded-2xl overflow-hidden aspect-[4/3] shadow-lg">
          <SafeImage
            src={DEMO_IMAGES.farmThali}
            alt="Traditional Maharashtrian vegetarian brass thali served in open-air garden pavilion"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Sourcing & Dietary Transparency Notice */}
      <div className="mt-8 p-5 rounded-xl bg-[#EFE8DA] dark:bg-[#183124] border border-[#183D2B]/10 dark:border-[#F7F2E8]/10 flex items-start gap-3 text-xs sm:text-sm text-[#252B25]/80 dark:text-[#F4EDE0]/80">
        <Info className="w-5 h-5 text-[#C49A6C] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <p>
            <strong>Sample Menu & Honest Sourcing Note:</strong> Dishes shown below are sample demonstration menus. Seasonal farm-grown vegetables and spices are paired with trusted regional pantry staples; we do not claim every ingredient is certified organic or grown exclusively on-site.
          </p>
          <p>
            <strong>Dietary & Allergy Placeholder:</strong> Guests may request Jain, mild-spice, dairy-free, or nut-free adjustments while submitting a booking request. Exact allergen charts will be updated by JAYGIT Farm House management prior to opening.
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter dining menu categories">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
              selectedCategory === cat
                ? 'bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]'
                : 'bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 hover:border-[#789461]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Sections */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7">
        {visibleMenus.map((section) => (
          <section
            key={section.category}
            className="rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 p-6 sm:p-7"
          >
            <div className="flex items-center gap-2.5 pb-4 border-b border-[#183D2B]/10 dark:border-[#F7F2E8]/10">
              <UtensilsCrossed className="w-4 h-4 text-[#C49A6C]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                {section.category}
              </h2>
            </div>

            <ul className="mt-5 space-y-5">
              {section.items.map((item) => (
                <li key={item.name}>
                  <h3 className="font-semibold text-base text-[#183D2B] dark:text-[#F7F2E8]">{item.name}</h3>
                  <p className="mt-1 text-sm text-[#252B25]/75 dark:text-[#F4EDE0]/75 leading-relaxed">
                    {item.desc}
                  </p>
                  <p className="mt-1 text-xs text-[#789461] dark:text-[#D4AF67]">{item.note}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
