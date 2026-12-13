import { ArrowRight, Compass, MapPin } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { FARM_MAP_ZONES, FarmMapZone } from '../data/siteConfig';
import { SafeImage } from './SafeImage';

export function InteractiveFarmMap() {
  const { t } = useApp();
  const [selected, setSelected] = useState<FarmMapZone>(FARM_MAP_ZONES[4]); // Mango Orchard default

  return (
    <section id="farm-map" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
            Illustrative 2D Countryside Estate Map
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#183D2B] dark:text-[#F7F2E8] text-balance">
            {t.sections.mapHeading}
          </h2>
          <p className="mt-3 text-base text-[#252B25]/75 dark:text-[#F4EDE0]/75 max-w-2xl">
            {t.sections.mapSub}
          </p>
        </div>
        <p className="text-xs text-[#252B25]/65 dark:text-[#F4EDE0]/65 max-w-xs">
          Conceptual illustrative layout for preview purposes until final survey map coordinates are supplied.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Illustrated 2D Isometric SVG Map */}
        <div className="lg:col-span-8 rounded-2xl bg-[#EFE7D6] dark:bg-[#173022] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 p-4 sm:p-6 relative overflow-hidden">
          <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#DFD7C1] dark:bg-[#13291D]">
            <svg
              viewBox="0 0 800 500"
              className="w-full h-full block"
              role="img"
              aria-label="Illustrative 2D isometric map of JAYGIT Farm House showing 13 conceptual locations"
            >
              {/* Soft parchment terrain base */}
              <defs>
                <linearGradient id="meadowGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#DDE6CE" />
                  <stop offset="55%" stopColor="#CAD9B5" />
                  <stop offset="100%" stopColor="#B8CCA0" />
                </linearGradient>
                <linearGradient id="waterGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#6AA1A8" />
                  <stop offset="100%" stopColor="#3B727D" />
                </linearGradient>
              </defs>

              <rect width="800" height="500" fill="url(#meadowGrad)" />

              {/* Terraced crop field bands (top-left) */}
              <g opacity="0.72">
                <path d="M50 85 Q180 45 310 105 L295 155 Q175 100 55 135 Z" fill="#8EAD6B" />
                <path d="M55 135 Q175 100 295 155 L280 198 Q170 150 65 180 Z" fill="#789461" />
                <path d="M70 110 Q180 78 290 125" stroke="#F7F2E8" strokeOpacity="0.45" strokeWidth="2" fill="none" />
                <path d="M72 152 Q175 122 280 168" stroke="#F7F2E8" strokeOpacity="0.45" strokeWidth="2" fill="none" />
              </g>

              {/* Mango Orchard Canopy Cluster (top-center) */}
              <g>
                {[
                  [375, 105, 22],
                  [415, 92, 25],
                  [452, 112, 21],
                  [392, 138, 24],
                  [434, 144, 22],
                  [478, 132, 19],
                ].map(([cx, cy, r], i) => (
                  <g key={i}>
                    <ellipse cx={cx} cy={cy + 14} rx={r * 0.85} ry={r * 0.4} fill="#183D2B" opacity="0.18" />
                    <circle cx={cx} cy={cy} r={r} fill={i % 2 === 0 ? '#4E7A45' : '#3C6637'} />
                    <circle cx={cx - 5} cy={cy - 5} r={r * 0.45} fill="#789461" opacity="0.55" />
                  </g>
                ))}
              </g>

              {/* Water Reservoir (right-center) with animated ripples */}
              <g>
                <path
                  d="M505 225 C530 182 628 175 660 225 C690 272 645 322 572 315 C508 310 482 266 505 225 Z"
                  fill="url(#waterGrad)"
                  stroke="#E8DFCE"
                  strokeWidth="6"
                />
                <path
                  d="M540 242 Q575 232 612 242"
                  stroke="#E8F6F8"
                  strokeOpacity="0.65"
                  strokeWidth="2"
                  fill="none"
                  className="animate-water"
                />
                <path
                  d="M555 272 Q595 262 630 274"
                  stroke="#E8F6F8"
                  strokeOpacity="0.55"
                  strokeWidth="2"
                  fill="none"
                  className="animate-water"
                />
              </g>

              {/* Wedding Lawn & Botanical Garden (bottom-right) */}
              <ellipse cx="668" cy="368" rx="92" ry="52" fill="#9BB87A" stroke="#D4AF67" strokeDasharray="5 5" strokeWidth="2" />
              <ellipse cx="485" cy="370" rx="68" ry="40" fill="#A9C386" />

              {/* Walking paths winding across estate */}
              <path
                d="M90 392 Q175 340 250 280 T420 245 T580 180 M250 280 Q360 315 480 355 T655 360 M250 280 Q180 230 140 205"
                fill="none"
                stroke="#C49A6C"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.7"
              />
              <path
                d="M90 392 Q175 340 250 280 T420 245 T580 180 M250 280 Q360 315 480 355 T655 360"
                fill="none"
                stroke="#F7F2E8"
                strokeWidth="2"
                strokeDasharray="6 8"
                opacity="0.85"
              />

              {/* Subtle farmhouse isometric roofs */}
              <g transform="translate(245, 198)">
                <polygon points="0,16 26,0 52,16 26,30" fill="#B56E4B" />
                <polygon points="4,18 26,30 26,44 4,32" fill="#F7F2E8" />
                <polygon points="26,30 48,18 48,32 26,44" fill="#E3D7C3" />
              </g>

              {/* Glamping tents near reservoir */}
              <g transform="translate(605, 140)">
                <polygon points="0,28 18,4 36,28" fill="#F7F2E8" stroke="#C49A6C" strokeWidth="1.5" />
                <polygon points="34,34 50,12 66,34" fill="#F7F2E8" stroke="#C49A6C" strokeWidth="1.5" />
              </g>

              {/* Animated birds gliding across top sky */}
              <g className="animate-bird" stroke="#183D2B" strokeWidth="1.8" fill="none" opacity="0.55">
                <path d="M520 58 Q526 52 532 58 Q538 52 544 58" />
                <path d="M554 74 Q559 69 564 74 Q569 69 574 74" />
              </g>

              {/* Compass Rose */}
              <g transform="translate(744, 56)" opacity="0.75">
                <circle cx="0" cy="0" r="22" fill="#F7F2E8" fillOpacity="0.8" stroke="#183D2B" strokeWidth="1" />
                <text x="0" y="-8" textAnchor="middle" fontSize="9" fontWeight="700" fill="#183D2B">N</text>
                <polygon points="0,-5 4,6 0,3 -4,6" fill="#183D2B" />
              </g>
            </svg>

            {/* Interactive accessible landmark pins */}
            {FARM_MAP_ZONES.map((zone) => {
              const active = selected.id === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setSelected(zone)}
                  aria-pressed={active}
                  aria-label={`Inspect ${zone.name} on farm map`}
                  style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-all duration-200 shadow-md focus-visible:outline-2 focus-visible:outline-[#D4AF67] ${
                    active
                      ? 'bg-[#183D2B] text-[#F7F2E8] ring-2 ring-[#D4AF67] scale-110 z-20'
                      : 'bg-[#FFFFFF]/95 text-[#183D2B] hover:bg-[#183D2B] hover:text-[#F7F2E8] z-10'
                  }`}
                >
                  <MapPin className="w-3 h-3 text-[#D4AF67] shrink-0" aria-hidden="true" />
                  <span className="whitespace-nowrap">{zone.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile quick selector strip for easy tapping on small screens */}
          <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1">
            {FARM_MAP_ZONES.map((zone) => (
              <button
                key={zone.id}
                type="button"
                onClick={() => setSelected(zone)}
                className={`px-3 py-1.5 text-xs rounded-md whitespace-nowrap shrink-0 transition-colors ${
                  selected.id === zone.id
                    ? 'bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] font-semibold'
                    : 'bg-[#FFFFFF]/80 dark:bg-[#1E3D2D] text-[#252B25] dark:text-[#F4EDE0] hover:bg-[#183D2B]/10'
                }`}
              >
                {zone.shortLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Landmark Detail Panel */}
        <aside className="lg:col-span-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 overflow-hidden flex flex-col">
          <div className="aspect-[16/10] w-full overflow-hidden">
            <SafeImage
              src={selected.image}
              alt={selected.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#789461] dark:text-[#D4AF67] font-medium">
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Conceptual Estate Zone</span>
                <span aria-hidden="true">·</span>
                <span className="capitalize">{selected.zoneType}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                {selected.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#252B25]/80 dark:text-[#F4EDE0]/80">
                {selected.description}
              </p>

              <div className="mt-5 pt-4 border-t border-[#183D2B]/10 dark:border-[#F7F2E8]/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#183D2B]/70 dark:text-[#D4AF67]">
                  Available Activities
                </p>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[#252B25]/85 dark:text-[#F4EDE0]/85">
                  {selected.activities.map((act) => (
                    <li key={act} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C49A6C]" aria-hidden="true" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#183D2B]/10 dark:border-[#F7F2E8]/10 flex items-center justify-between gap-3">
              <Link
                to={selected.route}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#183D2B] dark:text-[#D4AF67] hover:underline"
              >
                <span>{t.common.exploreMore}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/book"
                className="px-4 py-2 text-xs font-semibold rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] hover:opacity-90 transition-opacity"
              >
                {t.common.bookNow}
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
