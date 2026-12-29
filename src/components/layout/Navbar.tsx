import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Calculator,
  ChevronDown,
  LayoutDashboard,
  MapPin,
  Menu,
  Newspaper,
  Clock,
  Search,
} from "lucide-react";
import { Logo } from "../common/Logo";
import { PrimaryButton } from "../common/PrimaryButton";
import { MobileMenu } from "./MobileMenu";
import { QuickSearch } from "../common/QuickSearch";
import { useMember } from "../../context/MemberContext";

const mainLinks = [
  { label: "About", to: "/about" },
  { label: "Programs", to: "/programs" },
  { label: "Schedule", to: "/schedule" },
  { label: "Trainers", to: "/trainers" },
  { label: "Membership", to: "/membership" },
];

const exploreLinks = [
  { label: "Fitness Journal", to: "/journal", icon: Newspaper, desc: "Articles, tips & training guides" },
  { label: "Goal Calculator", to: "/calculator", icon: Calculator, desc: "BMI & daily calorie estimates" },
  { label: "Member Dashboard", to: "/dashboard", icon: LayoutDashboard, desc: "Your demo profile & bookings" },
  { label: "Contact & Location", to: "/contact", icon: MapPin, desc: "Hours, FAQs & demo club address" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const location = useLocation();
  const { state } = useMember();

  const isExploreActive = exploreLinks.some((l) => location.pathname.startsWith(l.to));

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const doc = document.documentElement;
          const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
          setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((s) => !s);
      } else if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName?.toLowerCase();
        const isTyping = tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable;
        if (!isTyping) {
          e.preventDefault();
          setSearchOpen(true);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const savedCount =
    state.joinedPrograms.length + state.classBookings.length + state.trainerBookings.length;

  return (
    <>
      <header className="sticky top-0 z-50 w-full">
        {/* Top utility strip — hidden once user scrolls */}
        <div
          className={`hidden overflow-hidden bg-[#0b0c0d] border-b border-white/5 transition-all duration-300 lg:block ${
            scrolled ? "max-h-0 opacity-0 border-transparent" : "max-h-10 opacity-100"
          }`}
        >
          <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between px-6 xl:px-10 text-[11px] text-fog">
            <Link to="/contact" className="inline-flex items-center gap-1.5 transition-colors hover:text-lime">
              <MapPin className="h-3 w-3 text-lime" />
              <span>480 Forge District Blvd · Austin (Demo Address)</span>
            </Link>
            <div className="flex items-center gap-6">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3 w-3 text-lime" />
                Open Mon–Fri 5:30 AM – 11:00 PM (Demo Hours)
              </span>
              <span className="h-3 w-px bg-white/15" aria-hidden="true" />
              <Link to="/calculator" className="font-mono uppercase tracking-wider text-lime hover:underline">
                Try Goal Calculator →
              </Link>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div
          className={`w-full transition-all duration-300 ${
            scrolled
              ? "bg-obsidian border-b border-white/10 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.7)]"
              : "bg-obsidian/92 backdrop-blur-md border-b border-white/5"
          }`}
        >
          <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-3.5 sm:px-6 lg:px-6 xl:px-10 lg:py-4">
            <Logo size="md" className="shrink-0" />

            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
              {mainLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `relative px-2.5 py-2 font-heading text-xs font-semibold uppercase tracking-[0.13em] transition-colors xl:px-3.5 ${
                      isActive ? "text-lime" : "text-white/85 hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-lime xl:left-3.5 xl:right-3.5" aria-hidden="true" />}
                    </>
                  )}
                </NavLink>
              ))}

              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => {
                  if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
                  setDropdownOpen(true);
                }}
                onMouseLeave={() => {
                  hoverTimeoutRef.current = setTimeout(() => setDropdownOpen(false), 200);
                }}
              >
                <button
                  type="button"
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                  onClick={() => setDropdownOpen((o) => !o)}
                  className={`relative flex items-center gap-1.5 px-2.5 py-2 font-heading text-xs font-semibold uppercase tracking-[0.13em] transition-colors cursor-pointer xl:px-3.5 ${
                    isExploreActive || dropdownOpen ? "text-lime" : "text-white/85 hover:text-white"
                  }`}
                >
                  Explore
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                  />
                  {isExploreActive && <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-lime" aria-hidden="true" />}
                </button>

                {dropdownOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-full mt-3 w-80 overflow-hidden rounded-sm border border-white/15 bg-graphite p-2 shadow-2xl backdrop-blur-xl"
                  >
                    {exploreLinks.map((item) => {
                      const Icon = item.icon;
                      const active = location.pathname.startsWith(item.to);
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          role="menuitem"
                          className={`flex items-start gap-3.5 rounded-sm p-3 transition-colors ${
                            active ? "bg-lime/10" : "hover:bg-white/5"
                          }`}
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-obsidian text-lime">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span>
                            <span className="block font-heading text-sm font-semibold uppercase tracking-wider text-white">
                              {item.label}
                            </span>
                            <span className="mt-0.5 block text-xs text-fog">{item.desc}</span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            </nav>

            <div className="hidden lg:flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Open quick search (keyboard shortcut Ctrl K)"
                title="Quick Search (Ctrl+K)"
                className="flex h-10 w-10 items-center justify-center gap-1.5 rounded-sm border border-white/15 bg-white/[0.03] text-fog transition-colors hover:border-lime hover:text-white xl:w-auto xl:px-3 cursor-pointer"
              >
                <Search className="h-4 w-4 shrink-0" />
                <kbd className="hidden font-mono text-[10px] text-fog/80 xl:inline">Ctrl K</kbd>
              </button>
              <Link
                to="/dashboard"
                title="Member Dashboard"
                aria-label={`Member Dashboard${savedCount > 0 ? `, ${savedCount} saved items` : ""}`}
                className={`relative flex h-10 w-10 items-center justify-center rounded-sm border transition-colors ${
                  location.pathname.startsWith("/dashboard")
                    ? "border-lime bg-lime/10 text-lime"
                    : "border-white/15 bg-white/[0.03] text-white hover:border-lime hover:text-lime"
                }`}
              >
                <LayoutDashboard className="h-4 w-4" />
                {savedCount > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-lime px-1 font-mono text-[10px] font-bold text-obsidian">
                    {savedCount > 99 ? "99+" : savedCount}
                  </span>
                )}
              </Link>
              <PrimaryButton to="/membership" size="sm" showArrow>
                Join Now
              </PrimaryButton>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Open quick search"
                className="flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-lime hover:text-lime cursor-pointer"
              >
                <Search className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
                onClick={() => setMobileOpen(true)}
                className="flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-lime hover:text-lime cursor-pointer"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
          {/* Scroll progress indicator */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-lime"
            style={{
              transform: `scaleX(${scrollProgress})`,
              opacity: scrolled && scrollProgress > 0.005 ? 1 : 0,
            }}
          />
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <QuickSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
