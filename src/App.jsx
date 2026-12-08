import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';

import { CursorProvider } from './context/CursorContext';
import CustomCursor from './components/motion/CustomCursor';
import PageTransition, { labelForPath } from './components/motion/PageTransition';
import MagneticButton from './components/motion/MagneticButton';
import { GearSeal } from './components/graphics/BrandVectors';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';

/* ───────── Lenis momentum scrolling (exposed as window.__lenis) ───────── */
function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    window.__lenis = lenis;
    let frame = 0;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, []);
  return null;
}

/* ───────── Temporary route stubs (replaced in Phases 3 & 4) ───────── */
function StubPage({ title, phase, bg }) {
  return (
    <main
      className="flex min-h-[90svh] flex-col items-center justify-center px-6 pb-24 pt-40 text-center dot-grid"
      style={{ background: bg }}
    >
      <GearSeal size={150} />
      <p className="mt-8 font-mono text-xs font-bold tracking-[0.3em] text-iste-ink">COMING IN PHASE {phase}</p>
      <h1 className="display-xl mt-3 text-iste-ink">{title}</h1>
      <p className="mt-5 max-w-md text-lg font-medium text-iste-body">
        This route is wired up and animating. The full page lands in Phase {phase}.
      </p>
      <div className="mt-8">
        <MagneticButton to="/" variant="navy" size="lg">
          ← Back home
        </MagneticButton>
      </div>
    </main>
  );
}

const EventsStub = () => <StubPage title="EVENTS" phase={3} bg="#FFF0E5" />;
const DomainsStub = () => <StubPage title="DOMAINS" phase={3} bg="#ECE9FF" />;
const TeamStub = () => <StubPage title="TEAM" phase={4} bg="#D9FBEE" />;
const ToolkitStub = () => <StubPage title="TOOLKIT" phase={4} bg="#FFF6C2" />;
const PortalStub = () => <StubPage title="PORTAL" phase={4} bg="#E0F7FF" />;

function NotFound() {
  return (
    <main className="flex min-h-[90svh] flex-col items-center justify-center px-6 pb-24 pt-40 text-center dot-grid">
      <h1 className="display-xl text-iste-ink">404</h1>
      <p className="mt-4 max-w-md text-lg font-medium text-iste-body">That page wandered off. Let’s get you back.</p>
      <div className="mt-8">
        <MagneticButton to="/" variant="orange" size="lg">
          Take me home
        </MagneticButton>
      </div>
    </main>
  );
}

/* ───────── Animated route switcher (curtain wipe between pages) ───────── */
function AnimatedRoutes() {
  const location = useLocation();
  const label = labelForPath(location.pathname);
  const wrap = (node, text = label) => <PageTransition label={text}>{node}</PageTransition>;

  return (
    <AnimatePresence mode="wait" initial>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={wrap(<HomePage />, 'HOME')} />
        <Route path="/events" element={wrap(<EventsStub />, 'EVENTS')} />
        <Route path="/domains" element={wrap(<DomainsStub />, 'DOMAINS')} />
        <Route path="/team" element={wrap(<TeamStub />, 'TEAM')} />
        <Route path="/toolkit" element={wrap(<ToolkitStub />, 'TOOLKIT')} />
        <Route path="/portal" element={wrap(<PortalStub />, 'PORTAL')} />
        <Route path="*" element={wrap(<NotFound />, '404')} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CursorProvider>
        <SmoothScroll />
        <CustomCursor />
        <Navbar />
        <AnimatedRoutes />
        <Footer />
      </CursorProvider>
    </BrowserRouter>
  );
}