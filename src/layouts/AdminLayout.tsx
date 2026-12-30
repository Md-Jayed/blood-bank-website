import React, { useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Droplets,
  AlertOctagon,
  Newspaper,
  CalendarRange,
  FileText,
  HeartHandshake,
  HandHelping,
  Wallet,
  Hospital,
  MessageSquareHeart,
  Shield,
  BellRing,
  BarChart3,
  ScrollText,
  Settings,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Bell,
  ChevronDown,
  ExternalLink,
  LogOut,
  Eye,
} from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { AvatarMonogram } from '../components/common/AvatarMonogram';
import { useDemoApp } from '../context/DemoAppContext';
import { DemoRole } from '../types';
import { useToast } from '../components/common/ToastProvider';

interface AdminNavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  end?: boolean;
  roles: DemoRole[];
}

const ADMIN_NAV: AdminNavItem[] = [
  { label: 'ড্যাশবোর্ড', to: '/admin', icon: LayoutDashboard, end: true, roles: ['super_admin', 'editor', 'contributor'] },
  { label: 'রক্তদাতা ব্যবস্থাপনা', to: '/admin/donors', icon: Users, roles: ['super_admin', 'editor'] },
  { label: 'রক্তের আবেদন', to: '/admin/blood-requests', icon: Droplets, roles: ['super_admin', 'editor'] },
  { label: 'জরুরি আবেদনসমূহ', to: '/admin/emergency-requests', icon: AlertOctagon, roles: ['super_admin', 'editor'] },
  { label: 'কার্যক্রম ও পোস্ট', to: '/admin/activities', icon: Newspaper, roles: ['super_admin', 'editor', 'contributor'] },
  { label: 'ক্যাম্পেইন ব্যবস্থাপনা', to: '/admin/campaigns', icon: CalendarRange, roles: ['super_admin', 'editor', 'contributor'] },
  { label: 'ব্লাড রিপোর্ট', to: '/admin/blood-reports', icon: FileText, roles: ['super_admin', 'editor'] },
  { label: 'স্বেচ্ছাসেবক', to: '/admin/volunteers', icon: HeartHandshake, roles: ['super_admin'] },
  { label: 'উপকারভোগী তালিকা', to: '/admin/beneficiaries', icon: HandHelping, roles: ['super_admin'] },
  { label: 'তহবিল ও ব্যয়', to: '/admin/finance', icon: Wallet, roles: ['super_admin'] },
  { label: 'হাসপাতাল ও অ্যাম্বুলেন্স', to: '/admin/directory', icon: Hospital, roles: ['super_admin', 'editor'] },
  { label: 'কৃতজ্ঞতা ওয়াল', to: '/admin/gratitude', icon: MessageSquareHeart, roles: ['super_admin', 'editor'] },
  { label: 'ব্যবহারকারী ও রোল', to: '/admin/users', icon: Shield, roles: ['super_admin'] },
  { label: 'রিমাইন্ডার ব্যবস্থাপনা', to: '/admin/reminders', icon: BellRing, roles: ['super_admin'] },
  { label: 'অ্যানালিটিক্স ও রিপোর্ট', to: '/admin/analytics', icon: BarChart3, roles: ['super_admin', 'editor'] },
  { label: 'অ্যাক্টিভিটি লগ', to: '/admin/activity-logs', icon: ScrollText, roles: ['super_admin'] },
  { label: 'ওয়েবসাইট সেটিংস', to: '/admin/settings', icon: Settings, roles: ['super_admin'] },
];

const ROLE_LABELS: Record<DemoRole, string> = {
  super_admin: 'Super Admin',
  editor: 'Editor',
  contributor: 'Contributor',
  guest: 'Guest',
};

