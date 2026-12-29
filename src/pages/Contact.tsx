import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  CheckCircle2,
  Minus,
  Plus,
  LocateFixed,
  HelpCircle,
} from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { PageHero } from "../components/common/PageHero";
import { SectionHeading } from "../components/common/SectionHeading";
import { FormInput } from "../components/common/FormInput";
import { PrimaryButton } from "../components/common/PrimaryButton";
import { SecondaryButton } from "../components/common/SecondaryButton";
import { Accordion } from "../components/common/Accordion";
import { LoadingState } from "../components/common/LoadingState";
import { Reveal } from "../components/common/Reveal";
import { contactInfo, generalFaqs, openingHours } from "../data/site";
import { useMember } from "../context/MemberContext";
import { useToast } from "../context/ToastContext";
import { InstagramIcon, FacebookIcon, YoutubeIcon, XSocialIcon } from "../components/common/SocialIcons";
import { isValidEmail } from "../utils/format";

const TOPICS = [
  "Membership Plans",
  "Personal Training",
  "Group Classes & Schedule",
  "Free Trial / Club Tour (Demo)",
  "Corporate & Partnership",
  "General Question",
];

function mapQueryTopic(topicParam: string | null): string {
  if (!topicParam) return "General Question";
  const t = topicParam.toLowerCase();
  if (t === "membership" || t === "memberships") return "Membership Plans";
  if (t.includes("training") || t === "pt") return "Personal Training";
  if (t.includes("class")) return "Group Classes & Schedule";
  return "General Question";
}

