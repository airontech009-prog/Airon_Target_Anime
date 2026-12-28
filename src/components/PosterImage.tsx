import { useState, useEffect } from "react";
import { ImageOff } from "lucide-react";

interface PosterImageProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  fallbackJp?: string;
  className?: string;
  loading?: "lazy" | "eager";
}

export function PosterImage({
  src,
  alt,
  fallbackTitle,
  fallbackJp,
  className = "w-full h-full object-cover object-top",
  loading = "lazy",
}: PosterImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center bg-gradient-to-br from-surface-container-high via-surface to-surface-container-lowest"
      >
        <ImageOff className="w-6 h-6 text-primary/80" aria-hidden="true" />
        {fallbackJp && (
          <span className="text-title-jp text-primary">{fallbackJp}</span>
        )}
        <span className="text-body-sm text-on-surface font-semibold leading-tight">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
