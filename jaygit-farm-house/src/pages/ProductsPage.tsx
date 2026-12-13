import { ArrowRight, CheckCircle2, Info, Package, X } from 'lucide-react';
import React, { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { apiFetch, ProductItem, useApp } from '../context/AppContext';
import { DEMO_IMAGES, SPICE_WORKFLOW_STAGES } from '../data/siteConfig';

export function ProductsPage() {
  const { catalog } = useApp();
  const [selectedCat, setSelectedCat] = useState('All');
  const [inquiryProduct, setInquiryProduct] = useState<ProductItem | null>(null);
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', message: '' });
  const [sending, setSending] = useState(false);
  const [doneMsg, setDoneMsg] = useState('');
  const [errMsg, setErrMsg] = useState('');

  const categories = ['All', 'Spices', 'Spice Blends', 'Orchard Produce', 'Fresh Produce', 'Dairy'];
  const items =
    selectedCat === 'All'
      ? catalog.products
      : catalog.products.filter((p) => p.category === selectedCat);

  const submitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryProduct) return;
    setSending(true);
    setErrMsg('');
    try {
      const res = await apiFetch<{ message: string }>('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify({
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          inquiryType: `Product Inquiry: ${inquiryProduct.name}`,
          message: form.message,
        }),
      });
      setDoneMsg(res.message);
      setForm({ fullName: '', email: '', phone: '', message: '' });
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : 'Unable to send inquiry.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-14 border-b border-[#183D2B]/12 dark:border-[#F7F2E8]/12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
            Farm Pantry & Spice Manufacturing Catalog
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-6xl font-semibold text-[#183D2B] dark:text-[#F7F2E8] text-balance">
            From Our Soil to Your Home
          </h1>
          <p className="mt-4 text-base text-[#252B25]/80 dark:text-[#F4EDE0]/80 leading-relaxed">
            Explore our small-batch countryside spices, traditional Maharashtrian blends, seasonal orchard mangoes, fresh farm vegetables, and dairy specialties. Available for inquiry during farm visits.
          </p>
          <div className="mt-5 p-4 rounded-xl bg-[#EFE8DA] dark:bg-[#183124] border border-[#183D2B]/10 dark:border-[#F7F2E8]/10 flex items-start gap-2.5 text-xs text-[#252B25]/80 dark:text-[#F4EDE0]/80">
            <Info className="w-4 h-4 text-[#C49A6C] shrink-0 mt-0.5" />
            <p>
              <strong>Demonstration Catalog Notice:</strong> Products and prices below are sample showcase items without online checkout. We do not display unverified organic certifications, food safety licenses, or medical/nutritional claims.
            </p>
          </div>
        </div>
        <div className="lg:col-span-6 rounded-2xl overflow-hidden aspect-[4/3] shadow-lg">
          <SafeImage
            src={DEMO_IMAGES.organicSpices}
            alt="Wooden bowls of golden turmeric, red chilli, cumin, coriander, and ripe orchard mangoes"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Spice Production Workflow */}
      <section className="py-14 border-b border-[#183D2B]/12 dark:border-[#F7F2E8]/12">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
          Crafted in Small Batches
        </p>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
          Spice Production Workflow
        </h2>

        <ol className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {SPICE_WORKFLOW_STAGES.map((st, idx) => (
            <li
              key={st.step}
              className="relative p-5 rounded-xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-num text-xs font-semibold text-[#C49A6C] dark:text-[#D4AF67]">
                  {st.step}
                </span>
                {idx < SPICE_WORKFLOW_STAGES.length - 1 && (
                  <ArrowRight className="hidden lg:block w-3.5 h-3.5 text-[#789461]" aria-hidden="true" />
                )}
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                {st.title}
              </h3>
              <p className="mt-1.5 text-xs text-[#252B25]/75 dark:text-[#F4EDE0]/75 leading-relaxed">
                {st.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Filter & Product Catalog Grid */}
      <section className="pt-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
            Sample Product Showcase
          </h2>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter product categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
                  selectedCat === cat
                    ? 'bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]'
                    : 'bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {items.map((product) => (
            <article
              key={product.id}
              className="rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <SafeImage src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#789461] dark:text-[#D4AF67]">
                    {product.category} <span aria-hidden="true">·</span> {product.sample_price_label}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#252B25]/80 dark:text-[#F4EDE0]/80 leading-relaxed">
                    {product.description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#183D2B]/8 dark:border-[#F7F2E8]/8 space-y-1 text-xs text-[#252B25]/70 dark:text-[#F4EDE0]/70">
                    <p className="flex items-center gap-1.5">
                      <Package className="w-3.5 h-3.5 text-[#C49A6C] shrink-0" />
                      <span>{product.sample_packaging}</span>
                    </p>
                    <p>Process: {product.process_note}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setDoneMsg('');
                    setErrMsg('');
                    setInquiryProduct(product);
                  }}
                  className="mt-6 w-full px-4 py-2.5 text-xs font-semibold rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] hover:opacity-90 transition-opacity"
                >
                  Product Inquiry
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Product Inquiry Modal */}
      {inquiryProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="prod-inq-title"
          className="fixed inset-0 z-[80] bg-black/65 flex items-center justify-center p-4"
          onClick={() => setInquiryProduct(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] p-6 sm:p-8 shadow-2xl border border-[#183D2B]/15 dark:border-[#F7F2E8]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#789461] dark:text-[#D4AF67]">Catalog Product Inquiry</p>
                <h2 id="prod-inq-title" className="font-display text-2xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                  {inquiryProduct.name}
                </h2>
              </div>
              <button type="button" onClick={() => setInquiryProduct(null)} aria-label="Close inquiry modal" className="p-1.5">
                <X className="w-5 h-5" />
              </button>
            </div>

            {doneMsg ? (
              <div className="mt-5 p-4 rounded-xl bg-[#EFE8DA] dark:bg-[#214633] text-sm space-y-3">
                <div className="flex items-center gap-2 font-semibold text-[#183D2B] dark:text-[#D4AF67]">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Inquiry Recorded</span>
                </div>
                <p>{doneMsg}</p>
                <button
                  type="button"
                  onClick={() => setInquiryProduct(null)}
                  className="px-4 py-2 text-xs font-semibold rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={submitInquiry} className="mt-5 space-y-4">
                {errMsg && <p className="p-3 rounded-lg bg-red-50 text-red-700 text-xs">{errMsg}</p>}
                <div>
                  <label htmlFor="prod-name" className="block text-xs font-semibold mb-1">Full Name</label>
                  <input
                    id="prod-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm((s) => ({ ...s, fullName: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="prod-email" className="block text-xs font-semibold mb-1">Email</label>
                  <input
                    id="prod-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="prod-msg" className="block text-xs font-semibold mb-1">Quantity & Notes</label>
                  <textarea
                    id="prod-msg"
                    rows={3}
                    required
                    minLength={10}
                    value={form.message}
                    onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
                    placeholder="Ask about seasonal availability, gift packs, or farm-gate pickup..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setInquiryProduct(null)} className="px-4 py-2 text-sm rounded-md border border-[#183D2B]/20">
                    Cancel
                  </button>
                  <button type="submit" disabled={sending} className="px-5 py-2 text-sm font-semibold rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]">
                    {sending ? 'Sending...' : 'Send Inquiry'}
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
