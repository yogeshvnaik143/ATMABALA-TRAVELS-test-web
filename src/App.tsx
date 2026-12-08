import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp';

const Home = lazy(() => import('./pages/Home'));
const Travels = lazy(() => import('./pages/Travels'));
const Stays = lazy(() => import('./pages/Stays'));
const Insurance = lazy(() => import('./pages/Insurance'));
const DigitalPoint = lazy(() => import('./pages/DigitalPoint'));

function ScrollToTopAndTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    const titles: Record<string, string> = {
      '/': 'Atmabala Gokarna – Travels, Stays, Insurance & Digital Point',
      '/travels': 'Atmabala Travels Gokarna – Airport Cabs, Fleet & Sightseeing',
      '/stays': 'Atmabala Stays Gokarna – Homestays, Beach Cottages & Lodges',
      '/insurance': 'Welcome Point Insurance Gokarna – Motor, Health & Term Cover',
      '/digital': 'Welcome Digital Point Gokarna – Gram One, CSC, Exams & Prints',
    };
    document.title = titles[pathname] || titles['/'];
  }, [pathname]);

  return null;
}

function PageLoader() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-6">
      <div className="space-y-2 text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#FF6500] border-t-transparent" />
        <p className="tabular-data text-xs text-[#475569] dark:text-[#94A3B8]">
          Loading Atmabala Portal...
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <BrowserRouter>
          <ScrollToTopAndTitle />
          <div className="flex min-h-screen flex-col bg-[#F6F8FA] text-[#0B1220] transition-colors duration-200 dark:bg-black dark:text-[#F8FAFC]">
            <Navbar />
            <main className="flex-1">
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/travels" element={<Travels />} />
                  <Route path="/stays" element={<Stays />} />
                  <Route path="/rooms" element={<Navigate to="/stays" replace />} />
                  <Route path="/insurance" element={<Insurance />} />
                  <Route path="/digital" element={<DigitalPoint />} />
                  <Route path="/digital-point" element={<Navigate to="/digital" replace />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
            <FloatingWhatsApp />
          </div>
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
}
