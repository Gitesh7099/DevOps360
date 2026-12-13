import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { DEMO_IMAGES } from '../data/siteConfig';

const ABOUT_SECTIONS = [
  {
    num: '01',
    title: 'Our Vision',
    body: 'To nurture a welcoming countryside destination where urban families, students, and nature lovers experience the dignity of agriculture, clean rural air, and restorative hospitality.',
  },
  {
    num: '02',
    title: 'Our Mission',
    body: 'To bring together thoughtful farming practices, wholesome seasonal cuisine, comfortable stays, and meaningful celebrations while keeping guests genuinely connected to living land.',
  },
  {
    num: '03',
    title: 'Our Farming Philosophy',
    body: 'Respecting seasonal calendars, caring for living soil through composting and mulching, and sharing transparent, hands-on agricultural stories with every visitor.',
  },
  {
    num: '04',
    title: 'Sustainability & Water Care',
    body: 'Using farm water reservoirs, rainwater conservation, drip irrigation, and shade-giving native orchards to keep the land thriving across summer, monsoon, and winter.',
  },
  {
    num: '05',
    title: 'Rural Hospitality',
    body: 'Warm, unhurried countryside service rooted in Maharashtra’s tradition of welcoming guests with fresh garden meals, shaded verandas, and calm evening gatherings.',
  },
  {
    num: '06',
    title: 'Agricultural Education',
    body: 'Offering structured, safe, supervised learning tours for schools, colleges, and curious families to see how everyday foods and spices travel from seed to kitchen.',
  },
];

export function AboutPage() {
  return (
    <div className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-16 border-b border-[#183D2B]/12 dark:border-[#F7F2E8]/12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
            Our Story · Sample Concept Overview
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-6xl font-semibold text-[#183D2B] dark:text-[#F7F2E8] text-balance">
            Rooted in Nature. Growing Memories.
          </h1>
          <div className="mt-5 space-y-4 text-base text-[#252B25]/85 dark:text-[#F4EDE0]/85 leading-relaxed">
            <p>
              JAYGIT Farm House was envisioned as a place where people could reconnect with nature and discover the beauty of agricultural life. Our concept brings together traditional farming, sustainable practices, comfortable hospitality and memorable countryside experiences.
            </p>
            <p>
              From exploring crop fields and mango orchards to enjoying freshly prepared meals and peaceful evenings, JAYGIT Farm House celebrates the connection between people, agriculture and nature.
            </p>
          </div>
          <p className="mt-4 text-xs text-[#252B25]/60 dark:text-[#F4EDE0]/60">
            Note: Illustrative imagery and sample brand story are displayed for this trial version until official operational details are published.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] text-sm font-semibold"
            >
              <span>Plan Your Visit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-md border border-[#183D2B]/25 dark:border-[#F7F2E8]/25 text-sm font-semibold"
            >
              Contact Us
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="col-span-2 rounded-2xl overflow-hidden aspect-[16/9]">
            <SafeImage src={DEMO_IMAGES.fieldsSunrise} alt="Terraced Maharashtra farmland at sunrise" className="w-full h-full object-cover" />
          </div>
          <div className="rounded-2xl overflow-hidden aspect-[4/3]">
            <SafeImage src={DEMO_IMAGES.cottageStay} alt="Countryside cottage veranda" className="w-full h-full object-cover" />
          </div>
          <div className="rounded-2xl overflow-hidden aspect-[4/3]">
            <SafeImage src={DEMO_IMAGES.organicSpices} alt="Artisan farm spices and mangoes" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {ABOUT_SECTIONS.map((sec) => (
          <section
            key={sec.num}
            className="p-7 rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12"
          >
            <span className="font-mono-num text-xs font-semibold text-[#C49A6C] dark:text-[#D4AF67]">
              {sec.num}.
            </span>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
              {sec.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#252B25]/80 dark:text-[#F4EDE0]/80">
              {sec.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
