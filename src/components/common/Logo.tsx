import { Link } from "react-router-dom";

interface LogoProps {
  light?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function Logo({ light = false, className = "", size = "md" }: LogoProps) {
  const textColor = light ? "text-obsidian" : "text-white";
  const subColor = light ? "text-obsidian/60" : "text-fog";

  const markSizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  };
  const wordSizes = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-3xl",
  };

  return (
    <Link
      to="/"
      aria-label="FitForge Home"
      className={`group inline-flex items-center gap-3 select-none ${className}`}
    >
      <div className={`relative ${markSizes[size]} shrink-0`}>
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full transition-transform duration-300 group-hover:scale-105"
          aria-hidden="true"
        >
          <rect x="1" y="1" width="46" height="46" rx="4" fill="#101112" stroke={light ? "#101112" : "rgba(255,255,255,0.14)"} strokeWidth="1.5" />
          {/* Angular Forge F Mark */}
          <path
            d="M13 10H37L33.2 17.5H21V23.2H31.4L27.8 30.5H21V38H12V10H13Z"
            fill="#C6FF3D"
          />
          <path d="M33 24.5H39L34.5 33.5H28.5L33 24.5Z" fill={light ? "#101112" : "#FFFFFF"} opacity="0.85" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className={`font-heading font-bold tracking-[-0.03em] ${wordSizes[size]} ${textColor}`}>
          FIT<span className="text-lime">FORGE</span>
          {light && <span className="text-lime bg-obsidian px-0.5 ml-0.5 text-[0.65em]"> </span>}
        </span>
        <span className={`font-mono text-[9px] tracking-[0.32em] uppercase mt-1 ${subColor}`}>
          Performance Club
        </span>
      </div>
    </Link>
  );
}
