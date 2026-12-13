import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import React, { useState } from 'react';
import { apiFetch } from '../context/AppContext';
import { SITE_INFO } from '../data/siteConfig';

const INQUIRY_TYPES = [
  'Farmhouse Stay & Camping',
  'Wedding & Celebrations',
  'School / College Educational Tour',
  'Organic Spices & Produce',
  'Corporate Outing / Family Gathering',
  'General Inquiry',
];

export function ContactPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    inquiryType: INQUIRY_TYPES[0],
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const res = await apiFetch<{ message: string }>('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setSuccessMsg(res.message);
      setForm({ fullName: '', email: '', phone: '', inquiryType: INQUIRY_TYPES[0], message: '' });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit inquiry.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="pb-10 border-b border-[#183D2B]/12 dark:border-[#F7F2E8]/12">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
          Demonstration Contact Information
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-6xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
          Connect with JAYGIT Farm House
        </h1>
        <p className="mt-3 text-base text-[#252B25]/75 dark:text-[#F4EDE0]/75 max-w-2xl">
          Send a demonstration inquiry about countryside stays, educational farm visits, weddings, or artisan spices. All contact details displayed below are sample placeholder details.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Sample Contact Details + Location Placeholder */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-7 rounded-2xl bg-[#183D2B] text-[#F7F2E8] space-y-5">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#D4AF67]">Sample Reception Details</p>
              <h2 className="mt-1 font-display text-3xl font-semibold">{SITE_INFO.brandName}</h2>
            </div>

            <div className="space-y-4 text-sm text-[#F7F2E8]/85">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D4AF67] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Sample Location</p>
                  <p className="text-[#F7F2E8]/75">{SITE_INFO.sampleLocation}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#D4AF67] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Sample Email</p>
                  <p className="text-[#F7F2E8]/75">{SITE_INFO.sampleEmail}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#D4AF67] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Sample Phone</p>
                  <p className="text-[#F7F2E8]/75">{SITE_INFO.samplePhone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#D4AF67] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Sample Reception Hours</p>
                  <p className="text-[#F7F2E8]/75">{SITE_INFO.sampleHours}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#F7F2E8]/15">
              <p className="text-xs text-[#D4AF67] font-semibold">Social Channels (Placeholders)</p>
              <div className="mt-2.5 flex flex-wrap gap-3 text-xs text-[#F7F2E8]/80">
                <span className="px-3 py-1.5 rounded border border-[#F7F2E8]/20">WhatsApp · Pending Launch</span>
                <span className="px-3 py-1.5 rounded border border-[#F7F2E8]/20">Instagram · Pending Launch</span>
                <span className="px-3 py-1.5 rounded border border-[#F7F2E8]/20">Facebook · Pending Launch</span>
              </div>
            </div>
          </div>

          {/* Illustrated Location Map Placeholder */}
          <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#789461] dark:text-[#D4AF67]">
              Location Map Placeholder
            </p>
            <div className="mt-3 rounded-xl overflow-hidden bg-[#E7DEC9] dark:bg-[#14291E] aspect-[16/9] flex flex-col items-center justify-center p-6 text-center relative">
              <svg viewBox="0 0 320 180" className="absolute inset-0 w-full h-full opacity-35" aria-hidden="true">
                <path d="M0 120 Q90 80 180 110 T320 90" stroke="#789461" strokeWidth="6" fill="none" />
                <path d="M40 0 Q110 90 190 180" stroke="#C49A6C" strokeWidth="4" strokeDasharray="6 6" fill="none" />
                <circle cx="160" cy="95" r="26" fill="#789461" fillOpacity="0.3" />
              </svg>
              <MapPin className="w-8 h-8 text-[#183D2B] dark:text-[#D4AF67] relative z-10" />
              <p className="mt-2 font-display text-xl font-semibold text-[#183D2B] dark:text-[#F7F2E8] relative z-10">
                Countryside, Maharashtra, India
              </p>
              <p className="mt-1 text-xs text-[#252B25]/70 dark:text-[#F4EDE0]/70 max-w-xs relative z-10">
                Exact road directions and interactive coordinates will be embedded once the official address is finalized.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Inquiry Form */}
        <div className="lg:col-span-7 rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 p-7 sm:p-9">
          <h2 className="font-display text-3xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
            Send a Demonstration Inquiry
          </h2>
          <p className="mt-1.5 text-sm text-[#252B25]/75 dark:text-[#F4EDE0]/75">
            Messages submitted here are persisted to SQLite and visible inside the protected Administrator Dashboard.
          </p>

          {successMsg && (
            <div className="mt-6 p-4 rounded-xl bg-[#EFE8DA] dark:bg-[#214633] border border-[#789461]/40 flex items-start gap-3 text-sm">
              <CheckCircle2 className="w-5 h-5 text-[#183D2B] dark:text-[#D4AF67] shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="mt-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 text-sm">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold mb-1.5">
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm((s) => ({ ...s, fullName: e.target.value }))}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent focus:border-[#183D2B] dark:focus:border-[#D4AF67] outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold mb-1.5">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent focus:border-[#183D2B] dark:focus:border-[#D4AF67] outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-phone" className="block text-xs font-semibold mb-1.5">
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm((s) => ({ ...s, phone: e.target.value }))}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-3 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent focus:border-[#183D2B] dark:focus:border-[#D4AF67] outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-type" className="block text-xs font-semibold mb-1.5">
                  Inquiry Type
                </label>
                <select
                  id="contact-type"
                  value={form.inquiryType}
                  onChange={(e) => setForm((s) => ({ ...s, inquiryType: e.target.value }))}
                  className="w-full px-4 py-3 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-[#FFFFFF] dark:bg-[#183124] outline-none"
                >
                  {INQUIRY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold mb-1.5">
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                minLength={10}
                value={form.message}
                onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
                placeholder="Tell us about your preferred dates, group size, or questions..."
                className="w-full px-4 py-3 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent focus:border-[#183D2B] dark:focus:border-[#D4AF67] outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="px-7 py-3.5 text-sm font-semibold rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] hover:opacity-90 transition-opacity disabled:opacity-60"
            >
              {loading ? 'Submitting Inquiry...' : 'Submit Inquiry'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
