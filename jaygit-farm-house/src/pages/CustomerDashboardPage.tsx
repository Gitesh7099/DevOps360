import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  Download,
  FileText,
  Home,
  LogOut,
  MessageSquare,
  Printer,
  Sprout,
  Tent,
  User,
  X,
} from 'lucide-react';
import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ADDON_EXPERIENCES,
  BookingTypeId,
  getPersonalizedRecommendations,
} from '../../shared/bookingPricing';
import { apiFetch, useApp, UserProfile } from '../context/AppContext';

interface BookingRecord {
  id: number;
  referenceCode: string;
  bookingType: BookingTypeId;
  bookingLabel: string;
  accommodationName: string;
  checkIn?: string;
  checkOut?: string;
  eventDate?: string;
  preferredTime?: string;
  adults: number;
  children: number;
  roomsOrTents: number;
  eventGuests: number;
  addons: string[];
  specialRequests: string;
  estimatedPrice: number;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Cancelled' | 'Completed';
  createdAt: string;
}

type TabKey = 'overview' | 'bookings' | 'profile';

export function CustomerDashboardPage() {
  const { user, authLoading, setUser, logout, catalog } = useApp();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialTab = (searchParams.get('tab') as TabKey | null) || 'overview';
  const [activeTab, setActiveTab] = useState<TabKey>(
    initialTab === 'bookings' || initialTab === 'profile' ? initialTab : 'overview'
  );

  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState<BookingRecord | null>(null);
  const [actionMessage, setActionMessage] = useState('');

  const [profileForm, setProfileForm] = useState({ fullName: '', mobile: '' });
  const [savingProfile, setSavingProfile] = useState(false);

  const fetchBookings = useCallback(async () => {
    setLoadingBookings(true);
    try {
      const data = await apiFetch<{ bookings: BookingRecord[] }>('/api/bookings');
      setBookings(data.bookings);
    } catch {
      setBookings([]);
    } finally {
      setLoadingBookings(false);
    }
  }, []);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login', { state: { from: '/dashboard' }, replace: true });
    }
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (user) {
      setProfileForm({ fullName: user.fullName, mobile: user.mobile });
      void fetchBookings();
    }
  }, [user, fetchBookings]);

  const switchTab = (tab: TabKey) => {
    setActiveTab(tab);
    setSearchParams(tab === 'overview' ? {} : { tab });
  };

  const handleCancelBooking = async (bookingId: number) => {
    setActionMessage('');
    try {
      const res = await apiFetch<{ booking: BookingRecord }>(`/api/bookings/${bookingId}/cancel`, {
        method: 'PATCH',
      });
      setBookings((prev) => prev.map((b) => (b.id === bookingId ? res.booking : b)));
      if (selectedBooking?.id === bookingId) setSelectedBooking(res.booking);
      setActionMessage(`Cancellation recorded for ${res.booking.referenceCode}.`);
    } catch (err) {
      setActionMessage(err instanceof Error ? err.message : 'Unable to cancel booking.');
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setActionMessage('');
    try {
      const res = await apiFetch<{ user: UserProfile }>('/api/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(profileForm),
      });
      setUser(res.user);
      setActionMessage('Your profile details have been updated.');
    } catch (err) {
      setActionMessage(err instanceof Error ? err.message : 'Could not update profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  const downloadSummary = (b: BookingRecord) => {
    const addonLabels = b.addons
      .map((id) => ADDON_EXPERIENCES.find((a) => a.id === id)?.label || id)
      .join(', ');
    const lines = [
      'JAYGIT FARM HOUSE — DEMONSTRATION BOOKING SUMMARY',
      '=================================================',
      `Reference Number: ${b.referenceCode}`,
      `Guest Name: ${user?.fullName || ''}`,
      `Email: ${user?.email || ''}`,
      `Booking Type: ${b.bookingLabel}`,
      `Category / Venue: ${b.accommodationName}`,
      `Dates: ${b.checkIn ? `${b.checkIn} to ${b.checkOut}` : `${b.eventDate} (${b.preferredTime || 'Day'})`}`,
      `Guests: ${b.adults} Adult(s), ${b.children} Child(ren)`,
      `Additional Experiences: ${addonLabels || 'None'}`,
      `Special Requests: ${b.specialRequests || 'None'}`,
      `Estimated Sample Price: INR ${b.estimatedPrice.toLocaleString('en-IN')}`,
      `Current Status: ${b.status} (Demonstration Booking Request — No Payment Collected)`,
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${b.referenceCode}-summary.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  if (authLoading || !user) {
    return (
      <div className="py-24 text-center text-sm text-[#252B25]/70 dark:text-[#F4EDE0]/70">
        Loading your JAYGIT guest sanctuary...
      </div>
    );
  }

  const upcomingCount = bookings.filter((b) => b.status === 'Approved' || b.status === 'Pending').length;
  const pendingCount = bookings.filter((b) => b.status === 'Pending').length;
  const historyCount = bookings.length;
  const recommendations = getPersonalizedRecommendations(bookings.map((b) => b.bookingType));

  const statusTone = (status: BookingRecord['status']) => {
    switch (status) {
      case 'Approved':
        return 'text-[#183D2B] dark:text-[#9CE0AF]';
      case 'Pending':
        return 'text-[#9A6B26] dark:text-[#D4AF67]';
      case 'Rejected':
      case 'Cancelled':
        return 'text-red-700 dark:text-red-300';
      default:
        return 'text-[#252B25]/70 dark:text-[#F4EDE0]/70';
    }
  };

  return (
    <div className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Warm Countryside Welcome Banner */}
      <div className="rounded-2xl bg-[#183D2B] text-[#F7F2E8] p-7 sm:p-9 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF67]">
            {user.isDemo ? 'Demo Guest Sanctuary' : 'Personal Guest Sanctuary'}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold">
            Welcome to JAYGIT Farm House, {user.fullName}
          </h1>
          <p className="mt-2 text-sm text-[#F7F2E8]/80">
            Track your demonstration stays, plan camping trips, and view curated countryside recommendations.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/book"
            className="px-5 py-2.5 rounded-md bg-[#D4AF67] text-[#183D2B] text-sm font-semibold hover:bg-[#e1be79]"
          >
            New Demo Booking
          </Link>
          <button
            type="button"
            onClick={async () => {
              await logout();
              navigate('/');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[#F7F2E8]/30 text-sm hover:border-[#D4AF67]"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {actionMessage && (
        <div className="mb-6 p-4 rounded-xl bg-[#EFE8DA] dark:bg-[#1E3B2C] border border-[#789461]/40 flex items-center justify-between gap-3 text-sm">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#183D2B] dark:text-[#D4AF67]" />
            <span>{actionMessage}</span>
          </span>
          <button type="button" onClick={() => setActionMessage('')} aria-label="Dismiss notice">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Countryside Sidebar Navigation */}
        <aside className="lg:col-span-3 rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 p-4 space-y-1">
          <button
            type="button"
            onClick={() => switchTab('overview')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'overview'
                ? 'bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]'
                : 'hover:bg-[#F7F2E8] dark:hover:bg-[#214533]'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Overview</span>
          </button>
          <button
            type="button"
            onClick={() => switchTab('bookings')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'bookings'
                ? 'bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]'
                : 'hover:bg-[#F7F2E8] dark:hover:bg-[#214533]'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>My Bookings ({bookings.length})</span>
          </button>
          <button
            type="button"
            onClick={() => switchTab('profile')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'profile'
                ? 'bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]'
                : 'hover:bg-[#F7F2E8] dark:hover:bg-[#214533]'
            }`}
          >
            <User className="w-4 h-4" />
            <span>My Profile</span>
          </button>

          <div className="my-3 border-t border-[#183D2B]/10 dark:border-[#F7F2E8]/10 pt-3 space-y-1">
            <Link to="/book?type=farmhouse_stay" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm hover:bg-[#F7F2E8] dark:hover:bg-[#214533]">
              <Calendar className="w-4 h-4 text-[#789461]" />
              <span>Book a Stay</span>
            </Link>
            <Link to="/book?type=camping" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm hover:bg-[#F7F2E8] dark:hover:bg-[#214533]">
              <Tent className="w-4 h-4 text-[#789461]" />
              <span>Book Camping</span>
            </Link>
            <Link to="/book?type=wedding" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm hover:bg-[#F7F2E8] dark:hover:bg-[#214533]">
              <Compass className="w-4 h-4 text-[#789461]" />
              <span>Book an Event</span>
            </Link>
            <Link to="/agriculture" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm hover:bg-[#F7F2E8] dark:hover:bg-[#214533]">
              <Sprout className="w-4 h-4 text-[#789461]" />
              <span>Farm Experiences</span>
            </Link>
            <Link to="/contact" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm hover:bg-[#F7F2E8] dark:hover:bg-[#214533]">
              <MessageSquare className="w-4 h-4 text-[#789461]" />
              <span>Contact Support</span>
            </Link>
          </div>
        </aside>

        {/* Dashboard Content */}
        <div className="lg:col-span-9 space-y-8">
          {activeTab === 'overview' && (
            <>
              {/* 4 Overview Metric Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Upcoming Visits', value: upcomingCount },
                  { label: 'Pending Requests', value: pendingCount },
                  { label: 'Booking History', value: historyCount },
                  { label: 'Available Experiences', value: catalog.experiences.length || 10 },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12"
                  >
                    <p className="text-xs text-[#252B25]/65 dark:text-[#F4EDE0]/65">{stat.label}</p>
                    <p className="mt-2 font-mono-num text-3xl font-semibold text-[#183D2B] dark:text-[#D4AF67]">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Recent Bookings Preview */}
              <section className="rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 p-6">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#183D2B]/10 dark:border-[#F7F2E8]/10">
                  <h2 className="font-display text-2xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                    Your Recent Requests
                  </h2>
                  <button
                    type="button"
                    onClick={() => switchTab('bookings')}
                    className="text-xs font-semibold text-[#183D2B] dark:text-[#D4AF67] hover:underline"
                  >
                    View All Bookings →
                  </button>
                </div>

                {loadingBookings ? (
                  <p className="py-6 text-sm opacity-70">Loading bookings...</p>
                ) : bookings.length === 0 ? (
                  <div className="py-8 text-center space-y-3">
                    <p className="text-sm opacity-75">You have not created any demo booking requests yet.</p>
                    <Link
                      to="/book"
                      className="inline-block px-5 py-2.5 rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] text-xs font-semibold"
                    >
                      Create Your First Demo Booking
                    </Link>
                  </div>
                ) : (
                  <div className="mt-4 divide-y divide-[#183D2B]/8 dark:divide-[#F7F2E8]/8">
                    {bookings.slice(0, 3).map((b) => (
                      <div key={b.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <p className="text-xs text-[#252B25]/65 dark:text-[#F4EDE0]/65 font-mono-num">
                            {b.referenceCode} ·{' '}
                            <span className={`font-sans font-semibold ${statusTone(b.status)}`}>{b.status}</span>
                          </p>
                          <p className="mt-0.5 font-display text-xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                            {b.accommodationName || b.bookingLabel}
                          </p>
                          <p className="text-xs text-[#252B25]/70 dark:text-[#F4EDE0]/70">
                            {b.checkIn ? `${b.checkIn} → ${b.checkOut}` : `${b.eventDate} · ${b.preferredTime || 'Day'}`} · Sample ₹{b.estimatedPrice.toLocaleString('en-IN')}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedBooking(b)}
                          className="self-start sm:self-center px-4 py-2 text-xs font-semibold rounded-md border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 hover:border-[#D4AF67]"
                        >
                          View Details
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Rule-Based Personalized Recommendations */}
              <section>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#183D2B] dark:text-[#F7F2E8] mb-4">
                  Recommended for Your Next Countryside Visit
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {recommendations.map((rec) => (
                    <div
                      key={rec.id}
                      className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 flex flex-col justify-between"
                    >
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                          {rec.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#252B25]/75 dark:text-[#F4EDE0]/75 leading-relaxed">
                          {rec.reason}
                        </p>
                      </div>
                      <Link
                        to={`/book?type=${rec.bookingType}`}
                        className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#183D2B] dark:text-[#D4AF67] hover:underline"
                      >
                        <span>Request This Experience</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {activeTab === 'bookings' && (
            <section className="rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#183D2B]/10 dark:border-[#F7F2E8]/10">
                <div>
                  <h2 className="font-display text-3xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                    My Bookings
                  </h2>
                  <p className="text-xs text-[#252B25]/65 dark:text-[#F4EDE0]/65 mt-1">
                    Showing only demonstration booking requests linked to your account ({user.email}).
                  </p>
                </div>
                <Link
                  to="/book"
                  className="px-4 py-2 rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] text-xs font-semibold"
                >
                  + New Demo Request
                </Link>
              </div>

              {loadingBookings ? (
                <p className="py-8 text-sm opacity-70">Loading your bookings...</p>
              ) : bookings.length === 0 ? (
                <p className="py-8 text-sm opacity-75">No bookings yet.</p>
              ) : (
                <div className="mt-6 space-y-4">
                  {bookings.map((b) => (
                    <article
                      key={b.id}
                      className="p-5 rounded-xl bg-[#F7F2E8]/55 dark:bg-[#14291E] border border-[#183D2B]/10 dark:border-[#F7F2E8]/10"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-mono-num font-semibold text-[#183D2B] dark:text-[#D4AF67]">
                              {b.referenceCode}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className={`font-semibold ${statusTone(b.status)}`}>{b.status}</span>
                            <span aria-hidden="true">·</span>
                            <span className="opacity-70">Demo Booking Request</span>
                          </div>
                          <h3 className="mt-1 font-display text-2xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                            {b.accommodationName || b.bookingLabel}
                          </h3>
                          <p className="mt-1 text-xs text-[#252B25]/75 dark:text-[#F4EDE0]/75">
                            Dates: {b.checkIn ? `${b.checkIn} to ${b.checkOut}` : `${b.eventDate} (${b.preferredTime || 'Day'})`} ·{' '}
                            {b.adults} Adults, {b.children} Children ·{' '}
                            <span className="font-mono-num font-semibold">
                              Sample ₹{b.estimatedPrice.toLocaleString('en-IN')}
                            </span>
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setSelectedBooking(b)}
                            className="px-3.5 py-2 text-xs font-semibold rounded-md border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 hover:border-[#D4AF67]"
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            onClick={() => downloadSummary(b)}
                            className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold rounded-md border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 hover:border-[#D4AF67]"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Summary</span>
                          </button>
                          {(b.status === 'Pending' || b.status === 'Approved') && (
                            <button
                              type="button"
                              onClick={() => handleCancelBooking(b.id)}
                              className="px-3.5 py-2 text-xs font-semibold rounded-md text-red-700 dark:text-red-300 border border-red-300 dark:border-red-800 hover:bg-red-50 dark:hover:bg-red-950/40"
                            >
                              Request Cancellation
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {activeTab === 'profile' && (
            <section className="rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 p-6 sm:p-8 max-w-xl">
              <h2 className="font-display text-3xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                My Profile
              </h2>
              <form onSubmit={handleSaveProfile} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="prof-email" className="block text-xs font-semibold mb-1">Email Address</label>
                  <input
                    id="prof-email"
                    type="email"
                    value={user.email}
                    disabled
                    className="w-full px-4 py-2.5 text-sm rounded-lg border border-[#183D2B]/15 bg-[#EFE8DA]/60 dark:bg-[#14291E] opacity-75"
                  />
                </div>
                <div>
                  <label htmlFor="prof-name" className="block text-xs font-semibold mb-1">Full Name</label>
                  <input
                    id="prof-name"
                    type="text"
                    required
                    value={profileForm.fullName}
                    onChange={(e) => setProfileForm((s) => ({ ...s, fullName: e.target.value }))}
                    className="w-full px-4 py-2.5 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="prof-mobile" className="block text-xs font-semibold mb-1">Mobile Number</label>
                  <input
                    id="prof-mobile"
                    type="tel"
                    value={profileForm.mobile}
                    onChange={(e) => setProfileForm((s) => ({ ...s, mobile: e.target.value }))}
                    className="w-full px-4 py-2.5 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                  />
                </div>
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="px-6 py-2.5 rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] text-sm font-semibold"
                >
                  {savingProfile ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </section>
          )}
        </div>
      </div>

      {/* Printable Booking Detail Modal */}
      {selectedBooking && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-detail-title"
          className="fixed inset-0 z-[80] bg-black/65 flex items-center justify-center p-4"
          onClick={() => setSelectedBooking(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] p-6 sm:p-8 shadow-2xl border border-[#183D2B]/15 dark:border-[#F7F2E8]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#183D2B]/10 dark:border-[#F7F2E8]/10">
              <div>
                <p className="font-mono-num text-xs text-[#789461] dark:text-[#D4AF67]">
                  {selectedBooking.referenceCode}
                </p>
                <h2 id="booking-detail-title" className="font-display text-2xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                  {selectedBooking.accommodationName || selectedBooking.bookingLabel}
                </h2>
              </div>
              <button type="button" onClick={() => setSelectedBooking(null)} aria-label="Close booking details">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-2.5 text-sm">
              <p><strong>Status:</strong> {selectedBooking.status} (Demonstration Request)</p>
              <p><strong>Type:</strong> {selectedBooking.bookingLabel}</p>
              <p>
                <strong>Dates:</strong>{' '}
                {selectedBooking.checkIn
                  ? `${selectedBooking.checkIn} → ${selectedBooking.checkOut}`
                  : `${selectedBooking.eventDate} (${selectedBooking.preferredTime || 'Day'})`}
              </p>
              <p>
                <strong>Guests:</strong> {selectedBooking.adults} Adult(s), {selectedBooking.children} Child(ren)
              </p>
              <p>
                <strong>Estimated Sample Charge:</strong>{' '}
                <span className="font-mono-num font-semibold">
                  ₹{selectedBooking.estimatedPrice.toLocaleString('en-IN')}
                </span>
              </p>
              {selectedBooking.addons.length > 0 && (
                <p>
                  <strong>Experiences:</strong>{' '}
                  {selectedBooking.addons
                    .map((id) => ADDON_EXPERIENCES.find((a) => a.id === id)?.label || id)
                    .join(', ')}
                </p>
              )}
              {selectedBooking.specialRequests && (
                <p><strong>Special Requests:</strong> {selectedBooking.specialRequests}</p>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-[#183D2B]/10 dark:border-[#F7F2E8]/10 flex flex-wrap justify-end gap-2 no-print">
              <button
                type="button"
                onClick={() => downloadSummary(selectedBooking)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md border border-[#183D2B]/20 dark:border-[#F7F2E8]/20"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Summary</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
