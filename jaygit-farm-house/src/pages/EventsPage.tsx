import { ArrowRight, Check, CheckCircle2, Heart, X } from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { apiFetch, EventPackageItem, useApp } from '../context/AppContext';
import { DEMO_IMAGES } from '../data/siteConfig';

export function EventsPage() {
  const { catalog, t } = useApp();
  const [quoteEvent, setQuoteEvent] = useState<EventPackageItem | null>(null);
  const [formState, setFormState] = useState({ fullName: '', email: '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteEvent) return;
    setSubmitting(true);
    setErrorMsg('');
    try {
      const res = await apiFetch<{ message: string }>('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify({
          fullName: formState.fullName,
          email: formState.email,
          phone: formState.phone,
          inquiryType: `Event Quote: ${quoteEvent.name}`,
          message: formState.message,
        }),
      });
      setSubmittedMsg(res.message);
      setFormState({ fullName: '', email: '', phone: '', message: '' });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to send quote request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Dedicated Romantic Wedding Spotlight */}
      <section className="rounded-3xl bg-[#183D2B] text-[#F7F2E8] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF67]">
            <Heart className="w-4 h-4" />
            <span>Garden Weddings & Timeless Gatherings</span>
          </div>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl font-semibold leading-[1.08] text-balance">
            Celebrate Beneath Orchard Canopies & Fairy Lights
          </h1>
          <p className="mt-4 text-base text-[#F7F2E8]/80 leading-relaxed">
            Host intimate weddings, engagement ceremonies, anniversaries, birthdays, corporate offsites, and family reunions framed by marigold garlands, warm countryside hospitality, and tranquil evening air.
          </p>
          <p className="mt-3 text-xs text-[#D4AF67]/90">
            Note: Sample guest capacity ranges and starting rates are illustrative placeholders and will be verified during official site visits.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/book?type=wedding"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#D4AF67] text-[#183D2B] text-sm font-semibold hover:bg-[#e1be79] transition-colors"
            >
              <span>Book Wedding Lawn (Demo)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#event-categories"
              className="px-6 py-3 rounded-md border border-[#F7F2E8]/40 text-sm font-semibold hover:bg-[#F7F2E8]/10 transition-colors"
            >
              View All 10 Event Categories
            </a>
          </div>
        </div>
        <div className="lg:col-span-6 min-h-[320px]">
          <SafeImage
            src={DEMO_IMAGES.weddingLawn}
            alt="Twilight garden wedding lawn with marigold arches and warm fairy lights"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* All 10 Event Categories */}
      <section id="event-categories" className="mt-16">
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
            Curated Outdoor Venues · Sample Packages
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
            Events, Weddings & Celebrations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {catalog.events.map((ev) => (
            <article
              key={ev.id}
              className="rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <SafeImage src={ev.image_url} alt={ev.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#789461] dark:text-[#D4AF67] font-medium">
                    {ev.sample_capacity} <span aria-hidden="true">·</span>{' '}
                    <span className="font-mono-num">Sample from ₹{ev.sample_price.toLocaleString('en-IN')}</span>
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                    {ev.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#252B25]/80 dark:text-[#F4EDE0]/80 leading-relaxed">
                    {ev.description}
                  </p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="font-semibold uppercase tracking-wider text-[#183D2B]/70 dark:text-[#D4AF67] mb-2">
                        Available Facilities
                      </p>
                      <ul className="space-y-1.5">
                        {ev.facilities.map((fac) => (
                          <li key={fac} className="flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-[#789461] dark:text-[#D4AF67] shrink-0" />
                            <span>{fac}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold uppercase tracking-wider text-[#183D2B]/70 dark:text-[#D4AF67] mb-2">
                        Customizations
                      </p>
                      <ul className="space-y-1.5">
                        {ev.customizations.map((cus) => (
                          <li key={cus} className="flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-[#C49A6C] shrink-0" />
                            <span>{cus}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#183D2B]/10 dark:border-[#F7F2E8]/10 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedMsg('');
                      setErrorMsg('');
                      setQuoteEvent(ev);
                    }}
                    className="flex-1 px-4 py-2.5 text-xs font-semibold rounded-md border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 hover:border-[#D4AF67] transition-colors"
                  >
                    {t.common.requestQuote}
                  </button>
                  <Link
                    to={`/book?type=${ev.booking_type}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] hover:opacity-90 transition-opacity"
                  >
                    <span>Book Event</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Request Quote Modal */}
      {quoteEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          className="fixed inset-0 z-[80] bg-black/65 flex items-center justify-center p-4"
          onClick={() => setQuoteEvent(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] p-6 sm:p-8 shadow-2xl border border-[#183D2B]/15 dark:border-[#F7F2E8]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#789461] dark:text-[#D4AF67]">Demonstration Event Quote</p>
                <h2 id="quote-modal-title" className="font-display text-2xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                  {quoteEvent.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setQuoteEvent(null)}
                aria-label="Close quote modal"
                className="p-1.5 rounded-md hover:bg-[#183D2B]/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submittedMsg ? (
              <div className="mt-6 p-5 rounded-xl bg-[#EFE8DA] dark:bg-[#214633] text-sm space-y-3">
                <div className="flex items-center gap-2 font-semibold text-[#183D2B] dark:text-[#D4AF67]">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Quote Inquiry Saved</span>
                </div>
                <p>{submittedMsg}</p>
                <button
                  type="button"
                  onClick={() => setQuoteEvent(null)}
                  className="px-4 py-2 text-xs font-semibold rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="mt-5 space-y-4">
                {errorMsg && (
                  <p className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 text-xs">
                    {errorMsg}
                  </p>
                )}
                <div>
                  <label htmlFor="quote-name" className="block text-xs font-semibold mb-1">Full Name</label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    value={formState.fullName}
                    onChange={(e) => setFormState((s) => ({ ...s, fullName: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="quote-email" className="block text-xs font-semibold mb-1">Email</label>
                    <input
                      id="quote-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-phone" className="block text-xs font-semibold mb-1">Phone</label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => setFormState((s) => ({ ...s, phone: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="quote-msg" className="block text-xs font-semibold mb-1">Event Date, Guest Count & Preferences</label>
                  <textarea
                    id="quote-msg"
                    rows={3}
                    required
                    minLength={10}
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    placeholder="Preferred date, estimated guests, floral decor, or catering notes..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setQuoteEvent(null)}
                    className="px-4 py-2 text-sm rounded-md border border-[#183D2B]/20 dark:border-[#F7F2E8]/20"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2 text-sm font-semibold rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] disabled:opacity-60"
                  >
                    {submitting ? 'Sending...' : 'Submit Quote Inquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
