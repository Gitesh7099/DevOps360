import { ArrowRight, CheckCircle2, ShieldAlert, Sprout } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { AGRICULTURE_CONCEPTS, CROP_LIFECYCLE_STAGES, DEMO_IMAGES } from '../data/siteConfig';

const TOUR_PACKAGES = [
  {
    title: 'School Educational Tours',
    audience: 'Primary & High School Students',
    desc: 'Age-appropriate guided walks introducing seeds, composting, rainwater ponds, and farm-to-plate journeys.',
  },
  {
    title: 'College Educational Tours',
    audience: 'Agriculture, Hospitality & Botany Students',
    desc: 'Structured field briefings covering sustainable irrigation, dairy operations, and spice processing workflows.',
  },
  {
    title: 'Family Agricultural Experiences',
    audience: 'Parents, Children & Seniors',
    desc: 'Unhurried morning crop walks, orchard storytelling, and traditional Maharashtrian lunch together.',
  },
  {
    title: 'Group Farm Visits',
    audience: 'Community Clubs & Corporate Teams',
    desc: 'Half-day or full-day guided nature immersion blending soil learning with countryside hospitality.',
  },
];

export function AgriculturePage() {
  const [activeStage, setActiveStage] = useState(0);
  const current = CROP_LIFECYCLE_STAGES[activeStage];

  return (
    <div className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Intro Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16 border-b border-[#183D2B]/12 dark:border-[#F7F2E8]/12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
            Agricultural Education & Rural Learning
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-6xl font-semibold text-[#183D2B] dark:text-[#F7F2E8] text-balance">
            Understanding the Living Rhythm of Farming
          </h1>
          <p className="mt-4 text-base text-[#252B25]/80 dark:text-[#F4EDE0]/80 leading-relaxed">
            At JAYGIT Farm House, visitors step directly into real agricultural traditions—observing soil stewardship, rainwater conservation, orchard care, dairy routines, and traditional spice preparation guided by experienced hosts.
          </p>
          <div className="mt-6 p-4 rounded-xl bg-[#EFE8DA] dark:bg-[#183124] border border-[#183D2B]/10 dark:border-[#F7F2E8]/10 flex items-start gap-3 text-xs text-[#252B25]/80 dark:text-[#F4EDE0]/80">
            <ShieldAlert className="w-4 h-4 text-[#C49A6C] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Supervised Learning Policy:</strong> All farm tours, dairy visits, and water reservoir viewpoints are safely guided by staff. Visitors do not operate heavy agricultural machinery or enter restricted farm areas without supervision.
            </p>
          </div>
        </div>
        <div className="lg:col-span-6 rounded-2xl overflow-hidden aspect-[16/10] shadow-lg">
          <SafeImage
            src={DEMO_IMAGES.fieldsSunrise}
            alt="Terraced green crop fields and mango orchard in morning light"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Interactive Crop Lifecycle Timeline */}
      <section className="py-16 border-b border-[#183D2B]/12 dark:border-[#F7F2E8]/12">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
          Interactive Crop Lifecycle Timeline
        </p>
        <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
          From Living Soil to Harvest Pantry
        </h2>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5" role="tablist" aria-label="Crop lifecycle stages">
          {CROP_LIFECYCLE_STAGES.map((stage, idx) => {
            const isSelected = idx === activeStage;
            return (
              <button
                key={stage.step}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveStage(idx)}
                className={`p-4 rounded-xl text-left border transition-all ${
                  isSelected
                    ? 'bg-[#183D2B] text-[#F7F2E8] border-[#183D2B] dark:bg-[#D4AF67] dark:text-[#183D2B] dark:border-[#D4AF67] shadow-md'
                    : 'bg-[#FFFFFF] dark:bg-[#183124] border-[#183D2B]/12 dark:border-[#F7F2E8]/12 hover:border-[#789461]'
                }`}
              >
                <span className="font-mono-num text-xs opacity-75">{stage.step}</span>
                <p className="mt-1 font-display text-lg font-semibold leading-tight">{stage.title}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="font-mono-num text-xs font-semibold text-[#C49A6C] dark:text-[#D4AF67]">
              Stage {current.step} · {current.subtitle}
            </p>
            <h3 className="mt-1 font-display text-3xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
              {current.title}
            </h3>
            <p className="mt-3 text-base text-[#252B25]/80 dark:text-[#F4EDE0]/80 leading-relaxed">
              {current.summary}
            </p>
          </div>
          <div className="lg:col-span-5 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#183D2B]/70 dark:text-[#D4AF67]">
              Key Field Highlights
            </p>
            {current.highlights.map((hl) => (
              <div key={hl} className="flex items-start gap-2.5 text-sm">
                <CheckCircle2 className="w-4 h-4 text-[#789461] dark:text-[#D4AF67] shrink-0 mt-0.5" />
                <span>{hl}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12 Core Agricultural Concepts */}
      <section className="py-16 border-b border-[#183D2B]/12 dark:border-[#F7F2E8]/12">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
          Twelve Pillars of Farm Learning
        </h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AGRICULTURE_CONCEPTS.map((concept, idx) => (
            <div
              key={concept.title}
              className="p-5 rounded-xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/10 dark:border-[#F7F2E8]/10"
            >
              <span className="font-mono-num text-xs text-[#C49A6C] dark:text-[#D4AF67]">
                {String(idx + 1).padStart(2, '0')}.
              </span>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                {concept.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#252B25]/75 dark:text-[#F4EDE0]/75 leading-relaxed">
                {concept.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Become a Farmer for a Day + Group Booking */}
      <section className="pt-16">
        <div className="rounded-2xl bg-[#183D2B] text-[#F7F2E8] p-8 sm:p-12">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF67]">
            <Sprout className="w-4 h-4" />
            <span>Guided Hands-On Immersion</span>
          </div>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold">
            Become a Farmer for a Day
          </h2>
          <p className="mt-3 text-base text-[#F7F2E8]/80 max-w-2xl leading-relaxed">
            Roll up your sleeves for gentle, guided countryside activities—preparing nursery potting mix, observing drip lines, visiting the dairy shelter, and walking the spice drying yard before a traditional farm lunch.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TOUR_PACKAGES.map((pkg) => (
              <div key={pkg.title} className="p-5 rounded-xl bg-[#214F38] border border-[#F7F2E8]/12 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#D4AF67]">{pkg.audience}</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold">{pkg.title}</h3>
                  <p className="mt-2 text-xs text-[#F7F2E8]/80 leading-relaxed">{pkg.desc}</p>
                </div>
                <Link
                  to="/book?type=educational_visit"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF67] hover:underline"
                >
                  <span>Request Tour Booking</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
