import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import {
  Search,
  ArrowRight,
  Dumbbell,
  Users,
  Calendar,
  Newspaper,
  LayoutDashboard,
  X,
} from "lucide-react";
import { programs } from "../../data/programs";
import { trainers } from "../../data/trainers";
import { articles } from "../../data/articles";
import { gymClasses } from "../../data/classes";

interface SearchItem {
  id: string;
  group: "Programs" | "Trainers" | "Classes" | "Journal" | "Pages";
  title: string;
  subtitle: string;
  to: string;
  keywords: string;
}

interface QuickSearchProps {
  open: boolean;
  onClose: () => void;
}

function getItemIcon(group: SearchItem["group"]) {
  switch (group) {
    case "Programs":
      return Dumbbell;
    case "Trainers":
      return Users;
    case "Classes":
      return Calendar;
    case "Journal":
      return Newspaper;
    default:
      return LayoutDashboard;
  }
}

export function QuickSearch({ open, onClose }: QuickSearchProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  // Master index of searchable site entities (built once)
  const allItems = useMemo<SearchItem[]>(() => {
    const progItems: SearchItem[] = programs.map((p) => ({
      id: `prog-${p.id}`,
      group: "Programs",
      title: p.name,
      subtitle: `${p.tagLabel} · ${p.difficulty} · ${p.durationMinutes} min`,
      to: `/programs/${p.slug}`,
      keywords: `${p.name} ${p.tagLabel} ${p.category} ${p.focus} ${p.shortDescription}`,
    }));

    const trainerItems: SearchItem[] = trainers.map((t) => ({
      id: `tr-${t.id}`,
      group: "Trainers",
      title: t.name,
      subtitle: `${t.title} · ${t.experienceYears} yrs`,
      to: `/trainers/${t.slug}`,
      keywords: `${t.name} ${t.title} ${t.specialization} ${t.specializations.join(" ")} coach trainer`,
    }));

    // Unique class names with weekly count so results aren't duplicated per day
    const classNameCounts = new Map<string, number>();
    gymClasses.forEach((c) => {
      // Group branded variants under core recognizable labels for cleaner search
      const coreName = c.name
        .replace(" — Evening Edition", "")
        .replace(" — Late Risers", "")
        .replace(" — Weekend Warrior", "")
        .replace(" — Friday Night Lights", "");
      classNameCounts.set(coreName, (classNameCounts.get(coreName) || 0) + 1);
    });

    const classItems: SearchItem[] = Array.from(classNameCounts.entries()).map(([name, count]) => {
      const sample = gymClasses.find((c) => c.name.startsWith(name.split(" —")[0])) || gymClasses[0];
      return {
        id: `cls-${name}`,
        group: "Classes",
        title: name,
        subtitle: `Group Class · ${count} sessions/week · ${sample.category}`,
        to: `/schedule?q=${encodeURIComponent(name)}`,
        keywords: `${name} ${sample.category} ${sample.trainerName} class workout`,
      };
    });

    const articleItems: SearchItem[] = articles.map((a) => ({
      id: `art-${a.id}`,
      group: "Journal",
      title: a.title,
      subtitle: `${a.category} · ${a.readTime}`,
      to: `/journal/${a.slug}`,
      keywords: `${a.title} ${a.category} ${a.excerpt} ${a.authorName} article blog`,
    }));

    const pageItems: SearchItem[] = [
      { id: "pg-home", group: "Pages", title: "Home", subtitle: "FitForge landing page", to: "/", keywords: "home start main" },
      { id: "pg-about", group: "Pages", title: "About Us", subtitle: "Story, philosophy & facilities", to: "/about", keywords: "about story mission culture" },
      { id: "pg-programs", group: "Pages", title: "All Programs", subtitle: "Browse all 10 programs", to: "/programs", keywords: "programs list training" },
      { id: "pg-schedule", group: "Pages", title: "Classes & Schedule", subtitle: "Monday to Sunday timetable", to: "/schedule", keywords: "schedule timetable classes book" },
      { id: "pg-membership", group: "Pages", title: "Membership Plans", subtitle: "STARTER, PRO & ELITE pricing", to: "/membership", keywords: "membership pricing plans cost starter pro elite join price" },
      { id: "pg-calc", group: "Pages", title: "Fitness Goal Calculator", subtitle: "BMI & calorie estimator", to: "/calculator", keywords: "calculator bmi calories calorie fat loss muscle macros" },
      { id: "pg-dash", group: "Pages", title: "Member Dashboard", subtitle: "Your demo profile & bookings", to: "/dashboard", keywords: "dashboard profile account bookings saved" },
      { id: "pg-journal", group: "Pages", title: "Fitness Journal", subtitle: "Tips, guides & motivation", to: "/journal", keywords: "blog journal articles" },
      { id: "pg-contact", group: "Pages", title: "Contact & Location", subtitle: "Hours, demo map & inquiries", to: "/contact", keywords: "contact location address hours phone email" },
    ];

    return [...progItems, ...trainerItems, ...classItems, ...articleItems, ...pageItems];
  }, []);

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [
        {
          label: "Popular Right Now",
          items: [
            allItems.find((i) => i.id === "prog-prog-strength")!,
            allItems.find((i) => i.id === "cls-Boxing Fit")!,
            allItems.find((i) => i.id === "pg-membership")!,
            allItems.find((i) => i.id === "pg-calc")!,
          ].filter(Boolean),
        },
      ];
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    const matched = allItems.filter((item) => {
      const hay = `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });

    const order: SearchItem["group"][] = ["Programs", "Trainers", "Classes", "Journal", "Pages"];
    const grouped = order
      .map((groupLabel) => ({
        label: groupLabel,
        items: matched.filter((m) => m.group === groupLabel).slice(0, 5),
      }))
      .filter((s) => s.items.length > 0);
    return grouped;
  }, [query, allItems]);

  const flatVisible = useMemo(() => sections.flatMap((s) => s.items), [sections]);

  let runningIndex = 0;
  const indexedSections = sections.map((sec) => {
    const start = runningIndex;
    runningIndex += sec.items.length;
    return { ...sec, startIndex: start };
  });

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(timer);
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const activeEl = panelRef.current?.querySelector(`[data-search-idx="${activeIndex}"]`);
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  if (!open || typeof document === "undefined") return null;

  const goTo = (to: string) => {
    onClose();
    navigate(to);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (flatVisible.length === 0 ? 0 : Math.min(i + 1, flatVisible.length - 1)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = flatVisible[activeIndex];
      if (target) goTo(target.to);
    } else if (e.key === "Tab") {
      // Keep focus inside search dialog (input + close button + result links)
      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input'
      );
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[130] flex items-start justify-center px-4 pt-[9vh] sm:pt-[12vh]"
      onKeyDown={handleKeyDown}
    >
      <div
        className="animate-fade-in absolute inset-0 bg-obsidian/85 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Quick site search"
        className="animate-modal-in relative z-10 flex max-h-[76vh] w-full max-w-2xl flex-col overflow-hidden rounded-md border border-white/15 bg-graphite text-white shadow-[0_30px_90px_rgba(0,0,0,0.7)]"
      >
        <div className="flex items-center gap-3 border-b border-white/10 bg-obsidian px-5 py-4 transition-colors focus-within:border-lime">
          <Search className="h-5 w-5 shrink-0 text-lime" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programs, trainers, classes, articles..."
            aria-label="Search FitForge website"
            role="combobox"
            aria-expanded="true"
            aria-controls="quick-search-results"
            aria-activedescendant={flatVisible[activeIndex] ? `qs-${flatVisible[activeIndex].id}` : undefined}
            className="min-w-0 flex-1 bg-transparent text-base text-white placeholder:text-fog/60 outline-none focus-visible:outline-none sm:text-lg"
          />
          <kbd className="hidden rounded border border-white/15 bg-white/5 px-2 py-1 font-mono text-[10px] text-fog sm:inline">
            ESC
          </kbd>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-sm p-1.5 text-fog hover:bg-white/10 hover:text-white sm:hidden cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div id="quick-search-results" role="listbox" className="flex-1 overflow-y-auto p-3">
          {flatVisible.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-heading text-lg font-bold uppercase text-white">No results for “{query}”</p>
              <p className="mt-2 text-xs text-fog">Try searching “strength”, “boxing”, “mobility”, “price”, or a coach name.</p>
            </div>
          ) : (
            indexedSections.map((sec) => (
              <div key={sec.label} className="mb-3 last:mb-0">
                <p className="px-3 pb-2 pt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-lime">{sec.label}</p>
                <div className="space-y-0.5">
                  {sec.items.map((item, i) => {
                    const globalIdx = sec.startIndex + i;
                    const active = globalIdx === activeIndex;
                    const Icon = getItemIcon(item.group);
                    return (
                      <button
                        key={item.id}
                        id={`qs-${item.id}`}
                        data-search-idx={globalIdx}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onMouseEnter={() => setActiveIndex(globalIdx)}
                        onClick={() => goTo(item.to)}
                        className={`flex w-full items-center justify-between gap-3 rounded-sm px-3 py-2.5 text-left transition-colors cursor-pointer ${
                          active ? "bg-lime text-obsidian" : "text-white hover:bg-white/5"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-sm ${
                              active ? "bg-obsidian text-lime" : "bg-obsidian text-lime"
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="min-w-0">
                            <span className={`block truncate font-heading text-sm font-bold ${active ? "text-obsidian" : "text-white"}`}>
                              {item.title}
                            </span>
                            <span className={`block truncate text-xs ${active ? "text-obsidian/75" : "text-fog"}`}>
                              {item.subtitle}
                            </span>
                          </span>
                        </span>
                        <ArrowRight className={`h-4 w-4 shrink-0 ${active ? "text-obsidian" : "text-fog/50"}`} />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-obsidian px-5 py-3 font-mono text-[10px] text-fog">
          <div className="flex items-center gap-4">
            <span>↑↓ Navigate</span>
            <span>↵ Open</span>
            <span>Esc Close</span>
          </div>
          <span className="uppercase tracking-wider text-lime">FitForge Instant Search</span>
        </div>
      </div>
    </div>,
    document.body
  );
}
