import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import './Layout.css';

/**
 * Shared application shell ensuring consistent Navbar and Footer across all pages.
 * Automatically scrolls to the top when navigating between routes.
 */
function Layout({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="app-shell__main">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