function GymMapIllustration() {
  const [zoom, setZoom] = useState(1);
  const [located, setLocated] = useState(false);

  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-sm border border-white/15 bg-[#141618] sm:h-[500px]">
      {/* Stylized vector street map */}
      <svg
        viewBox="0 0 800 520"
        className="h-full w-full select-none"
        role="img"
        aria-label="Stylized demonstration map showing FitForge flagship at Forge District Boulevard"
      >
        <defs>
          <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="520" fill="#131517" />
        <rect width="800" height="520" fill="url(#gridPattern)" />

        <g
          transform={`translate(400 260) scale(${zoom}) translate(-400 -260)`}
          style={{ transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)" }}
        >
          {/* City blocks */}
          {[
            [40, 40, 140, 90], [210, 30, 160, 100], [400, 40, 110, 90], [550, 30, 190, 110],
            [50, 170, 120, 90], [210, 170, 150, 70], [420, 165, 110, 80], [570, 180, 170, 70],
            [40, 310, 140, 120], [210, 290, 150, 140], [400, 290, 130, 140], [570, 290, 180, 120],
            [70, 460, 200, 40], [430, 460, 220, 40],
          ].map(([x, y, w, h], i) => (
            <rect
              key={i}
              x={x}
              y={y}
              width={w}
              height={h}
              rx={3}
              fill={i === 10 ? "#1d2416" : "#1c1e21"}
              stroke={i === 10 ? "#C6FF3D" : "rgba(255,255,255,0.08)"}
              strokeOpacity={i === 10 ? 0.4 : 1}
              strokeWidth="1.5"
            />
          ))}

          {/* Park block */}
          <rect x="560" y="30" width="80" height="70" rx="4" fill="#1a2b1c" opacity="0.7" />
          <text x="568" y="70" fill="#7fb587" fontSize="10" fontFamily="JetBrains Mono, monospace">PARK</text>

          {/* Roads */}
          <g stroke="#282b30" strokeLinecap="round">
            <line x1="0" y1="152" x2="800" y2="152" strokeWidth="22" />
            <line x1="0" y1="276" x2="800" y2="276" strokeWidth="24" />
            <line x1="190" y1="0" x2="190" y2="520" strokeWidth="20" />
            <line x1="380" y1="0" x2="380" y2="520" strokeWidth="18" />
            <line x1="555" y1="0" x2="555" y2="520" strokeWidth="20" />
          </g>
          {/* Center dashes on main avenue */}
          <line x1="0" y1="276" x2="800" y2="276" stroke="#C6FF3D" strokeOpacity="0.35" strokeDasharray="14 12" strokeWidth="2" />

          {/* Road labels */}
          <text x="22" y="143" fill="#8d9093" fontSize="11" fontFamily="Inter, sans-serif" letterSpacing="2">RIVER WALK</text>
          <text x="290" y="265" fill="#C6FF3D" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif" letterSpacing="2">FORGE DISTRICT BOULEVARD</text>
          <text x="165" y="50" fill="#8d9093" fontSize="10" fontFamily="Inter, sans-serif" transform="rotate(-90 175 50)" letterSpacing="2">MAIN STREET</text>

          {/* Nearby demo landmarks */}
          <text x="60" y="215" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="JetBrains Mono, monospace">WAREHOUSE</text>
          <text x="600" y="335" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="JetBrains Mono, monospace">METRO STOP</text>
        </g>

        {/* Pulsing marker (fixed position so always centered in view) */}
        <g transform="translate(465, 252)">
          {located && (
            <circle cx="0" cy="0" r="34" fill="none" stroke="#C6FF3D" strokeWidth="2" className="animate-pulse-ring" />
          )}
          <circle cx="0" cy="0" r="42" fill="rgba(198,255,61,0.12)" />
          <circle cx="0" cy="0" r="24" fill="rgba(198,255,61,0.28)" />
          <circle cx="0" cy="0" r="14" fill="#C6FF3D" stroke="#101112" strokeWidth="3" />
          {/* Label tag */}
          <rect x="24" y="-22" width="150" height="42" rx="3" fill="#101112" stroke="#C6FF3D" strokeWidth="1" />
          <text x="35" y="-5" fill="#C6FF3D" fontSize="11" fontWeight="700" fontFamily="Space Grotesk, sans-serif">FITFORGE (DEMO)</text>
          <text x="35" y="11" fill="#A5A7A8" fontSize="9" fontFamily="Inter, sans-serif">Illustrative Map — Not Real</text>
        </g>
      </svg>

      {/* Map overlay controls */}
      <div className="absolute left-4 top-4 rounded-sm bg-obsidian/90 px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur border border-white/15">
        Demo Map · Fictional Location
      </div>

      <div className="absolute bottom-4 right-4 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(1.8, Number((z + 0.2).toFixed(2))))}
          disabled={zoom >= 1.8}
          aria-label="Zoom map in"
          className="flex h-10 w-10 items-center justify-center rounded-sm bg-obsidian/90 text-white border border-white/15 hover:border-lime hover:text-lime disabled:opacity-40 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.2).toFixed(2))))}
          disabled={zoom <= 0.8}
          aria-label="Zoom map out"
          className="flex h-10 w-10 items-center justify-center rounded-sm bg-obsidian/90 text-white border border-white/15 hover:border-lime hover:text-lime disabled:opacity-40 cursor-pointer"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => {
            setZoom(1.2);
            setLocated((l) => !l);
          }}
          aria-label="Highlight demo club pin on map"
          className={`flex h-10 w-10 items-center justify-center rounded-sm border cursor-pointer ${
            located
              ? "bg-lime text-obsidian border-lime"
              : "bg-obsidian/90 text-lime border-white/15 hover:border-lime"
          }`}
        >
          <LocateFixed className="h-4 w-4" />
        </button>
      </div>

      <div className="absolute bottom-4 left-4 rounded-sm bg-obsidian/90 px-3 py-2 font-mono text-[10px] text-fog backdrop-blur">
        {contactInfo.coordinatesLabel}
      </div>
    </div>
  );
}

