import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { LanguageCode, TRANSLATIONS, TranslationDictionary } from '../translations';

export interface UserProfile {
  id: number;
  fullName: string;
  email: string;
  mobile: string;
  role: 'customer' | 'admin';
  isDemo: boolean;
}

export interface AccommodationItem {
  id: number;
  slug: string;
  name: string;
  category: string;
  short_description: string;
  full_description: string;
  capacity_label: string;
  max_guests: number;
  sample_price: number;
  price_unit: 'night' | 'person';
  amenities: string[];
  image_url: string;
  available_units: number;
  isAvailable: boolean;
}

export interface EventPackageItem {
  id: number;
  slug: string;
  name: string;
  booking_type: string;
  description: string;
  sample_capacity: string;
  sample_price: number;
  facilities: string[];
  customizations: string[];
  image_url: string;
  isAvailable: boolean;
}

export interface ExperienceItem {
  id: number;
  slug: string;
  title: string;
  category: string;
  short_description: string;
  duration_label: string;
  sample_price: number;
  image_url: string;
}

export interface ProductItem {
  id: number;
  slug: string;
  name: string;
  category: string;
  description: string;
  sample_packaging: string;
  process_note: string;
  sample_price_label: string;
  image_url: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  caption: string;
  image_url: string;
  aspect: string;
}

export interface CatalogData {
  accommodations: AccommodationItem[];
  events: EventPackageItem[];
  experiences: ExperienceItem[];
  products: ProductItem[];
  gallery: GalleryItem[];
}

export async function apiFetch<T = unknown>(url: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set('X-Requested-With', 'JaygitClient');
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(url, {
    ...options,
    credentials: 'include',
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(data?.error || `Request failed (${response.status})`) as Error & {
      status?: number;
      fieldErrors?: Record<string, string>;
    };
    err.status = response.status;
    err.fieldErrors = data?.fieldErrors;
    throw err;
  }
  return data as T;
}

interface AppContextValue {
  user: UserProfile | null;
  authLoading: boolean;
  adminConfigured: boolean;
  refreshAuth: () => Promise<void>;
  setUser: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  logout: () => Promise<void>;
  catalog: CatalogData;
  catalogLoading: boolean;
  refreshCatalog: () => Promise<void>;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationDictionary;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const emptyCatalog: CatalogData = {
  accommodations: [],
  events: [],
  experiences: [],
  products: [],
  gallery: [],
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [adminConfigured, setAdminConfigured] = useState(false);
  const [catalog, setCatalog] = useState<CatalogData>(emptyCatalog);
  const [catalogLoading, setCatalogLoading] = useState(true);

  const [language, setLanguageState] = useState<LanguageCode>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('jaygit_lang') : null;
    if (saved === 'en' || saved === 'mr' || saved === 'hi') return saved;
    return 'en';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('jaygit_theme') : null;
    return saved === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('jaygit_theme', theme);
  }, [theme]);

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
    window.localStorage.setItem('jaygit_lang', lang);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const refreshAuth = useCallback(async () => {
    try {
      const data = await apiFetch<{ user: UserProfile | null; adminConfigured: boolean }>('/api/auth/me');
      setUser(data.user);
      setAdminConfigured(data.adminConfigured);
    } catch {
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const refreshCatalog = useCallback(async () => {
    try {
      const data = await apiFetch<CatalogData>('/api/catalog');
      setCatalog(data);
    } catch {
      // Keep previous catalog state on transient failure
    } finally {
      setCatalogLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiFetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    void refreshAuth();
    void refreshCatalog();
  }, [refreshAuth, refreshCatalog]);

  return (
    <AppContext.Provider
      value={{
        user,
        authLoading,
        adminConfigured,
        refreshAuth,
        setUser,
        logout,
        catalog,
        catalogLoading,
        refreshCatalog,
        language,
        setLanguage,
        t: TRANSLATIONS[language],
        theme,
        toggleTheme,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
