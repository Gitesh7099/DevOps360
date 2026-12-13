import { Check, LogOut, Plus, ShieldCheck, Trash2, X } from 'lucide-react';
import React, { useCallback, useEffect, useState } from 'react';
import { apiFetch, useApp, UserProfile } from '../context/AppContext';
import { DEMO_IMAGES } from '../data/siteConfig';

interface AdminOverviewData {
  stats: {
    totalBookings: number;
    pendingBookings: number;
    approvedBookings: number;
    upcomingEvents: number;
    stayReservations: number;
  };
  bookings: Array<{
    id: number;
    reference_code: string;
    booking_label: string;
    accommodation_name: string;
    customer_name: string;
    customer_email: string;
    check_in: string | null;
    check_out: string | null;
    event_date: string | null;
    adults: number;
    children: number;
    estimated_price: number;
    status: string;
  }>;
  customers: Array<{
    id: number;
    full_name: string;
    email: string;
    mobile: string;
    is_demo: number;
    booking_count: number;
    created_at: string;
  }>;
  inquiries: Array<{
    id: number;
    full_name: string;
    email: string;
    phone: string;
    inquiry_type: string;
    message: string;
    status: string;
    created_at: string;
  }>;
  accommodations: Array<{
    id: number;
    name: string;
    category: string;
    sample_price: number;
    price_unit: string;
    available_units: number;
    is_available: number;
  }>;
  events: Array<{
    id: number;
    name: string;
    sample_price: number;
    sample_capacity: string;
    is_available: number;
  }>;
  experiences: Array<{
    id: number;
    title: string;
    category: string;
    sample_price: number;
    is_active: number;
  }>;
  products: Array<{
    id: number;
    name: string;
    category: string;
    sample_price_label: string;
    is_available: number;
  }>;
  gallery: Array<{
    id: number;
    title: string;
    category: string;
    image_url: string;
  }>;
}

type AdminTab = 'bookings' | 'accommodations' | 'events' | 'experiences' | 'products' | 'gallery' | 'customers' | 'inquiries';

