import React, { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Menu,
  X,
  PhoneCall,
  Mail,
  MapPin,
  ArrowRight,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { useDemoApp } from '../context/DemoAppContext';

const PUBLIC_NAV = [
  { label: 'হোম', to: '/' },
  { label: 'রক্তদাতা খুঁজুন', to: '/find-donors' },
  { label: 'রক্তের আবেদন', to: '/blood-request' },
  { label: 'আমাদের কার্যক্রম', to: '/activities' },
  { label: 'ক্যাম্পেইন', to: '/campaigns' },
  { label: 'রক্ত সচেতনতা', to: '/blood-awareness' },
  { label: 'আমাদের সম্পর্কে', to: '/about' },
  { label: 'যোগাযোগ', to: '/contact' },
];

export const PublicLayout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { settings } = useDemoApp();
  const location = useLocation();

  React.useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7FB] text-[#682D91]">
      {/* Emergency announcement strip */}
      <div className="bg-[#682D91] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0 truncate">
            <AlertCircle className="w-3.5 h-3.5 text-[#F87171] shrink-0" />
            <span className="truncate">{settings.emergencyHeadline}</span>
          </div>
          <Link
            to="/emergency-requests"
            className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:text-amber-200 whitespace-nowrap shrink-0 transition-colors"
          >
            <span>জরুরি তালিকা</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Sticky main navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" aria-label="এইচবিবি ওয়েলফেয়ার অ্যাসোসিয়েশন হোম">
            <BrandLogo />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-5 text-sm font-medium text-slate-600">
            {PUBLIC_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#682D91] ${
                    isActive
                      ? 'text-[#ED1C24] font-semibold after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#ED1C24] after:rounded-full'
                      : ''
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <Link
              to="/login"
              className="px-3.5 py-2 text-sm font-medium text-[#682D91] hover:text-[#ED1C24] transition-colors whitespace-nowrap shrink-0"
            >
              লগইন
            </Link>
            <Link
              to="/donor-registration"
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#ED1C24] text-white hover:bg-[#C41219] transition-colors whitespace-nowrap shrink-0"
            >
              রক্তদাতা হোন
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="xl:hidden p-2 rounded-lg text-[#682D91] hover:bg-slate-100 transition-colors shrink-0"
            aria-label="মেনু খুলুন"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile slide-out drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 xl:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#682D91]/50"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white shadow-2xl flex flex-col"
            >
              <div className="h-16 px-5 border-b border-slate-100 flex items-center justify-between">
                <BrandLogo />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
                  aria-label="মেনু বন্ধ করুন"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
                {PUBLIC_NAV.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-red-50 text-[#ED1C24] font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <div className="pt-4 mt-4 border-t border-slate-100 space-y-1">
                  <p className="px-3 pb-1 text-xs font-semibold text-slate-400">দ্রুত সেবা ও পোর্টাল</p>
                  <Link to="/emergency-poster" className="block px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-50">
                    জরুরি পোস্টার জেনারেটর
                  </Link>
                  <Link to="/blood-report" className="block px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-50">
                    রক্তের গ্রুপ রিপোর্ট অনুসন্ধান
                  </Link>
                  <Link to="/hospitals" className="block px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-50">
                    হাসপাতাল ও অ্যাম্বুলেন্স
                  </Link>
                  <Link to="/volunteer" className="block px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-50">
                    স্বেচ্ছাসেবক হন
                  </Link>
                  <Link to="/donor-dashboard" className="block px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-50">
                    ডোনার ড্যাশবোর্ড (ডেমো)
                  </Link>
                  <Link to="/admin" className="block px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-50">
                    অ্যাডমিন ড্যাশবোর্ড (ডেমো)
                  </Link>
                </div>
              </nav>
              <div className="p-4 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                <Link
                  to="/login"
                  className="py-2.5 text-center text-sm font-semibold rounded-lg border border-slate-200 text-[#682D91]"
                >
                  লগইন
                </Link>
                <Link
                  to="/donor-registration"
                  className="py-2.5 text-center text-sm font-semibold rounded-lg bg-[#ED1C24] text-white"
                >
                  রক্তদাতা হোন
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main page content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#682D91] text-slate-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-4">
              <BrandLogo variant="light" full />
              <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
                বাংলাদেশের স্বেচ্ছাসেবী রক্তদান, থ্যালাসেমিয়া সচেতনতা, জরুরি রক্তের আবেদন এবং মানবিক সমাজকল্যাণে নিবেদিত অরাজনৈতিক সংগঠন।
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Link
                  to="/donor-dashboard"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-white/10 hover:bg-white/15 text-white transition-colors"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  ডোনার পোর্টাল (ডেমো)
                </Link>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-white/10 hover:bg-white/15 text-white transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  অ্যাডমিন প্যানেল (ডেমো)
                </Link>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-4">দ্রুত লিংক</h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li><Link to="/find-donors" className="hover:text-white transition-colors">রক্তদাতা খুঁজুন</Link></li>
                <li><Link to="/emergency-requests" className="hover:text-white transition-colors">জরুরি রক্তের আবেদন</Link></li>
                <li><Link to="/emergency-poster" className="hover:text-white transition-colors">জরুরি পোস্টার জেনারেটর</Link></li>
                <li><Link to="/blood-report" className="hover:text-white transition-colors">রক্তের গ্রুপ রিপোর্ট অনুসন্ধান</Link></li>
                <li><Link to="/hospitals" className="hover:text-white transition-colors">হাসপাতাল ও অ্যাম্বুলেন্স ডিরেক্টরি</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-4">সংগঠন ও সেবা</h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li><Link to="/activities" className="hover:text-white transition-colors">আমাদের মানবিক কার্যক্রম</Link></li>
                <li><Link to="/campaigns" className="hover:text-white transition-colors">ক্যাম্পেইনসমূহ</Link></li>
                <li><Link to="/campaign-application" className="hover:text-white transition-colors">ক্যাম্পেইন আয়োজনের আবেদন</Link></li>
                <li><Link to="/blood-awareness" className="hover:text-white transition-colors">রক্ত সচেতনতা ব্লগ</Link></li>
                <li><Link to="/volunteer" className="hover:text-white transition-colors">স্বেচ্ছাসেবক হিসেবে যুক্ত হোন</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-4">যোগাযোগ (নমুনা তথ্য)</h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F87171] shrink-0 mt-0.5" />
                  <span>{settings.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <PhoneCall className="w-4 h-4 text-[#F87171] shrink-0" />
                  <span className="tabular-nums">{settings.sampleHotline}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#F87171] shrink-0" />
                  <span className="font-en text-xs sm:text-sm break-all">{settings.email}</span>
                </li>
              </ul>
              <div className="mt-4 pt-4 border-t border-white/10 text-xs text-slate-400">
                জরুরি তথ্য: এটি প্রদর্শনের উদ্দেশ্যে তৈরি ফ্রন্টএন্ড সংস্করণ; কোনো বাস্তব জরুরি হটলাইন নয়।
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>© ২০২৬ এইচবিবি ওয়েলফেয়ার অ্যাসোসিয়েশন। সর্বস্বত্ব সংরক্ষিত (ফ্রন্টএন্ড ডেমো সংস্করণ)।</p>
            <div className="flex items-center gap-5">
              <Link to="/privacy" className="hover:text-white transition-colors">গোপনীয়তা নীতি</Link>
              <Link to="/terms" className="hover:text-white transition-colors">ব্যবহারের শর্তাবলি</Link>
              <Link to="/contact" className="hover:text-white transition-colors">সহায়তা</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
