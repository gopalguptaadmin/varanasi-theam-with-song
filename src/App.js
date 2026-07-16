import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { MusicProvider } from './context/MusicContext';
import { useAuth } from './hooks/useAuth';

import Preloader from './components/Preloader/Preloader';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import CursorGlow from './components/CursorGlow/CursorGlow';
import MusicPlayer from './components/MusicPlayer/MusicPlayer';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';

// Lazy-loaded pages for code splitting
const Login = lazy(() => import('./pages/Login/Login'));
const Home = lazy(() => import('./pages/Home/Home'));
const OurStory = lazy(() => import('./pages/OurStory/OurStory'));
const Timeline = lazy(() => import('./pages/Timeline/Timeline'));
const Gallery = lazy(() => import('./pages/Gallery/Gallery'));
const Videos = lazy(() => import('./pages/Videos/Videos'));
const Memories = lazy(() => import('./pages/Memories/Memories'));
const FamilyTreePage = lazy(() => import('./pages/FamilyTreePage/FamilyTreePage'));
const GuestWishesPage = lazy(() => import('./pages/GuestWishesPage/GuestWishesPage'));
const Location = lazy(() => import('./pages/Location/Location'));
const Download = lazy(() => import('./pages/Download/Download'));

gsap.registerPlugin(ScrollTrigger);

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const PageFallback = () => (
  <div style={{
    minHeight: '100vh',
    background: '#141414',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#D4AF37',
    fontSize: '1.5rem',
    fontFamily: 'Cinzel, serif',
    letterSpacing: '0.1em'
  }}>
    Loading...
  </div>
);

const AppContent = () => {
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  // Pre-fetch all page chunks as soon as the user logs in so navigation is instant.
  useEffect(() => {
    if (!isAuthenticated) return;
    import('./pages/Home/Home').catch(() => {});
    import('./pages/OurStory/OurStory').catch(() => {});
    import('./pages/Timeline/Timeline').catch(() => {});
    import('./pages/Gallery/Gallery').catch(() => {});
    import('./pages/Videos/Videos').catch(() => {});
    import('./pages/Memories/Memories').catch(() => {});
    import('./pages/FamilyTreePage/FamilyTreePage').catch(() => {});
    import('./pages/GuestWishesPage/GuestWishesPage').catch(() => {});
    import('./pages/Location/Location').catch(() => {});
    import('./pages/Download/Download').catch(() => {});
  }, [isAuthenticated]);

  useEffect(() => {
    const lenis = new Lenis({
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      // Broadcast for components that need scroll position (works with Lenis smooth scroll)
      window.dispatchEvent(new CustomEvent('lenis-scroll', { detail: e }));
    });

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Preloader />
      <CursorGlow />
      {isAuthenticated && <Navbar />}
      {isAuthenticated && <MusicPlayer />}
      <ScrollToTop />
      {/* Suspense is INSIDE AnimatePresence with the same key so that:
          - the old page keeps its exit animation while the new page loads
          - a lazy-loading new page never hides the still-animating old page */}
      <AnimatePresence mode="wait">
        <Suspense key={location.pathname} fallback={<PageFallback />}>
          <Routes location={location}>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            <Route path="/story" element={<ProtectedRoute><OurStory /></ProtectedRoute>} />
            <Route path="/timeline" element={<ProtectedRoute><Timeline /></ProtectedRoute>} />
            <Route path="/gallery" element={<ProtectedRoute><Gallery /></ProtectedRoute>} />
            <Route path="/videos" element={<ProtectedRoute><Videos /></ProtectedRoute>} />
            <Route path="/memories" element={<ProtectedRoute><Memories /></ProtectedRoute>} />
            <Route path="/family" element={<ProtectedRoute><FamilyTreePage /></ProtectedRoute>} />
            <Route path="/wishes" element={<ProtectedRoute><GuestWishesPage /></ProtectedRoute>} />
            <Route path="/location" element={<ProtectedRoute><Location /></ProtectedRoute>} />
            <Route path="/download" element={<ProtectedRoute><Download /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AnimatePresence>
      {isAuthenticated && <Footer />}
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <MusicProvider>
          <BrowserRouter>
            <AppContent />
          </BrowserRouter>
        </MusicProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