export function Contact() {
  useSEO(
    "Contact Us — Demo Address, Hours & Inquiries",
    "Get in touch with FitForge (demonstration club details). View opening hours, a demo location map, FAQs, and submit a validated frontend inquiry form."
  );

  const [searchParams] = useSearchParams();
  const { saveContactInquiry } = useMember();
  const { showToast } = useToast();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(() => mapQueryTopic(searchParams.get("topic")));
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    email: string;
    topic: string;
    message: string;
  } | null>(null);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const formRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    const t = searchParams.get("topic");
    if (t) {
      setTopic(mapQueryTopic(t));
      setSubmittedSummary(null);
      const scrollTimer = setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 250);
      return () => clearTimeout(scrollTimer);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (name.trim().length < 2) errs.name = "Please enter your full name (at least 2 characters).";
    if (!isValidEmail(email)) errs.email = "Please enter a valid email address (e.g. name@example.com).";
    if (phone.trim() && phone.replace(/[^0-9]/g, "").length < 7) {
      errs.phone = "Please enter at least 7 digits for the phone number, or leave it blank.";
    }
    if (message.trim().length < 20) {
      errs.message = `Please include a message of at least 20 characters (currently ${message.trim().length}).`;
    }
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      showToast("error", "Please check your form", "Some fields need attention before submitting.");
      return;
    }

    setSubmitting(true);
    timerRef.current = setTimeout(() => {
      const payload = {
        name: name.trim(),
        email: email.trim(),
        topic,
        message: message.trim(),
      };
      saveContactInquiry(payload);
      setSubmittedSummary(payload);
      setSubmitting(false);
      showToast("success", "Inquiry saved locally!", "Demo confirmation shown below — no real message was sent.");
    }, 650);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setTopic("General Question");
    setMessage("");
    setErrors({});
    setSubmittedSummary(null);
  };

  const handleCopyAddress = async () => {
    const full = `${contactInfo.addressLine1}, ${contactInfo.addressLine2} (Demo Address)`;
    try {
      await navigator.clipboard.writeText(full);
      showToast("success", "Address copied!", "Demo address copied to your clipboard.");
    } catch {
      showToast("info", "Demo address", full);
    }
  };

  const jsDay = new Date().getDay(); // 0 Sun, 1-5 Mon-Fri, 6 Sat
  const todayRowIndex = jsDay === 0 ? 2 : jsDay === 6 ? 1 : 0;

  return (
    <>
      <PageHero
        eyebrow="Contact FitForge · Demo Information"
        title={
          <>
            Let's Talk <span className="text-lime">Strength.</span>
          </>
        }
        subtitle="Questions about memberships, personal training, or classes? Send us a demo inquiry below. Everything works interactively in your browser."
        imageId={6739958}
        imageAlt="Spacious industrial gym floor with functional training equipment"
        breadcrumbs={[{ label: "Contact" }]}
      />

      {/* Contact cards */}
      <section className="bg-obsidian py-16 sm:py-24">
        <div className="container-forge">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {/* Address */}
            <div className="rounded-sm border border-white/12 bg-graphite p-6">
              <MapPin className="h-6 w-6 text-lime" />
              <h2 className="mt-4 font-heading text-lg font-bold uppercase text-white">Demo Location</h2>
              <p className="mt-2 text-sm leading-relaxed text-fog">
                {contactInfo.addressLine1}<br />
                {contactInfo.addressLine2}
              </p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-lime">
                {contactInfo.addressLabel}
              </p>
            </div>

            {/* Phone */}
            <div className="rounded-sm border border-white/12 bg-graphite p-6">
              <Phone className="h-6 w-6 text-lime" />
              <h2 className="mt-4 font-heading text-lg font-bold uppercase text-white">Phone (Sample)</h2>
              <a href={contactInfo.phoneHref} className="mt-2 block text-lg font-semibold text-white hover:text-lime transition-colors">
                {contactInfo.phone}
              </a>
              <p className="mt-3 text-xs text-fog">Fictional 555 number reserved for demo use.</p>
            </div>

            {/* Email */}
            <div className="rounded-sm border border-white/12 bg-graphite p-6">
              <Mail className="h-6 w-6 text-lime" />
              <h2 className="mt-4 font-heading text-lg font-bold uppercase text-white">Email (Sample)</h2>
              <a href={contactInfo.emailHref} className="mt-2 block text-sm font-semibold text-white hover:text-lime transition-colors break-all">
                {contactInfo.email}
              </a>
              <p className="mt-3 text-xs text-fog">Sample address—use the form below for the demo.</p>
            </div>

            {/* Hours summary */}
            <div className="rounded-sm border border-white/12 bg-graphite p-6">
              <Clock className="h-6 w-6 text-lime" />
              <h2 className="mt-4 font-heading text-lg font-bold uppercase text-white">Hours (Sample)</h2>
              <p className="mt-2 text-xs text-fog">Weekdays: <span className="text-white">5:30 AM – 11 PM</span></p>
              <p className="mt-1 text-xs text-fog">Saturday: <span className="text-white">7 AM – 9 PM</span></p>
              <p className="mt-1 text-xs text-fog">Sunday: <span className="text-white">8 AM – 8 PM</span></p>
            </div>
          </div>

          {/* Form + Hours */}
          <div id="contact-form" ref={formRef} className="mt-14 grid scroll-mt-28 items-start gap-10 lg:grid-cols-12">
            <div className="rounded-sm border border-white/12 bg-graphite p-6 sm:p-10 lg:col-span-7">
              {submittedSummary ? (
                <div role="status" aria-live="polite">
                  <div className="flex items-center gap-3">
                    <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-lime/15 text-lime">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-widest text-lime">Success Confirmation</p>
                      <h2 className="font-heading text-2xl font-bold uppercase text-white sm:text-3xl">
                        Demo Inquiry Recorded!
                      </h2>
                    </div>
                  </div>

                  <p className="mt-6 rounded-sm border border-lime/30 bg-lime/[0.06] p-5 text-sm leading-relaxed text-white/90">
                    Thank you, <strong className="text-lime">{submittedSummary.name}</strong>! Please note: <strong>no real message or email was sent</strong>, because this website has no backend or email service. Your inquiry was saved locally in this browser's LocalStorage so you can experience the full flow.
                  </p>

                  <dl className="mt-6 space-y-4 rounded-sm border border-white/10 bg-obsidian p-6 text-sm">
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-fog">From</dt>
                      <dd className="font-medium text-white">{submittedSummary.name} ({submittedSummary.email})</dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-fog">Inquiry Topic</dt>
                      <dd className="font-semibold text-lime">{submittedSummary.topic}</dd>
                    </div>
                    <div className="border-t border-white/10 pt-4">
                      <dt className="text-xs uppercase tracking-wider text-fog">Message</dt>
                      <dd className="mt-2 leading-relaxed text-white/90 whitespace-pre-wrap">{submittedSummary.message}</dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <PrimaryButton onClick={resetForm} showArrow>Send Another Demo Inquiry</PrimaryButton>
                    <SecondaryButton to="/membership">Explore Memberships</SecondaryButton>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <MessageSquare className="h-6 w-6 text-lime" />
                    <h2 className="font-heading text-2xl font-bold uppercase text-white sm:text-3xl">
                      Send A Demo Inquiry
                    </h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-fog">
                    Fill out the form below. All inputs are validated and your inquiry will be saved locally in your browser (not sent to any server).
                  </p>

                  <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <FormInput
                        label="Full Name"
                        value={name}
                        onChange={(v) => {
                          setName(v);
                          if (errors.name) setErrors((p) => ({ ...p, name: "" }));
                        }}
                        placeholder="e.g. Jamie Carter"
                        error={errors.name}
                        autoComplete="name"
                        required
                      />
                      <FormInput
                        label="Email Address"
                        type="email"
                        value={email}
                        onChange={(v) => {
                          setEmail(v);
                          if (errors.email) setErrors((p) => ({ ...p, email: "" }));
                        }}
                        placeholder="jamie@example.com"
                        error={errors.email}
                        autoComplete="email"
                        required
                      />
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <FormInput
                        label="Phone (Optional)"
                        type="tel"
                        value={phone}
                        onChange={(v) => {
                          setPhone(v);
                          if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
                        }}
                        placeholder="+1 (555) 123-4567"
                        error={errors.phone}
                        autoComplete="tel"
                      />
                      <FormInput
                        label="Inquiry Topic"
                        value={topic}
                        onChange={(v) => setTopic(v)}
                        options={TOPICS.map((t) => ({ value: t, label: t }))}
                        required
                      />
                    </div>

                    <FormInput
                      label="Your Message"
                      value={message}
                      onChange={(v) => {
                        setMessage(v);
                        if (errors.message) setErrors((p) => ({ ...p, message: "" }));
                      }}
                      multiline
                      rows={6}
                      placeholder="Tell us what you're looking for—membership questions, training goals, class times..."
                      error={errors.message}
                      hint={`Minimum 20 characters · ${message.trim().length} written so far`}
                      required
                    />

                    <label className="flex items-start gap-3 text-xs leading-relaxed text-fog cursor-pointer">
                      <span className="text-lime">ⓘ</span>
                      <span>
                        By clicking submit you are simulating a contact inquiry in a frontend-only demo. No personal data leaves your device.
                      </span>
                    </label>

                    {submitting ? (
                      <div className="rounded-sm border border-white/10 bg-obsidian px-4">
                        <LoadingState label="Saving your demo inquiry..." />
                      </div>
                    ) : (
                      <PrimaryButton type="submit" size="lg" icon={<Send className="h-4 w-4" />}>
                        Submit Demo Inquiry
                      </PrimaryButton>
                    )}
                  </form>
                </>
              )}
            </div>

            {/* Hours + socials + Membership inquiry CTA */}
            <aside className="space-y-6 lg:col-span-5">
              {/* Opening hours */}
              <div className="rounded-sm border border-white/12 bg-graphite p-6 sm:p-8">
                <h2 className="font-heading text-xl font-bold uppercase text-white">Opening Hours (Sample)</h2>
                <ul className="mt-6 space-y-4">
                  {openingHours.map((row, idx) => {
                    const isToday = idx === todayRowIndex;
                    return (
                      <li
                        key={row.day}
                        className={`rounded-sm border p-4 ${
                          isToday ? "border-lime/40 bg-lime/[0.06]" : "border-white/10 bg-obsidian"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className={`font-heading text-sm font-bold uppercase ${isToday ? "text-lime" : "text-white"}`}>
                            {row.day}
                          </span>
                          {isToday && <span className="font-mono text-[10px] uppercase text-lime">Today</span>}
                        </div>
                        <p className="mt-1.5 font-heading text-base font-semibold text-white">{row.hours}</p>
                        <p className="mt-1 text-xs text-fog">{row.note}</p>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Social links */}
              <div className="rounded-sm border border-white/12 bg-graphite p-6 sm:p-8">
                <h3 className="font-heading text-lg font-bold uppercase text-white">Follow The Club (Demo Handles)</h3>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    { label: "Instagram", handle: "@fitforge.demo", href: "https://www.instagram.com/", icon: InstagramIcon },
                    { label: "Facebook", handle: "FitForge Demo", href: "https://www.facebook.com/", icon: FacebookIcon },
                    { label: "YouTube", handle: "@FitForgeDemoTV", href: "https://www.youtube.com/", icon: YoutubeIcon },
                    { label: "X (Twitter)", handle: "@fitforge_demo", href: "https://x.com/", icon: XSocialIcon },
                  ].map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-sm border border-white/12 bg-obsidian p-3.5 text-white transition-all hover:border-lime hover:text-lime"
                      >
                        <Icon className="h-5 w-5 shrink-0 text-lime" />
                        <span className="min-w-0">
                          <span className="block font-heading text-xs font-bold uppercase">{s.label}</span>
                          <span className="block truncate text-[10px] text-fog">{s.handle}</span>
                        </span>
                      </a>
                    );
                  })}
                </div>
                <p className="mt-4 text-[11px] text-fog/75">Links open the official platforms in a new tab; handles are sample labels.</p>
              </div>

              {/* Membership inquiry CTA */}
              <div className="rounded-sm bg-lime p-6 text-obsidian sm:p-8">
                <h3 className="font-heading text-2xl font-bold uppercase leading-tight">Have A Membership Question?</h3>
                <p className="mt-2 text-sm text-obsidian/80">
                  Jump straight to the form with the Membership Plans topic pre-selected, or compare plans online first.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setTopic("Membership Plans");
                      setSubmittedSummary(null);
                      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="rounded-sm bg-obsidian px-5 py-3 font-heading text-xs font-bold uppercase tracking-wider text-lime hover:bg-graphite cursor-pointer"
                  >
                    Ask About Membership
                  </button>
                  <Link
                    to="/membership"
                    className="rounded-sm border-2 border-obsidian px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-obsidian hover:bg-obsidian hover:text-white transition-colors"
                  >
                    View Plans
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Map / Location Section */}
      <section className="bg-[#141517] py-24 border-t border-white/10">
        <div className="container-forge">
          <Reveal>
            <SectionHeading
              eyebrow="Gym Location · Demonstration Only"
              title="Find Our Fictional Flagship."
              subtitle={`${contactInfo.addressLine1}, ${contactInfo.addressLine2}. This is a fictional demo address with an illustrated vector map—not a real business location.`}
              action={
                <SecondaryButton onClick={handleCopyAddress} icon={<Copy className="h-4 w-4" />}>
                  Copy Demo Address
                </SecondaryButton>
              }
            />
          </Reveal>

          <div className="mt-10">
            <GymMapIllustration />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-obsidian py-24 scroll-mt-20 sm:py-32">
        <div className="container-forge grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-lime">
              <HelpCircle className="h-4 w-4" /> Frequently Asked Questions
            </div>
            <h2 className="mt-4 display-lg text-white">Good To Know.</h2>
            <p className="mt-5 text-sm leading-relaxed text-fog sm:text-base">
              Clear answers about this FitForge template, how the demo features work, and what's included in our sample programs.
            </p>
            <div className="mt-8">
              <PrimaryButton to="/calculator" variant="white" showArrow>Try Goal Calculator</PrimaryButton>
            </div>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={generalFaqs} defaultOpenIndex={0} />
          </div>
        </div>
      </section>
    </>
  );
}
