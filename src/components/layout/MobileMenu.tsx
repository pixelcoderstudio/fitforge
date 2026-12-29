import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, X, MapPin, Phone } from "lucide-react";
import { Logo } from "../common/Logo";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "../common/SocialIcons";
import { PrimaryButton } from "../common/PrimaryButton";
import { contactInfo } from "../../data/site";

const mobileLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Programs", to: "/programs" },
  { label: "Classes & Schedule", to: "/schedule" },
  { label: "Trainers", to: "/trainers" },
  { label: "Membership Plans", to: "/membership" },
  { label: "Goal Calculator", to: "/calculator" },
  { label: "Member Dashboard", to: "/dashboard" },
  { label: "Fitness Journal", to: "/journal" },
  { label: "Contact Us", to: "/contact" },
];

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-[90] flex flex-col bg-obsidian text-white lg:hidden animate-fade-in"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <Logo size="sm" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-white/5 text-white hover:border-lime hover:text-lime cursor-pointer"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-6">
        <nav aria-label="Mobile menu links" className="space-y-1">
          {mobileLinks.map((link, idx) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center justify-between border-b border-white/[0.07] py-3.5 font-heading text-2xl font-bold uppercase tracking-tight transition-colors sm:text-3xl ${
                  isActive ? "text-lime" : "text-white hover:text-lime"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-baseline gap-4">
                    <span className={`font-mono text-xs font-normal ${isActive ? "text-lime" : "text-fog/50"}`}>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {link.label}
                  </span>
                  <ArrowUpRight className={`h-5 w-5 ${isActive ? "text-lime" : "text-fog/40 group-hover:text-lime"}`} />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-8 grid grid-cols-2 gap-3">
          <Link
            to="/schedule"
            onClick={onClose}
            className="flex items-center justify-center rounded-sm bg-lime px-4 py-3.5 text-center font-heading text-xs font-bold uppercase tracking-wider text-obsidian"
          >
            Book a Class
          </Link>
          <Link
            to="/membership"
            onClick={onClose}
            className="flex items-center justify-center rounded-sm border border-white/25 px-4 py-3.5 text-center font-heading text-xs font-bold uppercase tracking-wider text-white"
          >
            Join Now
          </Link>
        </div>

        <div className="mt-8 space-y-3 text-xs text-fog">
          <p className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
            <span>{contactInfo.addressLine1}, {contactInfo.addressLine2} (Demo)</span>
          </p>
          <p className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-lime" />
            <span>{contactInfo.phone} (Demo)</span>
          </p>
        </div>

        <div className="mt-6 flex items-center gap-3">
          {[
            { label: "Instagram", href: "https://www.instagram.com/", icon: InstagramIcon },
            { label: "Facebook", href: "https://www.facebook.com/", icon: FacebookIcon },
            { label: "YouTube", href: "https://www.youtube.com/", icon: YoutubeIcon },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} (external)`}
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-fog hover:border-lime hover:text-lime"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>

        <div className="mt-8 pt-4">
          <PrimaryButton to="/dashboard" onClick={onClose} fullWidth variant="white">
            Open Demo Dashboard
          </PrimaryButton>
        </div>
      </div>
    </div>,
    document.body
  );
}
