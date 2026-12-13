import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Flame,
  Music,
  Sparkles,
  Star,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { InteractiveFarmMap } from '../components/InteractiveFarmMap';
import { PerfectDayPlanner } from '../components/PerfectDayPlanner';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import {
  DEMO_IMAGES,
  DEMO_TESTIMONIALS,
  EVENING_CALENDAR,
  FAQ_ITEMS,
  HERO_SLIDES,
  SEASONAL_EXPERIENCES,
} from '../data/siteConfig';

const WELCOME_PILLARS = [
  { num: '01', title: 'Nature & Relaxation', desc: 'Quiet mango canopies, misty terraces, and unhurried veranda mornings away from city bustle.' },
  { num: '02', title: 'Authentic Farm Experiences', desc: 'Guided walks through crop plots, irrigation ponds, dairy sheds, and spice drying yards.' },
  { num: '03', title: 'Comfortable Accommodation', desc: 'Classic stone farmhouse rooms, wooden nature cottages, and lakeside canvas glamping tents.' },
  { num: '04', title: 'Fresh Farm Food', desc: 'Traditional Maharashtrian thalis, millet bhakri, and warm masala chai in our garden pavilion.' },
  { num: '05', title: 'Family-Friendly Activities', desc: 'Safe, supervised outdoor learning and orchard walks designed for children, parents, and elders.' },
  { num: '06', title: 'Celebrations & Events', desc: 'Open-air wedding lawns, twilight floral decor, acoustic evenings, and private family reunions.' },
];

