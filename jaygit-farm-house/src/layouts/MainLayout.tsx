import {
  ArrowUp,
  CalendarCheck,
  ChevronDown,
  Globe,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  User,
  X,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { JaygitLogo } from '../components/JaygitLogo';
import { useApp } from '../context/AppContext';
import { SITE_INFO } from '../data/siteConfig';
import { LanguageCode } from '../translations';

type PolicyKey = 'privacy' | 'terms' | 'cancellation' | null;

export function MainLayout({ children }: { children: React.ReactNode }) {
  const { user, t, language, setLanguage, theme, toggleTheme } = useApp();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyKey>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setExploreOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setExploreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const transparentHeroNav = isHome && !scrolled && !mobileMenuOpen;

  const exploreLinks = [
    { to: '/agriculture', label: t.nav.agriculture },
    { to: '/dining', label: t.nav.dining },
    { to: '/products', label: t.nav.products },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
    { to: '/admin', label: t.nav.admin },
  ];

  const policyContent: Record<Exclude<PolicyKey, null>, { title: string; body: string[] }> = {
    privacy: {
      title: 'Privacy Policy (Demonstration)',
      body: [
        'This trial website stores sample account details, demo booking requests, and contact inquiries locally in SQLite solely to demonstrate JAYGIT Farm House functionality.',
        'Authentication uses HTTP-only session cookies and hashed passwords. No payment details, bank numbers, or real third-party tracking profiles are collected.',
        'Visitors may explore the entire customer dashboard using the restricted One-Click Demo Customer Login without submitting real personal details.',
      ],
    },
    terms: {
      title: 'Terms & Conditions (Demonstration)',
      body: [
        'All photography, sample rates, venue capacities, event schedules, and contact details on this preview are illustrative placeholders until official JAYGIT Farm House operations launch.',
        'All agricultural visits, dairy visits, and water reservoir walks are guided and supervised. Visitors do not operate agricultural machinery or access restricted zones.',
      ],
    },
    cancellation: {
      title: 'Booking & Cancellation Policy (Sample)',
      body: [
        'Every booking submitted in this demonstration is recorded as a Demo Booking Request with simulated availability and no financial charge.',
        'Customers can view status updates (Pending, Approved, Rejected, Cancelled, Completed), download printable summaries, and request cancellation directly from My Bookings.',
      ],
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F2E8] text-[#252B25] dark:bg-[#112219] dark:text-[#F4EDE0] transition-colors duration-200">
      {/* Sticky Navigation Bar — 3 clean zones */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          transparentHeroNav
            ? 'bg-gradient-to-b from-[#183D2B]/80 to-transparent text-[#F7F2E8]'
            : 'bg-[#F7F2E8]/95 dark:bg-[#14291E]/95 backdrop-blur-md text-[#183D2B] dark:text-[#F7F2E8] border-b border-[#183D2B]/10 dark:border-[#F7F2E8]/10 shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            aria-label="JAYGIT Farm House Home"
            className="focus-visible:outline-2 focus-visible:outline-[#D4AF67] rounded-md"
          >
            <JaygitLogo size={38} variant={transparentHeroNav ? 'light' : 'auto'} />
          </Link>

          {/* Zone 2: Clean single-line navigation links */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7 text-sm font-medium">
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={exploreOpen}
                onClick={() => setExploreOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 hover:text-[#D4AF67] transition-colors focus-visible:outline-2 focus-visible:outline-[#D4AF67] rounded"
              >
                <span>{t.nav.explore}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${exploreOpen ? 'rotate-180' : ''}`} />
              </button>
              {exploreOpen && (
                <div className="absolute left-0 mt-3 w-56 rounded-xl bg-[#FFFFFF] dark:bg-[#183124] text-[#252B25] dark:text-[#F4EDE0] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 shadow-xl py-2 z-50">
                  {exploreLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block px-4 py-2.5 text-sm hover:bg-[#F7F2E8] dark:hover:bg-[#1E3D2D] hover:text-[#183D2B] dark:hover:text-[#D4AF67] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="mt-2 pt-2 border-t border-[#183D2B]/10 dark:border-[#F7F2E8]/10 px-4 pb-1 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1" role="group" aria-label="Language selector">
                      {(['en', 'mr', 'hi'] as LanguageCode[]).map((code) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => setLanguage(code)}
                          className={`px-2 py-1 text-xs rounded transition-colors ${
                            language === code
                              ? 'bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] font-semibold'
                              : 'text-[#252B25]/70 dark:text-[#F4EDE0]/70 hover:bg-[#F7F2E8] dark:hover:bg-[#234533]'
                          }`}
                        >
                          {code === 'en' ? 'EN' : code === 'mr' ? 'मरा' : 'हिं'}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={toggleTheme}
                      aria-label={theme === 'light' ? 'Switch to Evening Theme' : 'Switch to Day Theme'}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded border border-[#183D2B]/15 dark:border-[#F7F2E8]/15 hover:border-[#D4AF67]"
                    >
                      {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5 text-[#D4AF67]" />}
                      <span>{theme === 'light' ? t.common.eveningTheme : t.common.dayTheme}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/stay"
              className="whitespace-nowrap shrink-0 hover:text-[#D4AF67] transition-colors"
            >
              {t.nav.stay}
            </Link>
            <Link
              to="/events"
              className="whitespace-nowrap shrink-0 hover:text-[#D4AF67] transition-colors"
            >
              {t.nav.events}
            </Link>
            <Link
              to="/gallery"
              className="whitespace-nowrap shrink-0 hover:text-[#D4AF67] transition-colors"
            >
              {t.nav.gallery}
            </Link>
            <Link
              to={user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/login'}
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 hover:text-[#D4AF67] transition-colors"
            >
              {user?.role === 'admin' ? (
                <ShieldCheck className="w-4 h-4 text-[#D4AF67]" aria-hidden="true" />
              ) : (
                <User className="w-4 h-4" aria-hidden="true" />
              )}
              <span>
                {user ? (user.role === 'admin' ? t.nav.admin : t.nav.dashboard) : t.nav.login}
              </span>
            </Link>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/book"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-md bg-[#D4AF67] text-[#183D2B] hover:bg-[#e1be79] transition-colors whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF67]"
            >
              {t.nav.bookVisit}
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-current/20 hover:border-[#D4AF67] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#F7F2E8] dark:bg-[#14291E] text-[#183D2B] dark:text-[#F7F2E8] border-t border-[#183D2B]/10 dark:border-[#F7F2E8]/10 px-6 py-5 shadow-xl max-h-[80vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-2 text-sm font-medium">
              <Link to="/" className="py-2.5 px-3 rounded-md hover:bg-[#183D2B]/5 dark:hover:bg-white/5">{t.nav.home}</Link>
              <Link to="/about" className="py-2.5 px-3 rounded-md hover:bg-[#183D2B]/5 dark:hover:bg-white/5">{t.nav.about}</Link>
              <Link to="/stay" className="py-2.5 px-3 rounded-md hover:bg-[#183D2B]/5 dark:hover:bg-white/5">{t.nav.stay}</Link>
              <Link to="/agriculture" className="py-2.5 px-3 rounded-md hover:bg-[#183D2B]/5 dark:hover:bg-white/5">{t.nav.agriculture}</Link>
              <Link to="/dining" className="py-2.5 px-3 rounded-md hover:bg-[#183D2B]/5 dark:hover:bg-white/5">{t.nav.dining}</Link>
              <Link to="/events" className="py-2.5 px-3 rounded-md hover:bg-[#183D2B]/5 dark:hover:bg-white/5">{t.nav.events}</Link>
              <Link to="/products" className="py-2.5 px-3 rounded-md hover:bg-[#183D2B]/5 dark:hover:bg-white/5">{t.nav.products}</Link>
              <Link to="/gallery" className="py-2.5 px-3 rounded-md hover:bg-[#183D2B]/5 dark:hover:bg-white/5">{t.nav.gallery}</Link>
              <Link to="/contact" className="py-2.5 px-3 rounded-md hover:bg-[#183D2B]/5 dark:hover:bg-white/5">{t.nav.contact}</Link>
              <Link to="/admin" className="py-2.5 px-3 rounded-md hover:bg-[#183D2B]/5 dark:hover:bg-white/5">{t.nav.admin}</Link>
              <Link
                to={user ? '/dashboard' : '/login'}
                className="col-span-2 py-2.5 px-3 rounded-md bg-[#183D2B]/8 dark:bg-white/8 font-semibold"
              >
                {user ? `${t.nav.dashboard} (${user.fullName})` : t.nav.login}
              </Link>
            </div>

            <div className="mt-4 pt-4 border-t border-[#183D2B]/10 dark:border-[#F7F2E8]/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <Globe className="w-4 h-4 opacity-70" aria-hidden="true" />
                {(['en', 'mr', 'hi'] as LanguageCode[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLanguage(code)}
                    className={`px-3 py-1.5 text-xs rounded-md ${
                      language === code
                        ? 'bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] font-semibold'
                        : 'border border-current/20'
                    }`}
                  >
                    {code === 'en' ? 'English' : code === 'mr' ? 'मराठी' : 'हिन्दी'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md border border-current/20"
              >
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-[#D4AF67]" />}
                <span>{theme === 'light' ? t.common.eveningTheme : t.common.dayTheme}</span>
              </button>
            </div>

            <Link
              to="/book"
              className="mt-4 w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]"
            >
              {t.nav.bookVisit}
            </Link>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className={`flex-1 ${isHome ? '' : 'pt-[72px]'}`}>{children}</main>

      {/* Compact floating Book Now button (hidden on /book and /admin) */}
      {location.pathname !== '/book' && location.pathname !== '/admin' && (
        <Link
          to="/book"
          aria-label="Book Your Visit to JAYGIT Farm House"
          className="no-print fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] shadow-lg border border-[#D4AF67]/50 hover:scale-[1.03] transition-transform text-sm font-semibold"
        >
          <CalendarCheck className="w-4 h-4" aria-hidden="true" />
          <span>{t.common.bookNow}</span>
        </Link>
      )}

      {/* Forest-Green Luxury Footer */}
      <footer className="bg-[#183D2B] text-[#F7F2E8] border-t border-[#D4AF67]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#F7F2E8]/12">
            <div>
              <JaygitLogo size={42} variant="light" />
              <p className="mt-4 font-display italic text-xl text-[#D4AF67]">
                &ldquo;{SITE_INFO.footerTagline}&rdquo;
              </p>
              <p className="mt-3 text-sm text-[#F7F2E8]/75 leading-relaxed">
                {SITE_INFO.tagline} A countryside agro-tourism sanctuary celebrating agriculture, warm stays, and meaningful gatherings.
              </p>
              <div className="mt-5 flex items-center gap-2">
                {(['en', 'mr', 'hi'] as LanguageCode[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLanguage(code)}
                    className={`px-2.5 py-1 text-xs rounded transition-colors ${
                      language === code
                        ? 'bg-[#D4AF67] text-[#183D2B] font-semibold'
                        : 'border border-[#F7F2E8]/20 text-[#F7F2E8]/80 hover:border-[#D4AF67]'
                    }`}
                  >
                    {code === 'en' ? 'English' : code === 'mr' ? 'मराठी' : 'हिन्दी'}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle Day or Evening Theme"
                  className="ml-1 inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded border border-[#F7F2E8]/20 text-[#F7F2E8]/85 hover:border-[#D4AF67]"
                >
                  {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5 text-[#D4AF67]" />}
                  <span>{theme === 'light' ? t.common.eveningTheme : t.common.dayTheme}</span>
                </button>
              </div>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-[#D4AF67]">Explore JAYGIT</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F7F2E8]/80">
                <li><Link to="/" className="hover:text-[#D4AF67] transition-colors">{t.nav.home}</Link></li>
                <li><Link to="/about" className="hover:text-[#D4AF67] transition-colors">{t.nav.about}</Link></li>
                <li><Link to="/agriculture" className="hover:text-[#D4AF67] transition-colors">{t.nav.agriculture}</Link></li>
                <li><Link to="/dining" className="hover:text-[#D4AF67] transition-colors">{t.nav.dining}</Link></li>
                <li><Link to="/products" className="hover:text-[#D4AF67] transition-colors">{t.nav.products}</Link></li>
                <li><Link to="/gallery" className="hover:text-[#D4AF67] transition-colors">{t.nav.gallery}</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-[#D4AF67]">Stays & Celebrations</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F7F2E8]/80">
                <li><Link to="/stay" className="hover:text-[#D4AF67] transition-colors">Farmhouse Stays & Cottages</Link></li>
                <li><Link to="/stay#camping" className="hover:text-[#D4AF67] transition-colors">Lakeside Camping</Link></li>
                <li><Link to="/events" className="hover:text-[#D4AF67] transition-colors">Weddings & Celebrations</Link></li>
                <li><Link to="/book" className="hover:text-[#D4AF67] transition-colors">Demo Booking System</Link></li>
                <li><Link to="/dashboard" className="hover:text-[#D4AF67] transition-colors">Customer Dashboard</Link></li>
                <li><Link to="/admin" className="hover:text-[#D4AF67] transition-colors">Administrator Portal</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-[#D4AF67]">Demo Contact Details</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F7F2E8]/80">
                <li>{SITE_INFO.sampleLocation}</li>
                <li>Email: {SITE_INFO.sampleEmail}</li>
                <li>Phone: {SITE_INFO.samplePhone}</li>
                <li>Hours: {SITE_INFO.sampleHours}</li>
              </ul>
              <div className="mt-5 flex items-center gap-4 text-xs text-[#F7F2E8]/70">
                <span title="Placeholder social link">WhatsApp (Coming Soon)</span>
                <span aria-hidden="true">·</span>
                <span title="Placeholder social link">Instagram</span>
                <span aria-hidden="true">·</span>
                <span title="Placeholder social link">Facebook</span>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#F7F2E8]/65">
            <div className="space-y-1">
              <p>© {new Date().getFullYear()} {SITE_INFO.brandName}. All rights reserved. Trial demonstration site.</p>
              <p className="max-w-2xl">{SITE_INFO.demoDisclaimer}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button type="button" onClick={() => setActivePolicy('privacy')} className="hover:text-[#D4AF67] underline underline-offset-4">
                Privacy Policy
              </button>
              <button type="button" onClick={() => setActivePolicy('terms')} className="hover:text-[#D4AF67] underline underline-offset-4">
                Terms & Conditions
              </button>
              <button type="button" onClick={() => setActivePolicy('cancellation')} className="hover:text-[#D4AF67] underline underline-offset-4">
                Booking Policy
              </button>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Back to top"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#F7F2E8]/20 hover:border-[#D4AF67] text-[#F7F2E8]"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Top</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Policy Modal */}
      {activePolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] text-[#252B25] dark:text-[#F4EDE0] p-6 sm:p-8 shadow-2xl border border-[#183D2B]/15 dark:border-[#F7F2E8]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="policy-modal-title" className="font-display text-2xl font-semibold text-[#183D2B] dark:text-[#D4AF67]">
                {policyContent[activePolicy].title}
              </h2>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close policy dialog"
                className="p-1.5 rounded-md hover:bg-[#183D2B]/10 dark:hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#252B25]/85 dark:text-[#F4EDE0]/85">
              {policyContent[activePolicy].body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="px-5 py-2 text-sm font-semibold rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
