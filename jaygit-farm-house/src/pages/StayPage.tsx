import { ArrowRight, Check, Users, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { AccommodationItem, useApp } from '../context/AppContext';

export function StayPage() {
  const { catalog, t } = useApp();
  const [filter, setFilter] = useState<'all' | 'stay' | 'camping'>('all');
  const [activeAcc, setActiveAcc] = useState<AccommodationItem | null>(null);

  const items = catalog.accommodations.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'camping') return item.price_unit === 'person';
    return item.price_unit === 'night';
  });

  return (
    <div className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#183D2B]/12 dark:border-[#F7F2E8]/12">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
            Stay & Lakeside Camping · Sample Information
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-6xl font-semibold text-[#183D2B] dark:text-[#F7F2E8] text-balance">
            Rest Amid Mango Groves & Quiet Waters
          </h1>
          <p className="mt-3 text-base text-[#252B25]/75 dark:text-[#F4EDE0]/75 max-w-2xl">
            From classic stone farmhouse rooms to lakeside canvas tents under starry skies. All categories, amenities, and tariffs below are sample demonstration figures.
          </p>
        </div>

        <div className="flex items-center gap-1.5" role="group" aria-label="Filter accommodation category">
          {[
            { id: 'all', label: 'All Stays' },
            { id: 'stay', label: 'Rooms & Cottages' },
            { id: 'camping', label: 'Lakeside Camping' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as 'all' | 'stay' | 'camping')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]'
                  : 'bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div id="camping" className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {items.map((acc) => {
          const bookingType = acc.price_unit === 'person' ? 'camping' : 'farmhouse_stay';
          return (
            <article
              key={acc.id}
              className="rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={acc.image_url}
                  alt={acc.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#789461] dark:text-[#D4AF67] font-medium">
                    {acc.category} <span aria-hidden="true">·</span> {acc.capacity_label}
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                    {acc.name}
                  </h2>
                  <p className="mt-2 text-sm text-[#252B25]/75 dark:text-[#F4EDE0]/75 leading-relaxed">
                    {acc.short_description}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-[#252B25]/80 dark:text-[#F4EDE0]/80">
                    {acc.amenities.slice(0, 4).map((am) => (
                      <li key={am} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#789461] dark:text-[#D4AF67] shrink-0" aria-hidden="true" />
                        <span>{am}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-[#183D2B]/10 dark:border-[#F7F2E8]/10">
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <span className="font-mono-num text-xl font-semibold text-[#183D2B] dark:text-[#D4AF67]">
                        ₹{acc.sample_price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-[#252B25]/65 dark:text-[#F4EDE0]/65">
                        {' '}
                        / {acc.price_unit} (sample)
                      </span>
                    </div>
                    <span className="text-xs text-[#789461] dark:text-[#F4EDE0]/70">
                      {acc.isAvailable ? `${acc.available_units} demo units` : 'Unavailable'}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveAcc(acc)}
                      className="flex-1 px-4 py-2.5 text-xs font-semibold rounded-md border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 hover:border-[#D4AF67] transition-colors"
                    >
                      {t.common.viewDetails}
                    </button>
                    <Link
                      to={`/book?type=${bookingType}&acc=${acc.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-1 px-4 py-2.5 text-xs font-semibold rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] hover:opacity-90 transition-opacity"
                    >
                      <span>{t.common.bookNow}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Detailed Accommodation Modal */}
      {activeAcc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="acc-detail-title"
          className="fixed inset-0 z-[80] bg-black/65 flex items-center justify-center p-4"
          onClick={() => setActiveAcc(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] overflow-hidden shadow-2xl border border-[#183D2B]/15 dark:border-[#F7F2E8]/15 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9]">
              <SafeImage src={activeAcc.image_url} alt={activeAcc.name} className="w-full h-full object-cover" />
              <button
                type="button"
                aria-label="Close accommodation details"
                onClick={() => setActiveAcc(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#183D2B]/85 text-[#F7F2E8] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-[#789461] dark:text-[#D4AF67]">
                {activeAcc.category} · Sample Demonstration Category
              </p>
              <h2 id="acc-detail-title" className="mt-1 font-display text-3xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                {activeAcc.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#252B25]/80 dark:text-[#F4EDE0]/80">
                {activeAcc.full_description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-6 py-4 border-y border-[#183D2B]/10 dark:border-[#F7F2E8]/10 text-sm">
                <span className="inline-flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#C49A6C]" />
                  <span>{activeAcc.capacity_label}</span>
                </span>
                <span className="font-mono-num font-semibold text-[#183D2B] dark:text-[#D4AF67]">
                  Sample ₹{activeAcc.sample_price.toLocaleString('en-IN')} / {activeAcc.price_unit}
                </span>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#183D2B]/70 dark:text-[#D4AF67]">
                  Sample Amenities Included
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2.5 text-sm">
                  {activeAcc.amenities.map((am) => (
                    <div key={am} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#789461] dark:text-[#D4AF67]" />
                      <span>{am}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveAcc(null)}
                  className="px-5 py-2.5 text-sm rounded-md border border-[#183D2B]/20 dark:border-[#F7F2E8]/20"
                >
                  Close
                </button>
                <Link
                  to={`/book?type=${activeAcc.price_unit === 'person' ? 'camping' : 'farmhouse_stay'}&acc=${activeAcc.slug}`}
                  className="px-6 py-2.5 text-sm font-semibold rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]"
                >
                  Request Demo Booking
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
