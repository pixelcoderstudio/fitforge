import { useId } from "react";

interface BrandSealProps {
  className?: string;
}

export function BrandSeal({ className = "" }: BrandSealProps) {
  const id = useId();
  const pathId = `seal-circle-${id.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <div
      className={`relative h-32 w-32 select-none rounded-full bg-obsidian/85 shadow-[0_16px_50px_rgba(0,0,0,0.5)] backdrop-blur-md sm:h-36 sm:w-36 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 140 140" className="h-full w-full">
        <defs>
          <path
            id={pathId}
            d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
          />
        </defs>
        <circle cx="70" cy="70" r="68" fill="none" stroke="#C6FF3D" strokeOpacity="0.5" strokeWidth="1.5" />
        <circle cx="70" cy="70" r="34" fill="none" stroke="#C6FF3D" strokeOpacity="0.35" strokeWidth="1" />

        {/* Rotating ring text */}
        <g className="animate-spin-slow" style={{ transformOrigin: "70px 70px" }}>
          <text
            fill="#C6FF3D"
            fontSize="9.8"
            fontWeight="700"
            letterSpacing="1.6"
            fontFamily="Space Grotesk, sans-serif"
          >
            <textPath href={`#${pathId}`} startOffset="0%">
              FITFORGE • EST. 2014 • NO HYPE • ALL WORK •
            </textPath>
          </text>
        </g>

        {/* Static center monogram */}
        <path
          d="M54 52 H88 L84 61 H64 V69 H80 L76 78 H64 V89 H53 V52 Z"
          fill="#C6FF3D"
        />
      </svg>
    </div>
  );
}
