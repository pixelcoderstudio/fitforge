import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

interface RibbonItem {
  imageId: number;
  label: string;
  to: string;
  tag: string;
}

const ROW_ONE: RibbonItem[] = [
  { imageId: 13219986, label: "Strength Club", tag: "Barbell Floor", to: "/programs/strength-training" },
  { imageId: 5750823, label: "Boxing Fit", tag: "The Ring Studio", to: "/programs/boxing-conditioning" },
  { imageId: 30672394, label: "Muscle Building", tag: "Hypertrophy Lab", to: "/programs/muscle-building" },
  { imageId: 4761339, label: "Explosive Power", tag: "Performance", to: "/programs/athletic-performance" },
  { imageId: 30704307, label: "Morning Cardio", tag: "Skyline Deck", to: "/programs/cardio-training" },
];

const ROW_TWO: RibbonItem[] = [
  { imageId: 4720796, label: "HIIT Burn", tag: "Engine Room", to: "/programs/hiit-training" },
  { imageId: 36387523, label: "Beginner Fitness", tag: "Zero Intimidation", to: "/programs/beginner-fitness" },
  { imageId: 13020494, label: "Form & Tempo", tag: "Coach-Led", to: "/programs/muscle-building" },
  { imageId: 7992044, label: "Mobility Lab", tag: "Recovery Loft", to: "/programs/mobility-recovery" },
  { imageId: 7688863, label: "Functional Circuit", tag: "Turf Zone", to: "/programs/functional-fitness" },
];

function RibbonRow({ items, reverse = false }: { items: RibbonItem[]; reverse?: boolean }) {
  return (
    <div
      className={`flex w-max ${reverse ? "animate-marquee-photo-reverse" : "animate-marquee-photo"}`}
    >
      {[0, 1].map((half) => (
        <div key={half} className="flex gap-5 pr-5" aria-hidden={half === 1 || undefined}>
          {items.map((item, idx) => (
            <Link
              key={`${item.imageId}-${idx}`}
              to={item.to}
              tabIndex={half === 1 ? -1 : 0}
              title={`Explore ${item.label}`}
              className="group relative h-48 w-72 shrink-0 overflow-hidden rounded-sm border border-white/10 bg-graphite sm:h-56 sm:w-80"
            >
              <img
                src={`https://images.pexels.com/photos/${item.imageId}/pexels-photo-${item.imageId}.jpeg?auto=compress&cs=tinysrgb&w=640&h=440&fit=crop`}
                alt={item.label}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover opacity-85 grayscale-[35%] transition-all duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/10 to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime">{item.tag}</p>
                  <p className="font-heading text-base font-bold uppercase text-white">{item.label}</p>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-lime text-obsidian opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}

export function PhotoRibbon() {
  return (
    <section
      aria-label="Life inside FitForge — training photography showcase"
      className="relative overflow-hidden bg-obsidian py-20 border-t border-white/10 sm:py-24"
    >
      <div className="container-forge mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-lime">Life On The Floor</p>
          <h2 className="mt-2 font-heading text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            Where The Work Happens.
          </h2>
        </div>
        <Link
          to="/schedule"
          className="group inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-white hover:text-lime transition-colors"
        >
          Jump Into A Class <ArrowUpRight className="h-4 w-4 text-lime" />
        </Link>
      </div>

      <div className="marquee-wrapper space-y-5 overflow-hidden">
        <RibbonRow items={ROW_ONE} />
        <RibbonRow items={ROW_TWO} reverse />
      </div>
    </section>
  );
}
