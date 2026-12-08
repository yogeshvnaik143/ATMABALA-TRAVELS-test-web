import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Car,
  Home as HomeIcon,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  MonitorSmartphone,
  Building2,
  X,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { buildWhatsAppUrl, getContextualWhatsAppMessage } from '../../utils/businessLogic';

const NAV_ITEMS = [
  { label: 'Home', to: '/', accent: '#FF6500', subtitle: 'Master Hub', icon: HomeIcon },
  { label: 'Travels', to: '/travels', accent: '#FF6500', subtitle: 'Cabs & Fleet', icon: Car },
  { label: 'Stays', to: '/stays', accent: '#0D9488', subtitle: 'Rooms & Cottages', icon: Building2 },
  { label: 'Insurance', to: '/insurance', accent: '#2563EB', subtitle: 'Motor, Health & Life', icon: ShieldCheck },
  { label: 'Digital Point', to: '/digital', accent: '#7C3AED', subtitle: 'Gram One & CSC', icon: MonitorSmartphone },
];

export function Navbar() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const activePath =
    location.pathname === '/rooms'
      ? '/stays'
      : location.pathname === '/digital-point'
      ? '/digital'
      : location.pathname;

  const whatsappHref = buildWhatsAppUrl(getContextualWhatsAppMessage(activePath));

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
          scrolled
            ? 'border-[#E2E8F0] bg-[#F6F8FA]/92 py-2.5 dark:border-white/10 dark:bg-black/90'
            : 'border-transparent bg-[#F6F8FA]/80 py-3.5 dark:bg-black/80'
        } backdrop-blur-md`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark + Precision Emblem */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6500]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white dark:border-white/15 dark:bg-[#0A0E17]">
              <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
                <path
                  d="M16 4L27 26H21.6L16 14.4L10.4 26H5L16 4Z"
                  stroke="#FF6500"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path d="M11.5 21H20.5" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
            <span className="font-display text-base font-extrabold tracking-tight text-[#0B1220] dark:text-[#F8FAFC] sm:text-lg">
              Atmabala Gokarna
            </span>
          </Link>

          {/* Zone 2: 5 Single-Line Navigation Links with Animated Sliding Indicator */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePath === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6500] ${
                    isActive
                      ? 'text-[#0B1220] dark:text-white'
                      : 'text-[#475569] hover:text-[#0B1220] dark:text-[#94A3B8] dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-[#E2E8F0] bg-white shadow-xs dark:border-white/15 dark:bg-[#0A0E17]"
                    />
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Theme Toggle + Primary WhatsApp Desk Action */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to IPS Light Mode' : 'Switch to OLED Dark Mode'}
              title={theme === 'dark' ? 'Switch to IPS Light Mode' : 'Switch to OLED Dark Mode'}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0B1220] transition-colors hover:border-slate-300 dark:border-white/12 dark:bg-[#0A0E17] dark:text-[#F8FAFC] dark:hover:border-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6500]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
              )}
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#25D366] px-4 text-xs font-semibold text-black transition-transform hover:brightness-105 active:scale-[0.98] sm:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Desk</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0B1220] dark:border-white/12 dark:bg-[#0A0E17] dark:text-white md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer with 3D Tactile Vertical Switcher Cards */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#F6F8FA] p-5 dark:bg-black md:hidden"
            role="dialog"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4 dark:border-white/10">
              <span className="font-display text-lg font-extrabold text-[#0B1220] dark:text-white">
                Atmabala Gokarna
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0B1220] dark:border-white/15 dark:bg-[#0A0E17] dark:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile Vertical Switcher" className="mt-6 grid grid-cols-1 gap-3">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activePath === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[60px] items-center justify-between rounded-xl border p-4 transition-colors ${
                      isActive
                        ? 'border-[#FF6500] bg-white dark:bg-[#0A0E17]'
                        : 'border-[#E2E8F0] bg-white/80 dark:border-white/10 dark:bg-[#0A0E17]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-lg"
                        style={{ backgroundColor: `${item.accent}1A`, color: item.accent }}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="font-display text-base font-bold text-[#0B1220] dark:text-white">
                          {item.label}
                        </div>
                        <div className="text-xs text-[#475569] dark:text-[#94A3B8]">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#475569] dark:text-[#94A3B8]" />
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto space-y-3 pt-6">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex min-h-[48px] w-full items-center justify-between rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm font-medium text-[#0B1220] dark:border-white/12 dark:bg-[#0A0E17] dark:text-white"
              >
                <span>Display Mode</span>
                <span className="tabular-data text-xs text-[#475569] dark:text-[#94A3B8]">
                  {theme === 'dark' ? 'OLED Dark' : 'IPS Light'}
                </span>
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-sm font-bold text-black"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>Message WhatsApp Desk</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
