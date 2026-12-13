import { CalendarCheck, Check, Clock } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildPerfectDayItinerary, InterestKey } from '../../shared/bookingPricing';
import { useApp } from '../context/AppContext';

const INTEREST_OPTIONS: Array<{ id: InterestKey; label: string }> = [
  { id: 'agriculture', label: 'Agricultural Farm Tour' },
  { id: 'dairy', label: 'Dairy Farm Visit' },
  { id: 'orchard', label: 'Mango Garden Walk' },
  { id: 'spices', label: 'Spice Craft Workshop' },
  { id: 'dining', label: 'Farm-to-Table Dining' },
  { id: 'music', label: 'Guitar & Campfire' },
  { id: 'camping', label: 'Lakeside Camping' },
  { id: 'relaxation', label: 'Garden Relaxation' },
];

export function PerfectDayPlanner() {
  const { t } = useApp();
  const [selected, setSelected] = useState<InterestKey[]>(['agriculture', 'dairy', 'orchard', 'dining', 'music']);

  const toggleInterest = (id: InterestKey) => {
    setSelected((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((item) => item !== id) : prev) : [...prev, id]
    );
  };

  const itinerary = useMemo(() => buildPerfectDayItinerary(selected), [selected]);

  return (
    <section id="plan-your-day" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
            Interactive Itinerary Builder
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#183D2B] dark:text-[#F7F2E8] text-balance">
            {t.sections.plannerHeading}
          </h2>
          <p className="mt-3 text-base text-[#252B25]/75 dark:text-[#F4EDE0]/75 leading-relaxed">
            {t.sections.plannerSub}
          </p>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#183D2B]/70 dark:text-[#D4AF67] mb-3">
              Choose Your Interests
            </p>
            <div className="flex flex-wrap gap-2">
              {INTEREST_OPTIONS.map((opt) => {
                const active = selected.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleInterest(opt.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm rounded-lg border transition-colors ${
                      active
                        ? 'bg-[#183D2B] text-[#F7F2E8] border-[#183D2B] dark:bg-[#D4AF67] dark:text-[#183D2B] dark:border-[#D4AF67] font-semibold'
                        : 'bg-[#FFFFFF] dark:bg-[#183124] text-[#252B25] dark:text-[#F4EDE0] border-[#183D2B]/15 dark:border-[#F7F2E8]/15 hover:border-[#789461]'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8">
            <Link
              to="/book?type=day_picnic"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              <span>Book This Countryside Day</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#183D2B]/10 dark:border-[#F7F2E8]/10">
            <h3 className="font-display text-2xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
              Suggested Farm Visit Schedule
            </h3>
            <span className="text-xs text-[#252B25]/60 dark:text-[#F4EDE0]/60">Sample Day Flow</span>
          </div>

          <ol className="mt-6 space-y-5">
            {itinerary.map((slot) => (
              <li
                key={`${slot.time}-${slot.title}`}
                className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-5 pb-5 border-b last:border-b-0 last:pb-0 border-[#183D2B]/8 dark:border-[#F7F2E8]/8"
              >
                <div className="sm:w-28 shrink-0 flex items-center gap-1.5 text-sm font-mono-num font-semibold text-[#183D2B] dark:text-[#D4AF67]">
                  <Clock className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
                  <span>{slot.time}</span>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h4 className="font-display text-xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                      {slot.title}
                    </h4>
                    <span className="text-xs text-[#789461] dark:text-[#D4AF67]/80">· {slot.tag}</span>
                  </div>
                  <p className="mt-1 text-sm text-[#252B25]/75 dark:text-[#F4EDE0]/75 leading-relaxed">
                    {slot.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
