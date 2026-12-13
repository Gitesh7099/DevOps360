import { Eye, EyeOff, Info, Sparkles } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { JaygitLogo } from '../components/JaygitLogo';
import { SafeImage } from '../components/SafeImage';
import { apiFetch, useApp, UserProfile } from '../context/AppContext';
import { DEMO_IMAGES } from '../data/siteConfig';

interface AuthPageProps {
  initialMode?: 'login' | 'register';
}

export function AuthPage({ initialMode = 'login' }: AuthPageProps) {
  const { user, setUser } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget = (location.state as { from?: string } | null)?.from || '/dashboard';

  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotInfo, setShowForgotInfo] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [loginForm, setLoginForm] = useState({ email: '', password: '', rememberMe: false });
  const [regForm, setRegForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });

  useEffect(() => {
    setMode(initialMode);
    setError('');
  }, [initialMode]);

  useEffect(() => {
    if (user) {
      navigate(user.role === 'admin' ? '/admin' : redirectTarget, { replace: true });
    }
  }, [user, navigate, redirectTarget]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await apiFetch<{ user: UserProfile }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(loginForm),
      });
      setUser(data.user);
      navigate(data.user.role === 'admin' ? '/admin' : redirectTarget, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await apiFetch<{ user: UserProfile }>('/api/auth/demo-login', { method: 'POST' });
      setUser(data.user);
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to start demo customer session.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (regForm.password !== regForm.confirmPassword) {
      setError('Password and Confirm Password do not match.');
      return;
    }
    if (!regForm.acceptTerms) {
      setError('Please agree to the demonstration Terms & Conditions to register.');
      return;
    }
    setLoading(true);
    try {
      const data = await apiFetch<{ user: UserProfile }>('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          fullName: regForm.fullName,
          email: regForm.email,
          mobile: regForm.mobile,
          password: regForm.password,
          acceptTerms: regForm.acceptTerms,
        }),
      });
      setUser(data.user);
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-72px)] grid grid-cols-1 lg:grid-cols-12">
      {/* Left Split: Countryside Photography & Welcome */}
      <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-full bg-[#183D2B] text-[#F7F2E8] flex flex-col justify-between p-8 sm:p-12 overflow-hidden">
        <SafeImage
          src={DEMO_IMAGES.fieldsSunrise}
          alt="Sunrise across green JAYGIT agricultural terraces"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#122D20]/92 via-[#183D2B]/55 to-[#183D2B]/65" />

        <div className="relative z-10">
          <JaygitLogo size={42} variant="light" />
        </div>

        <div className="relative z-10 max-w-md mt-12">
          <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF67]">Guest Sanctuary Portal</p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold leading-tight">
            Welcome Back to Countryside Calm
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#F7F2E8]/85 leading-relaxed">
            Manage your farmhouse stays, lakeside camping requests, personalized day plans, and printable booking summaries in one peaceful place.
          </p>
        </div>
      </div>

      {/* Right Split: Clean Login / Registration Form */}
      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-12 bg-[#F7F2E8] dark:bg-[#112219]">
        <div className="w-full max-w-md">
          {/* Mode Switcher */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#EFE8DA] dark:bg-[#183124] mb-7">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-md transition-colors ${
                mode === 'login'
                  ? 'bg-[#FFFFFF] dark:bg-[#234734] text-[#183D2B] dark:text-[#F7F2E8] shadow-sm'
                  : 'text-[#252B25]/70 dark:text-[#F4EDE0]/70'
              }`}
            >
              Customer Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-md transition-colors ${
                mode === 'register'
                  ? 'bg-[#FFFFFF] dark:bg-[#234734] text-[#183D2B] dark:text-[#F7F2E8] shadow-sm'
                  : 'text-[#252B25]/70 dark:text-[#F4EDE0]/70'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* One-Click Demo Customer Login */}
          <div className="mb-6 p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#D4AF67]/45">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#789461] dark:text-[#D4AF67]">
                  Try Without Personal Details
                </p>
                <p className="mt-1 text-xs text-[#252B25]/75 dark:text-[#F4EDE0]/75">
                  Explore the customer dashboard, pre-seeded stays, and booking flow with our restricted Demo Guest account.
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={loading}
              onClick={handleDemoLogin}
              className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#D4AF67] text-[#183D2B] text-sm font-semibold hover:bg-[#e1be79] transition-colors disabled:opacity-60"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>One-Click Demo Customer Login</span>
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 p-3.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-sm"
            >
              {error}
            </div>
          )}

          {mode === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="login-email" className="block text-xs font-semibold mb-1.5">
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm((s) => ({ ...s, email: e.target.value }))}
                  placeholder="guest@example.com"
                  className="w-full px-4 py-3 text-sm rounded-lg bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 outline-none focus:border-[#183D2B] dark:focus:border-[#D4AF67]"
                />
              </div>

              <div>
                <label htmlFor="login-password" className="block text-xs font-semibold mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm((s) => ({ ...s, password: e.target.value }))}
                    placeholder="Enter your password"
                    className="w-full px-4 py-3 pr-11 text-sm rounded-lg bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 outline-none focus:border-[#183D2B] dark:focus:border-[#D4AF67]"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#252B25]/60 dark:text-[#F4EDE0]/60"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={loginForm.rememberMe}
                    onChange={(e) => setLoginForm((s) => ({ ...s, rememberMe: e.target.checked }))}
                    className="rounded accent-[#183D2B]"
                  />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotInfo((prev) => !prev)}
                  className="text-[#183D2B] dark:text-[#D4AF67] hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              {showForgotInfo && (
                <div className="p-3 rounded-lg bg-[#EFE8DA] dark:bg-[#183124] text-xs flex items-start gap-2 text-[#252B25]/80 dark:text-[#F4EDE0]/80">
                  <Info className="w-4 h-4 text-[#C49A6C] shrink-0 mt-0.5" />
                  <span>
                    Email-based password recovery is not configured in this trial demo mode. Use One-Click Demo Customer Login or register a new test account.
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
              >
                {loading ? 'Signing in...' : 'Login'}
              </button>

              <p className="text-center text-xs text-[#252B25]/70 dark:text-[#F4EDE0]/70 pt-2">
                Are you an administrator?{' '}
                <Link to="/admin" className="font-semibold text-[#183D2B] dark:text-[#D4AF67] hover:underline">
                  Go to Administrator Portal
                </Link>
              </p>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label htmlFor="reg-name" className="block text-xs font-semibold mb-1.5">
                  Full Name *
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={regForm.fullName}
                  onChange={(e) => setRegForm((s) => ({ ...s, fullName: e.target.value }))}
                  placeholder="Your full name"
                  className="w-full px-4 py-2.5 text-sm rounded-lg bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="reg-email" className="block text-xs font-semibold mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    value={regForm.email}
                    onChange={(e) => setRegForm((s) => ({ ...s, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 text-sm rounded-lg bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="reg-mobile" className="block text-xs font-semibold mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    id="reg-mobile"
                    type="tel"
                    required
                    value={regForm.mobile}
                    onChange={(e) => setRegForm((s) => ({ ...s, mobile: e.target.value }))}
                    placeholder="+91 90000 00000"
                    className="w-full px-4 py-2.5 text-sm rounded-lg bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="reg-pass" className="block text-xs font-semibold mb-1.5">
                    Password (min 8 chars) *
                  </label>
                  <input
                    id="reg-pass"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={regForm.password}
                    onChange={(e) => setRegForm((s) => ({ ...s, password: e.target.value }))}
                    className="w-full px-4 py-2.5 text-sm rounded-lg bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="reg-confirm" className="block text-xs font-semibold mb-1.5">
                    Confirm Password *
                  </label>
                  <input
                    id="reg-confirm"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={regForm.confirmPassword}
                    onChange={(e) => setRegForm((s) => ({ ...s, confirmPassword: e.target.value }))}
                    className="w-full px-4 py-2.5 text-sm rounded-lg bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 outline-none"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2.5 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={regForm.acceptTerms}
                  onChange={(e) => setRegForm((s) => ({ ...s, acceptTerms: e.target.checked }))}
                  className="mt-0.5 rounded accent-[#183D2B]"
                />
                <span className="text-[#252B25]/80 dark:text-[#F4EDE0]/80">
                  I understand this is a JAYGIT Farm House demonstration account and agree to the Terms & Conditions.
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
              >
                {loading ? 'Creating Account...' : 'Create Customer Account'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
