import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Contact from './pages/Contact';

/**
 * ScrollToTop
 * ------------------------------------------------------------------
 * Resets scroll position on route change. Without this, navigating
 * to a new page keeps the previous page's scroll offset, which reads
 * as broken on a multi-page site.
 * ------------------------------------------------------------------
 */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window.HTMLElement.prototype ? 'instant' : 'auto' });
  }, [pathname]);
  return null;
}

/**
 * App
 * ------------------------------------------------------------------
 * Root layout: skip link for accessibility, sticky navbar, routed
 * page content, and the shared footer.
 * ------------------------------------------------------------------
 */
export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
}

/**
 * NotFound — simple 404 fallback for unmatched routes.
 */
function NotFound() {
  useEffect(() => {
    document.title = 'Page not found — The Green Bean';
  }, []);

  return (
    <main id="main-content" className="flex flex-1 flex-col items-center justify-center px-6 py-32 text-center">
      <span className="font-display text-6xl font-semibold text-caramel">404</span>
      <h1 className="mt-4 font-display text-2xl font-semibold text-coffee">
        We couldn't find that page.
      </h1>
      <p className="mt-2 max-w-sm text-coffee-light">
        The page you're looking for may have moved. Try heading back to the homepage.
      </p>
      <a
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-coffee px-6 py-3 text-sm font-medium text-cream transition hover:bg-espresso"
      >
        Back to home
      </a>
    </main>
  );
}
