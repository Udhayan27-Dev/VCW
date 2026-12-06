import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../../utils/gsap';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppFAB from '../UI/WhatsAppFAB';
import ScrollToTop from '../UI/ScrollToTop';
import MobileCTABar from '../UI/MobileCTABar';

const Layout = () => {
  const location = useLocation();

  /* Buttery smooth scrolling, wired into ScrollTrigger */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    window.__vcwLenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }

    return () => {
      window.removeEventListener('load', refresh);
      gsap.ticker.remove(raf);
      lenis.destroy();
      delete window.__vcwLenis;
    };
  }, []);

  return (
    <div className="layout-wrapper">
      <Navbar />

      <main className="main-content">
        <AnimatePresence mode="wait">
          {/* Opacity-only transition: transforms here would break ScrollTrigger pinning */}
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      
      <WhatsAppFAB />
      <ScrollToTop />
      <MobileCTABar />
    </div>
  );
};

export default Layout;
