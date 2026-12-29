import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { ScrollToTop, RouteScrollHandler } from "../components/common/ScrollToTop";

export function MainLayout() {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-obsidian text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-sm focus:bg-lime focus:px-4 focus:py-3 focus:font-heading focus:text-sm focus:font-bold focus:text-obsidian"
      >
        Skip to main content
      </a>
      <RouteScrollHandler />
      <Navbar />
      <main id="main-content" className="flex-1">
        <div key={pathname} className="animate-fade-in">
          <Outlet />
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