export const AdminLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');

  const { demoRole, setDemoRole, bloodRequests, gratitudeMessages } = useDemoApp();
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  const visibleNav = useMemo(
    () => ADMIN_NAV.filter((item) => item.roles.includes(demoRole)),
    [demoRole]
  );

  const currentTitle = useMemo(() => {
    const match = ADMIN_NAV.find((item) =>
      item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)
    );
    return match?.label || 'অ্যাডমিন প্যানেল';
  }, [location.pathname]);

  const pendingUrgentCount = bloodRequests.filter((r) => r.status === 'জরুরি' || r.status === 'অপেক্ষমাণ').length;
  const pendingGratitudeCount = gratitudeMessages.filter((g) => g.status === 'অপেক্ষমাণ').length;

  const handleRoleChange = (role: DemoRole) => {
    setDemoRole(role);
    showToast(`DEMO ROLE PREVIEW: ${ROLE_LABELS[role]} ভিউ সক্রিয় করা হয়েছে`, 'info');
    if (role === 'guest') {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7FB] flex">
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-[#682D91]/50 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen bg-[#682D91] text-white flex flex-col shrink-0 transition-all duration-200 ${
          collapsed ? 'lg:w-[76px]' : 'lg:w-64'
        } w-64 ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="h-16 px-4 border-b border-white/10 flex items-center justify-between gap-2">
          <Link to="/admin" onClick={() => setMobileOpen(false)} className="overflow-hidden">
            <BrandLogo variant="light" compact={collapsed} />
          </Link>
          <button
            type="button"
            className="hidden lg:inline-flex p-1.5 rounded-lg text-slate-300 hover:bg-white/10 transition-colors"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'সাইডবার প্রসারিত করুন' : 'সাইডবার সংকুচিত করুন'}
          >
            {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
          <button
            type="button"
            className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/10"
            onClick={() => setMobileOpen(false)}
            aria-label="বন্ধ করুন"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Demo role preview block inside sidebar */}
        {!collapsed && (
          <div className="px-4 py-3 border-b border-white/10 bg-[#4F1F70]">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-300 mb-1.5">
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span className="font-en tracking-wide">DEMO ROLE PREVIEW</span>
            </div>
            <select
              value={demoRole}
              onChange={(e) => handleRoleChange(e.target.value as DemoRole)}
              aria-label="ডেমো রোল নির্বাচন"
              className="w-full px-2.5 py-1.5 text-xs font-medium rounded-lg bg-white/10 border border-white/15 text-white focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
            >
              <option value="super_admin" className="text-[#682D91]">Super Admin (সব মেনু)</option>
              <option value="editor" className="text-[#682D91]">Editor (কনটেন্ট ও আবেদন)</option>
              <option value="contributor" className="text-[#682D91]">Contributor (খসড়া ও ক্যাম্পেইন)</option>
              <option value="guest" className="text-[#682D91]">Guest (পাবলিক ওয়েবসাইট)</option>
            </select>
            <p className="mt-1.5 text-[10px] text-slate-400 leading-snug">
              কেবল ইন্টারফেস প্রদর্শনের জন্য; প্রকৃত নিরাপত্তা নয়।
            </p>
          </div>
        )}

        <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-0.5">
          {visibleNav.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                title={collapsed ? item.label : undefined}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#ED1C24] text-white'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  } ${collapsed ? 'justify-center' : ''}`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10">
          <Link
            to="/"
            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-colors ${
              collapsed ? 'justify-center' : ''
            }`}
          >
            <ExternalLink className="w-4 h-4 shrink-0" />
            {!collapsed && <span>পাবলিক ওয়েবসাইট</span>}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#682D91] hover:bg-slate-100"
              aria-label="মেনু খুলুন"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0 flex items-center gap-2 text-sm">
              <span className="hidden sm:inline text-slate-400">অ্যাডমিন</span>
              <span className="hidden sm:inline text-slate-300">/</span>
              <h1 className="font-bold text-[#682D91] truncate">{currentTitle}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (quickSearch.trim()) {
                  navigate(`/admin/donors?q=${encodeURIComponent(quickSearch.trim())}`);
                }
              }}
              className="hidden md:flex items-center relative"
            >
              <Search className="w-4 h-4 text-slate-400 absolute left-3" />
              <input
                type="search"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                placeholder="রক্তদাতা খুঁজুন..."
                className="pl-9 pr-3 py-1.5 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#682D91] focus:outline-none w-52 transition-colors"
              />
            </form>

            {/* Notification dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((o) => !o);
                  setProfileOpen(false);
                }}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 relative transition-colors"
                aria-label="বিজ্ঞপ্তি"
              >
                <Bell className="w-5 h-5" />
                {pendingUrgentCount + pendingGratitudeCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#ED1C24]" />
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 p-3 z-50">
                  <div className="text-xs font-bold text-[#682D91] px-2 pb-2 border-b border-slate-100">
                    সাম্প্রতিক নোটিফিকেশন (ডেমো)
                  </div>
                  <div className="divide-y divide-slate-100 text-xs mt-1">
                    <Link
                      to="/admin/emergency-requests"
                      onClick={() => setNotifOpen(false)}
                      className="block p-2 hover:bg-slate-50 rounded-lg"
                    >
                      <div className="font-semibold text-[#ED1C24]">জরুরি রক্তের আবেদন অপেক্ষমাণ</div>
                      <div className="text-slate-500 mt-0.5">{pendingUrgentCount}টি আবেদন পর্যালোচনার প্রয়োজন</div>
                    </Link>
                    <Link
                      to="/admin/gratitude"
                      onClick={() => setNotifOpen(false)}
                      className="block p-2 hover:bg-slate-50 rounded-lg"
                    >
                      <div className="font-semibold text-[#682D91]">কৃতজ্ঞতা বার্তা মডারেশন</div>
                      <div className="text-slate-500 mt-0.5">{pendingGratitudeCount}টি নতুন বার্তা অনুমোদনের অপেক্ষায়</div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Profile dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((o) => !o);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <AvatarMonogram name="রায়হান কবির" color="#682D91" size="sm" />
                <span className="hidden sm:inline text-xs font-semibold text-[#682D91] font-en">
                  {ROLE_LABELS[demoRole]}
                </span>
                <ChevronDown className="w-4 h-4 text-slate-500" />
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 text-sm">
                  <div className="px-3 py-2 border-b border-slate-100 mb-1">
                    <div className="font-semibold text-[#682D91]">রায়হান কবির</div>
                    <div className="text-xs text-slate-500 font-en">{ROLE_LABELS[demoRole]} (Demo)</div>
                  </div>
                  <Link
                    to="/admin/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-50"
                  >
                    <Settings className="w-4 h-4" />
                    <span>সেটিংস</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      showToast('ডেমো অ্যাডমিন সেশন থেকে বের হয়েছেন', 'info');
                      navigate('/');
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[#ED1C24] hover:bg-red-50"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>লগআউট (ডেমো)</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