export function HomePage() {
  const { catalog, t } = useApp();
  const [slideIdx, setSlideIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [expFilter, setExpFilter] = useState<string>('All');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const activeSlide = HERO_SLIDES[slideIdx];
  const experienceCategories = ['All', 'Agriculture', 'Orchard', 'Evening', 'Culinary', 'Education'];
  const displayedExperiences =
    expFilter === 'All'
      ? catalog.experiences
      : catalog.experiences.filter((e) => e.category === expFilter);

  return (
    <div className="overflow-x-clip">
      {/* 1. Full-Screen Cinematic Hero Slideshow */}
      <section className="relative min-h-screen flex items-end sm:items-center bg-[#183D2B] text-[#F7F2E8] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <SafeImage
              src={activeSlide.image}
              alt={activeSlide.alt}
              loading="eager"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10291D]/92 via-[#153525]/58 to-[#122D20]/50" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:py-28">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#F2D28B]"
            >
              {t.hero.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-4 font-display text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.06] text-[#F7F2E8] text-balance"
            >
              {t.hero.heading}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 text-base sm:text-lg text-[#F7F2E8]/90 leading-relaxed max-w-2xl"
            >
              {t.hero.subheading}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/book"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#D4AF67] text-[#183D2B] font-semibold text-sm hover:bg-[#e1be79] transition-colors shadow-lg"
              >
                <span>{t.hero.bookExperience}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#experiences"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md border border-[#F7F2E8]/55 text-[#F7F2E8] hover:bg-[#F7F2E8]/12 font-semibold text-sm transition-colors"
              >
                <span>{t.hero.exploreFarm}</span>
              </a>
            </motion.div>
          </div>

          {/* Slideshow Caption & Controls */}
          <div className="mt-12 sm:mt-16 pt-6 border-t border-[#F7F2E8]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-display text-xl text-[#F7F2E8]">{activeSlide.caption}</p>
              <p className="text-xs sm:text-sm text-[#F7F2E8]/75">
                {activeSlide.subtitle} · Illustrative demo photography
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero showcase slides">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === slideIdx}
                    aria-label={`View slide: ${s.caption}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === slideIdx ? 'w-8 bg-[#D4AF67]' : 'w-2.5 bg-[#F7F2E8]/40 hover:bg-[#F7F2E8]/70'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Previous hero slide"
                onClick={() => setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                className="w-9 h-9 rounded-full border border-[#F7F2E8]/30 flex items-center justify-center hover:border-[#D4AF67] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next hero slide"
                onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                className="w-9 h-9 rounded-full border border-[#F7F2E8]/30 flex items-center justify-center hover:border-[#D4AF67] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Welcome to JAYGIT — Editorial Overlapping Imagery & 6 Feature Highlights */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3] border border-[#183D2B]/10 dark:border-[#F7F2E8]/10">
              <SafeImage
                src={DEMO_IMAGES.cottageStay}
                alt="Stone and teak countryside cottage surrounded by mango trees"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
            <div className="hidden sm:block w-56 lg:w-64 aspect-[4/3] rounded-xl overflow-hidden shadow-xl border-4 border-[#F7F2E8] dark:border-[#112219] -mt-20 ml-auto mr-4 relative z-10">
              <SafeImage
                src={DEMO_IMAGES.farmThali}
                alt="Traditional Maharashtrian brass thali served in garden pavilion"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
              {t.welcome.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#183D2B] dark:text-[#F7F2E8] text-balance">
              {t.welcome.heading}
            </h2>
            <p className="mt-5 text-base text-[#252B25]/80 dark:text-[#F4EDE0]/80 leading-relaxed">
              {t.welcome.body}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <span>{t.welcome.discoverStory}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/stay"
                className="text-sm font-semibold text-[#183D2B] dark:text-[#D4AF67] hover:underline underline-offset-4"
              >
                Explore Cottages & Camping →
              </Link>
            </div>
          </div>
        </div>

        {/* Six Countryside Pillars */}
        <div className="mt-16 pt-12 border-t border-[#183D2B]/10 dark:border-[#F7F2E8]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {WELCOME_PILLARS.map((item) => (
            <div key={item.num} className="space-y-2">
              <span className="font-mono-num text-xs font-semibold text-[#C49A6C] dark:text-[#D4AF67]">
                {item.num}.
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                {item.title}
              </h3>
              <p className="text-sm text-[#252B25]/75 dark:text-[#F4EDE0]/75 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Organic curved section divider */}
      <div className="w-full overflow-hidden leading-none text-[#EFE8DA] dark:text-[#152B1F]" aria-hidden="true">
        <svg viewBox="0 0 1440 60" className="w-full h-10 sm:h-14 fill-current" preserveAspectRatio="none">
          <path d="M0,36 C360,72 1080,0 1440,36 L1440,60 L0,60 Z" />
        </svg>
      </div>

      {/* 3. Explore Our 10 Experiences Gallery */}
      <section id="experiences" className="bg-[#EFE8DA] dark:bg-[#152B1F] py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
                Countryside Life & Learning
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#183D2B] dark:text-[#F7F2E8] text-balance">
                {t.sections.experiencesHeading}
              </h2>
              <p className="mt-3 text-base text-[#252B25]/75 dark:text-[#F4EDE0]/75 max-w-2xl">
                {t.sections.experiencesSub}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter farm experiences">
              {experienceCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setExpFilter(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    expFilter === cat
                      ? 'bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]'
                      : 'bg-[#FFFFFF]/80 dark:bg-[#1C3829] text-[#252B25] dark:text-[#F4EDE0] hover:bg-[#183D2B]/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedExperiences.map((exp, idx) => (
              <article
                key={exp.id}
                className={`group rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/10 dark:border-[#F7F2E8]/10 overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1 ${
                  idx === 0 && expFilter === 'All' ? 'lg:col-span-2' : ''
                }`}
              >
                <div className={`overflow-hidden ${idx === 0 && expFilter === 'All' ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
                  <SafeImage
                    src={exp.image_url}
                    alt={exp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#789461] dark:text-[#D4AF67] font-medium">
                      {exp.category} <span aria-hidden="true">·</span> {exp.duration_label}
                      {exp.sample_price > 0 && (
                        <>
                          {' '}
                          <span aria-hidden="true">·</span>{' '}
                          <span className="font-mono-num">Sample ₹{exp.sample_price}</span>
                        </>
                      )}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                      {exp.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#252B25]/75 dark:text-[#F4EDE0]/75 leading-relaxed">
                      {exp.short_description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#183D2B]/8 dark:border-[#F7F2E8]/8 flex items-center justify-between">
                    <Link
                      to={
                        exp.slug.includes('dining')
                          ? '/dining'
                          : exp.slug.includes('spice')
                            ? '/products'
                            : exp.slug.includes('camping')
                              ? '/stay'
                              : '/agriculture'
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#183D2B] dark:text-[#D4AF67] hover:underline"
                    >
                      <span>{t.common.exploreMore}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/book"
                      className="text-xs font-semibold text-[#789461] dark:text-[#F4EDE0]/80 hover:text-[#183D2B] dark:hover:text-[#D4AF67]"
                    >
                      {t.common.bookNow}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive 2D Isometric Farm Map */}
      <InteractiveFarmMap />

      {/* 5. Nightlife & Entertainment — Dark Forest Green with Warm Golden Lighting */}
      <section className="relative bg-[#132E20] text-[#F7F2E8] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Subtle animated fireflies */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {[
            { top: '14%', left: '12%', delay: '0s' },
            { top: '26%', left: '78%', delay: '1.2s' },
            { top: '62%', left: '20%', delay: '2.4s' },
            { top: '75%', left: '84%', delay: '0.8s' },
            { top: '42%', left: '50%', delay: '1.9s' },
          ].map((dot, idx) => (
            <span
              key={idx}
              style={{ top: dot.top, left: dot.left, animationDelay: dot.delay }}
              className="animate-firefly absolute w-2 h-2 rounded-full bg-[#D4AF67] blur-[1px]"
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AF67]">
                Evening Hospitality & Acoustic Nights
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#F7F2E8] text-balance">
                {t.sections.nightHeading}
              </h2>
              <p className="mt-4 text-base text-[#F7F2E8]/80 leading-relaxed">
                {t.sections.nightSub}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#F7F2E8]/85">
                <div className="flex items-start gap-3">
                  <Music className="w-5 h-5 text-[#D4AF67] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Acoustic Guitar & Live Music</p>
                    <p className="text-xs text-[#F7F2E8]/70 mt-0.5">Soft unplugged melodies without city noise.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Flame className="w-5 h-5 text-[#D4AF67] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Stone Campfire Evenings</p>
                    <p className="text-xs text-[#F7F2E8]/70 mt-0.5">Warm firepit gatherings beside the reservoir.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Star className="w-5 h-5 text-[#D4AF67] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Clear-Sky Stargazing</p>
                    <p className="text-xs text-[#F7F2E8]/70 mt-0.5">Unobstructed rural skies for families and campers.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-[#D4AF67] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Outdoor Lantern Dining</p>
                    <p className="text-xs text-[#F7F2E8]/70 mt-0.5">Freshly served evening meals & festive gatherings.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  to="/book?type=camping"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#D4AF67] text-[#183D2B] text-sm font-semibold hover:bg-[#e1be79] transition-colors"
                >
                  <span>Reserve an Evening Experience</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-2xl overflow-hidden border border-[#D4AF67]/25 shadow-2xl aspect-[16/10]">
                <SafeImage
                  src={DEMO_IMAGES.lakesideCamping}
                  alt="Lakeside glamping tents and glowing campfire with acoustic guitar under stars"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Sample Entertainment Schedule */}
              <div className="rounded-2xl bg-[#1A3E2C]/90 border border-[#D4AF67]/20 p-6">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#F7F2E8]/10">
                  <h3 className="font-display text-2xl font-semibold text-[#D4AF67]">
                    Sample Evening Calendar
                  </h3>
                  <span className="text-xs text-[#F7F2E8]/65">Demonstration Schedule</span>
                </div>
                <div className="mt-4 divide-y divide-[#F7F2E8]/10">
                  {EVENING_CALENDAR.map((ev) => (
                    <div key={ev.title} className="py-3.5 first:pt-0 last:pb-0">
                      <p className="text-xs text-[#D4AF67] font-medium">
                        {ev.day} <span aria-hidden="true">·</span> {ev.location}
                      </p>
                      <p className="mt-0.5 font-display text-lg font-semibold text-[#F7F2E8]">{ev.title}</p>
                      <p className="text-xs text-[#F7F2E8]/75 mt-0.5">{ev.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Plan Your Perfect Day Interactive Planner */}
      <PerfectDayPlanner />

      {/* 7. Seasonal Experiences */}
      <section className="bg-[#EFE8DA] dark:bg-[#152B1F] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
            Year-Round Rural Rhythms
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
            {t.sections.seasonalHeading}
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {SEASONAL_EXPERIENCES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/10 dark:border-[#F7F2E8]/10 overflow-hidden"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <SafeImage src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold text-[#C49A6C] dark:text-[#D4AF67]">{item.season}</p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#252B25]/75 dark:text-[#F4EDE0]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Clearly Labelled Sample Testimonials + FAQ */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sample Testimonials */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
              Illustrative Demo Reviews
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
              {t.sections.testimonialsHeading}
            </h2>
            <p className="mt-2 text-xs text-[#252B25]/65 dark:text-[#F4EDE0]/65">
              Fictional sample testimonials placed to demonstrate layout; ready to be replaced by genuine guest reviews upon launch.
            </p>

            <div className="mt-6 space-y-5">
              {DEMO_TESTIMONIALS.map((review) => (
                <blockquote
                  key={review.name}
                  className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/10 dark:border-[#F7F2E8]/10"
                >
                  <p className="text-sm italic leading-relaxed text-[#252B25]/85 dark:text-[#F4EDE0]/85">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <footer className="mt-4 pt-3 border-t border-[#183D2B]/8 dark:border-[#F7F2E8]/8">
                    <p className="font-display text-lg font-semibold text-[#183D2B] dark:text-[#D4AF67]">
                      {review.name}
                    </p>
                    <p className="text-xs text-[#252B25]/60 dark:text-[#F4EDE0]/60">{review.context}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Expandable FAQs */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
              Helpful Visit Information
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
              {t.sections.faqHeading}
            </h2>

            <div className="mt-6 divide-y divide-[#183D2B]/12 dark:divide-[#F7F2E8]/12 border-y border-[#183D2B]/12 dark:border-[#F7F2E8]/12">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="py-4">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left font-display text-xl font-semibold text-[#183D2B] dark:text-[#F7F2E8] hover:text-[#789461] dark:hover:text-[#D4AF67] transition-colors"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm leading-relaxed text-[#252B25]/80 dark:text-[#F4EDE0]/80 pr-6">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
