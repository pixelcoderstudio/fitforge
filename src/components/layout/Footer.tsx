import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Phone, Mail, CheckCircle2 } from "lucide-react";
import { Logo } from "../common/Logo";
import { InstagramIcon, FacebookIcon, YoutubeIcon, XSocialIcon } from "../common/SocialIcons";
import { useMember } from "../../context/MemberContext";
import { isValidEmail } from "../../utils/format";
import { contactInfo } from "../../data/site";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const { subscribeNewsletter, state } = useMember();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address (e.g. name@example.com).");
      return;
    }
    const ok = subscribeNewsletter(email);
    if (ok) {
      setError("");
      setEmail("");
    } else {
      setError("This email is already on the demo list.");
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} noValidate className="w-full">
        <label htmlFor={compact ? "footer-newsletter-email" : "section-newsletter-email"} className="sr-only">
          Email address for newsletter
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id={compact ? "footer-newsletter-email" : "section-newsletter-email"}
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError("");
            }}
            placeholder="Enter your email address"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "newsletter-error-msg" : "newsletter-note-msg"}
            className="min-w-0 flex-1 rounded-sm border border-white/20 bg-obsidian px-4 py-3.5 text-sm text-white placeholder:text-fog/50 transition-colors hover:border-white/40 focus:border-lime outline-none"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-lime px-6 py-3.5 font-heading text-xs font-bold uppercase tracking-[0.14em] text-obsidian transition-all hover:bg-[#d7ff75] cursor-pointer"
          >
            Subscribe
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        {error && (
          <p id="newsletter-error-msg" role="alert" className="mt-2.5 text-xs font-medium text-red-300">
            {error}
          </p>
        )}
        <p id="newsletter-note-msg" className="mt-3 font-mono text-[10px] leading-relaxed text-fog/70">
          Demo form: saved in LocalStorage only ({state.newsletterEmails.length} saved on this device). No emails are sent.
        </p>
      </form>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-[#0c0d0e] text-white">
      {/* Newsletter strip */}
      <div className="border-b border-white/10 bg-graphite/50">
        <div className="container-forge grid items-center gap-8 py-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-lime">
              <span className="h-2 w-2 bg-lime" />
              The Forge Dispatch
            </div>
            <h2 className="mt-3 font-heading text-2xl font-bold uppercase tracking-tight sm:text-3xl">
              Train smarter. Stay inspired.
            </h2>
          </div>
          <NewsletterForm compact />
        </div>
      </div>

      {/* Main footer grid */}
      <div className="container-forge grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-4 lg:pr-8">
          <Logo size="lg" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-fog">
            Build strength. Define your limits. FitForge is a premium athletic club concept combining structured programming, elite coaching, and uncompromising facilities.
          </p>
          <p className="mt-4 inline-block rounded-sm border border-lime/25 bg-lime/[0.06] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-lime">
            Frontend Demo · LocalStorage Only
          </p>

          <div className="mt-6 flex items-center gap-2.5">
            {[
              { label: "Instagram", href: "https://www.instagram.com/", icon: InstagramIcon },
              { label: "Facebook", href: "https://www.facebook.com/", icon: FacebookIcon },
              { label: "YouTube", href: "https://www.youtube.com/", icon: YoutubeIcon },
              { label: "X (Twitter)", href: "https://x.com/", icon: XSocialIcon },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${s.label} (opens in a new tab)`}
                  title={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-white/[0.02] text-fog transition-all hover:border-lime hover:text-lime"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-white">Club</h3>
          <ul className="mt-5 space-y-3 text-sm text-fog">
            <li><Link to="/" className="transition-colors hover:text-lime">Home</Link></li>
            <li><Link to="/about" className="transition-colors hover:text-lime">About Us</Link></li>
            <li><Link to="/membership" className="transition-colors hover:text-lime">Membership</Link></li>
            <li><Link to="/trainers" className="transition-colors hover:text-lime">Our Trainers</Link></li>
            <li><Link to="/journal" className="transition-colors hover:text-lime">Fitness Journal</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-white">Training</h3>
          <ul className="mt-5 space-y-3 text-sm text-fog">
            <li><Link to="/programs" className="transition-colors hover:text-lime">All Programs</Link></li>
            <li><Link to="/programs/strength-training" className="transition-colors hover:text-lime">Strength Training</Link></li>
            <li><Link to="/programs/boxing-conditioning" className="transition-colors hover:text-lime">Boxing & Conditioning</Link></li>
            <li><Link to="/programs/mobility-recovery" className="transition-colors hover:text-lime">Mobility & Recovery</Link></li>
            <li><Link to="/schedule" className="transition-colors hover:text-lime">Weekly Class Schedule</Link></li>
            <li><Link to="/calculator" className="transition-colors hover:text-lime">Goal Calculator</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-white">Contact & Member</h3>
          <ul className="mt-5 space-y-4 text-xs text-fog sm:text-sm">
            <li>
              <Link to="/contact" className="flex items-start gap-2.5 transition-colors hover:text-lime">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                <span>
                  {contactInfo.addressLine1}<br />
                  {contactInfo.addressLine2} (Demo)
                </span>
              </Link>
            </li>
            <li>
              <a href={contactInfo.phoneHref} className="flex items-center gap-2.5 transition-colors hover:text-lime">
                <Phone className="h-4 w-4 shrink-0 text-lime" />
                {contactInfo.phone}
              </a>
            </li>
            <li>
              <a href={contactInfo.emailHref} className="flex items-center gap-2.5 transition-colors hover:text-lime">
                <Mail className="h-4 w-4 shrink-0 text-lime" />
                {contactInfo.email}
              </a>
            </li>
            <li>
              <Link to="/dashboard" className="flex items-center gap-2 font-semibold text-white transition-colors hover:text-lime">
                <CheckCircle2 className="h-4 w-4 text-lime" /> My Member Dashboard
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Oversized brand watermark */}
      <div className="overflow-hidden border-t border-white/10 bg-obsidian pt-10 pb-2 select-none" aria-hidden="true">
        <div className="container-forge flex justify-center overflow-hidden">
          <span
            className="font-heading font-bold uppercase leading-[0.82] tracking-[-0.05em] text-[clamp(3.3rem,15.5vw,13.5rem)] text-transparent bg-clip-text bg-gradient-to-b from-white/[0.11] to-white/[0.015]"
            style={{ WebkitTextStroke: "1px rgba(198,255,61,0.14)" }}
          >
            FITFORGE
          </span>
        </div>
      </div>

      {/* Bottom bar with required credit */}
      <div className="border-t border-white/10 bg-obsidian">
        <div className="container-forge flex flex-col items-center justify-between gap-4 py-6 text-center text-xs text-fog md:flex-row md:text-left">
          <p>
            © {year} FitForge · Template 32. All sample names, prices & schedules are demonstration content.
          </p>
          <p className="font-heading text-sm font-medium tracking-wide text-white md:mr-14">
            Designed by <span className="font-semibold text-lime">PixelCoderStudio</span> at Megamart.
          </p>
        </div>
      </div>
    </footer>
  );
}