export function AdminDashboardPage() {
  const { user, setUser, adminConfigured, refreshAuth, refreshCatalog, logout } = useApp();
  const [tab, setTab] = useState<AdminTab>('bookings');
  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState('');
  const [authErr, setAuthErr] = useState('');

  const [adminCreds, setAdminCreds] = useState({
    fullName: 'JAYGIT Demo Administrator',
    email: 'admin@jaygit.example',
    password: '',
  });

  const [newGallery, setNewGallery] = useState({
    title: '',
    category: 'Farm and agriculture',
    caption: '',
    image_url: DEMO_IMAGES.fieldsSunrise as string,
  });

  const fetchOverview = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<AdminOverviewData>('/api/admin/overview');
      setData(res);
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user?.role === 'admin') {
      void fetchOverview();
    }
  }, [user, fetchOverview]);

  const handleBootstrapAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthErr('');
    try {
      const res = await apiFetch<{ user: UserProfile }>('/api/auth/admin-bootstrap', {
        method: 'POST',
        body: JSON.stringify(adminCreds),
      });
      setUser(res.user);
      await refreshAuth();
    } catch (err) {
      setAuthErr(err instanceof Error ? err.message : 'Unable to claim administrator account.');
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthErr('');
    try {
      const res = await apiFetch<{ user: UserProfile }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: adminCreds.email, password: adminCreds.password }),
      });
      if (res.user.role !== 'admin') {
        setAuthErr('This account does not have administrator privileges.');
        return;
      }
      setUser(res.user);
    } catch (err) {
      setAuthErr(err instanceof Error ? err.message : 'Invalid administrator credentials.');
    }
  };

  const updateBookingStatus = async (id: number, status: string) => {
    await apiFetch(`/api/admin/bookings/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    setNotice(`Booking #${id} marked as ${status}.`);
    await fetchOverview();
  };

  const updateAccommodation = async (id: number, sample_price: number, available_units: number, is_available: boolean) => {
    await apiFetch(`/api/admin/accommodations/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ sample_price, available_units, is_available }),
    });
    setNotice('Accommodation tariff & availability updated.');
    await Promise.all([fetchOverview(), refreshCatalog()]);
  };

  const updateEvent = async (id: number, sample_price: number, is_available: boolean) => {
    await apiFetch(`/api/admin/events/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ sample_price, is_available }),
    });
    setNotice('Event package updated.');
    await Promise.all([fetchOverview(), refreshCatalog()]);
  };

  const updateExperience = async (id: number, sample_price: number, is_active: boolean) => {
    await apiFetch(`/api/admin/experiences/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ sample_price, is_active }),
    });
    setNotice('Experience package updated.');
    await Promise.all([fetchOverview(), refreshCatalog()]);
  };

  const updateProduct = async (id: number, sample_price_label: string, is_available: boolean) => {
    await apiFetch(`/api/admin/products/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ sample_price_label, is_available }),
    });
    setNotice('Organic product listing updated.');
    await Promise.all([fetchOverview(), refreshCatalog()]);
  };

  const addGalleryPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch('/api/admin/gallery', {
      method: 'POST',
      body: JSON.stringify(newGallery),
    });
    setNewGallery({ title: '', category: 'Farm and agriculture', caption: '', image_url: DEMO_IMAGES.fieldsSunrise });
    setNotice('Gallery entry added.');
    await Promise.all([fetchOverview(), refreshCatalog()]);
  };

  const deleteGalleryPhoto = async (id: number) => {
    await apiFetch(`/api/admin/gallery/${id}`, { method: 'DELETE' });
    setNotice('Gallery entry removed.');
    await Promise.all([fetchOverview(), refreshCatalog()]);
  };

  const updateInquiryStatus = async (id: number, status: string) => {
    await apiFetch(`/api/admin/inquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    setNotice(`Inquiry marked as ${status}.`);
    await fetchOverview();
  };

  // Gate: require admin role (either first-run secure claim or admin sign-in)
  if (!user || user.role !== 'admin') {
    return (
      <div className="py-16 px-4 sm:px-6 max-w-lg mx-auto">
        <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/15 dark:border-[#F7F2E8]/15 p-7 sm:p-9 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#789461] dark:text-[#D4AF67]">
            <ShieldCheck className="w-4 h-4" />
            <span>Protected Management Portal</span>
          </div>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
            {adminConfigured ? 'Administrator Sign In' : 'First-Run Admin Setup'}
          </h1>
          <p className="mt-2 text-sm text-[#252B25]/75 dark:text-[#F4EDE0]/75 leading-relaxed">
            {adminConfigured
              ? 'Sign in with your administrator credentials to review demo booking requests, manage sample prices, and inspect contact inquiries.'
              : 'No administrator password is set yet. Choose a password below to claim the restricted demonstration administrator account securely (hashed via bcrypt in SQLite).'}
          </p>

          {user && user.role !== 'admin' && (
            <p className="mt-4 p-3 rounded-lg bg-[#EFE8DA] dark:bg-[#14291E] text-xs">
              Currently signed in as customer <strong>{user.email}</strong>. Sign in or claim an administrator account below to switch to admin access.
            </p>
          )}

          {authErr && (
            <p role="alert" className="mt-4 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 text-xs">
              {authErr}
            </p>
          )}

          <form
            onSubmit={adminConfigured ? handleAdminLogin : handleBootstrapAdmin}
            className="mt-6 space-y-4"
          >
            {!adminConfigured && (
              <div>
                <label htmlFor="admin-name" className="block text-xs font-semibold mb-1">Administrator Name</label>
                <input
                  id="admin-name"
                  type="text"
                  required
                  value={adminCreds.fullName}
                  onChange={(e) => setAdminCreds((s) => ({ ...s, fullName: e.target.value }))}
                  className="w-full px-4 py-2.5 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                />
              </div>
            )}
            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold mb-1">Administrator Email</label>
              <input
                id="admin-email"
                type="email"
                required
                value={adminCreds.email}
                onChange={(e) => setAdminCreds((s) => ({ ...s, email: e.target.value }))}
                className="w-full px-4 py-2.5 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="block text-xs font-semibold mb-1">
                {adminConfigured ? 'Password' : 'Choose Admin Password (min 8 chars)'}
              </label>
              <input
                id="admin-password"
                type="password"
                required
                minLength={8}
                value={adminCreds.password}
                onChange={(e) => setAdminCreds((s) => ({ ...s, password: e.target.value }))}
                placeholder="Enter secure password"
                className="w-full px-4 py-2.5 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] text-sm font-semibold hover:opacity-90"
            >
              {adminConfigured ? 'Sign In as Administrator' : 'Claim Demo Administrator Account'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="rounded-2xl bg-[#183D2B] text-[#F7F2E8] p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF67]">
            Role-Protected Administrator Console
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold">
            JAYGIT Farm House Operations
          </h1>
          <p className="mt-1 text-xs text-[#F7F2E8]/75">Signed in as {user.fullName} ({user.email})</p>
        </div>
        <button
          type="button"
          onClick={() => void logout()}
          className="self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[#F7F2E8]/30 text-xs font-semibold hover:border-[#D4AF67]"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {notice && (
        <div className="mb-6 p-3.5 rounded-xl bg-[#EFE8DA] dark:bg-[#1E3B2C] border border-[#789461]/40 flex items-center justify-between text-sm">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice('')} aria-label="Dismiss message">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 5 Live Admin Statistics */}
      {data && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Total Booking Requests', val: data.stats.totalBookings },
            { label: 'Pending Bookings', val: data.stats.pendingBookings },
            { label: 'Approved Bookings', val: data.stats.approvedBookings },
            { label: 'Upcoming Events', val: data.stats.upcomingEvents },
            { label: 'Stay Reservations', val: data.stats.stayReservations },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12"
            >
              <p className="text-xs text-[#252B25]/65 dark:text-[#F4EDE0]/65">{stat.label}</p>
              <p className="mt-1.5 font-mono-num text-3xl font-semibold text-[#183D2B] dark:text-[#D4AF67]">
                {stat.val}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Admin Navigation Tabs */}
      <div className="flex flex-wrap gap-1.5 mb-6" role="tablist" aria-label="Admin sections">
        {(
          [
            ['bookings', 'Bookings'],
            ['accommodations', 'Accommodations'],
            ['events', 'Events'],
            ['experiences', 'Experiences'],
            ['products', 'Organic Products'],
            ['gallery', 'Gallery'],
            ['customers', 'Customers'],
            ['inquiries', 'Contact Inquiries'],
          ] as Array<[AdminTab, string]>
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
              tab === key
                ? 'bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]'
                : 'bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading || !data ? (
        <p className="py-12 text-center text-sm opacity-70">Loading management records...</p>
      ) : (
        <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 p-5 sm:p-7 overflow-x-auto">
          {/* BOOKINGS MANAGEMENT */}
          {tab === 'bookings' && (
            <table className="w-full text-left text-sm min-w-[720px]">
              <thead>
                <tr className="border-b border-[#183D2B]/12 dark:border-[#F7F2E8]/12 text-xs text-[#252B25]/65 dark:text-[#F4EDE0]/65">
                  <th className="py-3 pr-4">Reference</th>
                  <th className="py-3 pr-4">Guest</th>
                  <th className="py-3 pr-4">Experience / Dates</th>
                  <th className="py-3 pr-4">Sample Est.</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#183D2B]/8 dark:divide-[#F7F2E8]/8">
                {data.bookings.map((b) => (
                  <tr key={b.id}>
                    <td className="py-3.5 pr-4 font-mono-num text-xs font-semibold">{b.reference_code}</td>
                    <td className="py-3.5 pr-4">
                      <p className="font-semibold">{b.customer_name}</p>
                      <p className="text-xs opacity-65">{b.customer_email}</p>
                    </td>
                    <td className="py-3.5 pr-4">
                      <p className="font-medium">{b.accommodation_name || b.booking_label}</p>
                      <p className="text-xs opacity-65">
                        {b.check_in ? `${b.check_in} → ${b.check_out}` : b.event_date} · {b.adults}A/{b.children}C
                      </p>
                    </td>
                    <td className="py-3.5 pr-4 font-mono-num">₹{b.estimated_price.toLocaleString('en-IN')}</td>
                    <td className="py-3.5 pr-4 font-semibold text-xs">{b.status}</td>
                    <td className="py-3.5">
                      {b.status === 'Completed' || b.status === 'Cancelled' ? (
                        <span className="text-xs opacity-60">Closed</span>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {b.status !== 'Approved' && (
                            <button
                              type="button"
                              onClick={() => void updateBookingStatus(b.id, 'Approved')}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]"
                            >
                              <Check className="w-3 h-3" />
                              <span>Approve</span>
                            </button>
                          )}
                          {b.status !== 'Rejected' && (
                            <button
                              type="button"
                              onClick={() => void updateBookingStatus(b.id, 'Rejected')}
                              className="px-2.5 py-1.5 text-xs font-semibold rounded border border-red-300 text-red-700 dark:text-red-300 dark:border-red-800"
                            >
                              Reject
                            </button>
                          )}
                          {b.status === 'Approved' && (
                            <button
                              type="button"
                              onClick={() => void updateBookingStatus(b.id, 'Completed')}
                              className="px-2.5 py-1.5 text-xs rounded border border-[#183D2B]/20 dark:border-[#F7F2E8]/20"
                            >
                              Complete
                            </button>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* ACCOMMODATIONS MANAGEMENT */}
          {tab === 'accommodations' && (
            <div className="space-y-4">
              {data.accommodations.map((acc) => (
                <div
                  key={acc.id}
                  className="p-4 rounded-xl bg-[#F7F2E8]/55 dark:bg-[#14291E] flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-display text-xl font-semibold">{acc.name}</p>
                    <p className="text-xs opacity-70">{acc.category} · per {acc.price_unit}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <label className="flex items-center gap-1.5">
                      <span>Sample ₹</span>
                      <input
                        type="number"
                        defaultValue={acc.sample_price}
                        id={`acc-price-${acc.id}`}
                        className="w-24 px-2.5 py-1.5 rounded border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent font-mono-num"
                      />
                    </label>
                    <label className="flex items-center gap-1.5">
                      <span>Units</span>
                      <input
                        type="number"
                        defaultValue={acc.available_units}
                        id={`acc-units-${acc.id}`}
                        className="w-16 px-2.5 py-1.5 rounded border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent font-mono-num"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        const p = Number((document.getElementById(`acc-price-${acc.id}`) as HTMLInputElement).value);
                        const u = Number((document.getElementById(`acc-units-${acc.id}`) as HTMLInputElement).value);
                        void updateAccommodation(acc.id, p, u, acc.is_available === 1);
                      }}
                      className="px-3 py-1.5 rounded bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] font-semibold"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        void updateAccommodation(acc.id, acc.sample_price, acc.available_units, acc.is_available !== 1)
                      }
                      className="px-3 py-1.5 rounded border border-[#183D2B]/20 dark:border-[#F7F2E8]/20"
                    >
                      {acc.is_available ? 'Available' : 'Paused'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* EVENTS MANAGEMENT */}
          {tab === 'events' && (
            <div className="space-y-3">
              {data.events.map((ev) => (
                <div
                  key={ev.id}
                  className="p-4 rounded-xl bg-[#F7F2E8]/55 dark:bg-[#14291E] flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-display text-xl font-semibold">{ev.name}</p>
                    <p className="text-xs opacity-70">{ev.sample_capacity}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <input
                      type="number"
                      defaultValue={ev.sample_price}
                      id={`ev-price-${ev.id}`}
                      className="w-28 px-2.5 py-1.5 rounded border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent font-mono-num"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const p = Number((document.getElementById(`ev-price-${ev.id}`) as HTMLInputElement).value);
                        void updateEvent(ev.id, p, ev.is_available === 1);
                      }}
                      className="px-3 py-1.5 rounded bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] font-semibold"
                    >
                      Update Rate
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* EXPERIENCES MANAGEMENT */}
          {tab === 'experiences' && (
            <div className="space-y-3">
              {data.experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="p-4 rounded-xl bg-[#F7F2E8]/55 dark:bg-[#14291E] flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-display text-xl font-semibold">{exp.title}</p>
                    <p className="text-xs opacity-70">{exp.category}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <input
                      type="number"
                      defaultValue={exp.sample_price}
                      id={`exp-price-${exp.id}`}
                      className="w-24 px-2.5 py-1.5 rounded border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent font-mono-num"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const p = Number((document.getElementById(`exp-price-${exp.id}`) as HTMLInputElement).value);
                        void updateExperience(exp.id, p, exp.is_active === 1);
                      }}
                      className="px-3 py-1.5 rounded bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] font-semibold"
                    >
                      Save
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ORGANIC PRODUCTS MANAGEMENT */}
          {tab === 'products' && (
            <div className="space-y-3">
              {data.products.map((prod) => (
                <div
                  key={prod.id}
                  className="p-4 rounded-xl bg-[#F7F2E8]/55 dark:bg-[#14291E] flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-display text-xl font-semibold">{prod.name}</p>
                    <p className="text-xs opacity-70">{prod.category}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <input
                      type="text"
                      defaultValue={prod.sample_price_label}
                      id={`prod-price-${prod.id}`}
                      className="w-40 px-2.5 py-1.5 rounded border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const lbl = (document.getElementById(`prod-price-${prod.id}`) as HTMLInputElement).value;
                        void updateProduct(prod.id, lbl, prod.is_available === 1);
                      }}
                      className="px-3 py-1.5 rounded bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] font-semibold"
                    >
                      Save
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* GALLERY MANAGEMENT */}
          {tab === 'gallery' && (
            <div className="space-y-6">
              <form onSubmit={addGalleryPhoto} className="p-4 rounded-xl bg-[#F7F2E8]/65 dark:bg-[#14291E] grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                <div>
                  <label htmlFor="gal-title" className="block text-xs font-semibold mb-1">Photo Title</label>
                  <input
                    id="gal-title"
                    type="text"
                    required
                    value={newGallery.title}
                    onChange={(e) => setNewGallery((s) => ({ ...s, title: e.target.value }))}
                    placeholder="Evening Orchard Glow"
                    className="w-full px-3 py-2 text-xs rounded border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="gal-cat" className="block text-xs font-semibold mb-1">Category</label>
                  <select
                    id="gal-cat"
                    value={newGallery.category}
                    onChange={(e) => setNewGallery((s) => ({ ...s, category: e.target.value }))}
                    className="w-full px-3 py-2 text-xs rounded border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-[#FFFFFF] dark:bg-[#183124]"
                  >
                    {['Farm and agriculture', 'Mango garden', 'Accommodation', 'Camping', 'Food', 'Organic spices', 'Weddings', 'Gardens'].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="gal-img" className="block text-xs font-semibold mb-1">Local Demo Asset</label>
                  <select
                    id="gal-img"
                    value={newGallery.image_url}
                    onChange={(e) => setNewGallery((s) => ({ ...s, image_url: e.target.value }))}
                    className="w-full px-3 py-2 text-xs rounded border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-[#FFFFFF] dark:bg-[#183124]"
                  >
                    <option value={DEMO_IMAGES.fieldsSunrise}>Terraced Crop Fields</option>
                    <option value={DEMO_IMAGES.cottageStay}>Farmhouse Cottage</option>
                    <option value={DEMO_IMAGES.lakesideCamping}>Lakeside Camping</option>
                    <option value={DEMO_IMAGES.farmThali}>Maharashtrian Thali</option>
                    <option value={DEMO_IMAGES.weddingLawn}>Wedding Lawn</option>
                    <option value={DEMO_IMAGES.organicSpices}>Spices & Mangoes</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1 px-4 py-2 text-xs font-semibold rounded bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Photo</span>
                </button>
              </form>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.gallery.map((g) => (
                  <div key={g.id} className="p-3 rounded-xl border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">{g.title}</p>
                      <p className="text-xs opacity-65">{g.category}</p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove gallery item ${g.title}`}
                      onClick={() => void deleteGalleryPhoto(g.id)}
                      className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CUSTOMERS LIST */}
          {tab === 'customers' && (
            <table className="w-full text-left text-sm min-w-[560px]">
              <thead>
                <tr className="border-b border-[#183D2B]/12 dark:border-[#F7F2E8]/12 text-xs opacity-70">
                  <th className="py-3 pr-4">Customer</th>
                  <th className="py-3 pr-4">Email</th>
                  <th className="py-3 pr-4">Mobile</th>
                  <th className="py-3">Bookings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#183D2B]/8 dark:divide-[#F7F2E8]/8">
                {data.customers.map((c) => (
                  <tr key={c.id}>
                    <td className="py-3 pr-4 font-semibold">
                      {c.full_name} {c.is_demo ? '(Demo)' : ''}
                    </td>
                    <td className="py-3 pr-4">{c.email}</td>
                    <td className="py-3 pr-4 font-mono-num text-xs">{c.mobile}</td>
                    <td className="py-3 font-mono-num">{c.booking_count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* CONTACT INQUIRIES */}
          {tab === 'inquiries' && (
            <div className="space-y-4">
              {data.inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="p-4 rounded-xl bg-[#F7F2E8]/55 dark:bg-[#14291E] flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-[#789461] dark:text-[#D4AF67] font-medium">
                      {inq.inquiry_type} · {inq.status}
                    </p>
                    <p className="font-semibold text-base mt-0.5">
                      {inq.full_name} ({inq.email} {inq.phone ? `· ${inq.phone}` : ''})
                    </p>
                    <p className="mt-1.5 text-sm opacity-80">{inq.message}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    {inq.status !== 'Reviewed' && (
                      <button
                        type="button"
                        onClick={() => void updateInquiryStatus(inq.id, 'Reviewed')}
                        className="px-3 py-1.5 text-xs rounded border border-[#183D2B]/20 dark:border-[#F7F2E8]/20"
                      >
                        Mark Reviewed
                      </button>
                    )}
                    {inq.status !== 'Resolved' && (
                      <button
                        type="button"
                        onClick={() => void updateInquiryStatus(inq.id, 'Resolved')}
                        className="px-3 py-1.5 text-xs font-semibold rounded bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B]"
                      >
                        Resolve
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
