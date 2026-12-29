import { useEffect, useState } from "react";
import { pxImage } from "../../utils/format";

interface ResponsiveImageProps {
  imageId?: number;
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  aspectClass?: string;
  fallbackText?: string;
}

const FALLBACK_ID = 29392549; // Verified dark dumbbell rack industrial gym image

export function ResponsiveImage({
  imageId,
  src,
  alt,
  className = "",
  imgClassName = "",
  priority = false,
  sizes,
  aspectClass = "",
  fallbackText = "FITFORGE",
}: ResponsiveImageProps) {
  const initialSrc = src || (imageId ? pxImage(imageId, 1200) : pxImage(FALLBACK_ID, 1200));
  const [imgSrc, setImgSrc] = useState<string>(initialSrc);
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const next = src || (imageId ? pxImage(imageId, 1200) : pxImage(FALLBACK_ID, 1200));
    setImgSrc(next);
    setStage(0);
    setLoaded(false);
  }, [src, imageId]);

  const handleError = () => {
    if (stage === 0) {
      setStage(1);
      setImgSrc(pxImage(FALLBACK_ID, 1000));
    } else {
      setStage(2);
    }
  };

  return (
    <div className={`relative overflow-hidden bg-graphite ${aspectClass} ${className}`}>
      {stage < 2 ? (
        <img
          src={imgSrc}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          sizes={sizes || "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
          onLoad={() => setLoaded(true)}
          onError={handleError}
          className={`h-full w-full object-cover transition-all duration-700 ${
            loaded ? "opacity-100" : "opacity-0"
          } ${imgClassName}`}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-graphite bg-diag-stripes p-6 text-center">
          <div className="font-heading text-3xl font-bold tracking-tight text-white/80">
            FIT<span className="text-lime">FORGE</span>
          </div>
          <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-fog">
            {fallbackText}
          </div>
        </div>
      )}
    </div>
  );
}
