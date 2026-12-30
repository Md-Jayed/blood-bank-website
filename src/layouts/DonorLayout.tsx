import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  IdCard,
  History,
  Bell,
  LogOut,
  Menu,
  X,
  ArrowLeft,
  ToggleRight,
  ToggleLeft,
} from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { AvatarMonogram } from '../components/common/AvatarMonogram';
import { useDemoApp } from '../context/DemoAppContext';
import { useToast } from '../components/common/ToastProvider';

const DONOR_NAV = [
  { label: 'ওভারভিউ', to: '/donor-dashboard', icon: LayoutDashboard, end: true },
  { label: 'আমার প্রোফাইল', to: '/donor-dashboard/profile', icon: User },
  { label: 'ডিজিটাল ডোনার আইডি', to: '/donor-dashboard/id-card', icon: IdCard },
  { label: 'রক্তদানের ইতিহাস', to: '/donor-dashboard/donations', icon: History },
  { label: 'নোটিফিকেশন', to: '/donor-dashboard/notifications', icon: Bell },
];

export const DonorLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { currentDonor, toggleCurrentDonorAvailability } = useDemoApp();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleToggle = () => {
    toggleCurrentDonorAvailability();
    showToast(
      currentDonor.available
        ? 'ডেমো স্ট্যাটাস পরিবর্তন: বিশ্রামে আছেন'
        : 'ডেমো স্ট্যাটাস পরিবর্তন: রক্তদানে প্রস্তুত',
      'info'
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F7FB] flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-[#682D91]/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-[#682D91] text-white flex flex-col shrink-0 transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 px-5 border-b border-white/10 flex items-center justify-between">
          <Link to="/" onClick={() => setSidebarOpen(false)}>
            <BrandLogo variant="light" />
          </Link>
          <button
            type="button"
            className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/10"
            onClick={() => setSidebarOpen(false)}
            aria-label="বন্ধ করুন"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <AvatarMonogram name={currentDonor.name} color="#ED1C24" size="md" />
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate">{currentDonor.name}</div>
              <div className="text-xs text-slate-300 font-en">
                {currentDonor.bloodGroup} · {currentDonor.donorCode}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleToggle}
            className="mt-4 w-full flex items-center justify-between px-3 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium transition-colors"
          >
            <span>{currentDonor.available ? 'রক্তদানে প্রস্তুত' : 'বিশ্রামে আছেন'}</span>
            {currentDonor.available ? (
              <ToggleRight className="w-5 h-5 text-[#2ED573]" />
            ) : (
              <ToggleLeft className="w-5 h-5 text-amber-300" />
            )}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {DONOR_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#ED1C24] text-white'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>মূল ওয়েবসাইটে ফিরুন</span>
          </Link>
          <button
            type="button"
            onClick={() => {
              showToast('ডেমো সেশন থেকে প্রস্থান করেছেন', 'info');
              navigate('/');
            }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-200 hover:bg-white/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>লগআউট (ডেমো)</span>
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#682D91] hover:bg-slate-100"
              aria-label="সাইডবার খুলুন"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-[#682D91] truncate">
                রক্তদাতা ড্যাশবোর্ড
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline text-xs text-slate-500">
              ফ্রন্টএন্ড ডেমো ডেটা
            </span>
            <Link
              to="/donor-dashboard/id-card"
              className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#682D91] text-white hover:bg-[#4F1F70] transition-colors whitespace-nowrap"
            >
              আইডি কার্ড দেখুন
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
