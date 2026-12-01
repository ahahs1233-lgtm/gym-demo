import { useState } from 'react';
import { Dumbbell } from 'lucide-react';
import { getPexelsImage } from '../data/gymData';

interface SmartImageProps {
  imageId: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export function SmartImage({
  imageId,
  alt,
  className = '',
  priority = false,
  fallbackLabel,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#14170c] via-[#0a0a0a] to-[#050505] text-white/70 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(circle at 30% 25%, rgba(198,255,0,0.22), transparent 55%)',
          }}
        />
        <Dumbbell className="h-8 w-8 text-[#C6FF00]/80 mb-2" />
        <span className="text-xs font-bold tracking-wide text-white/70 px-3 text-center">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0e0f0c] ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent"
        />
      )}
      <img
        src={getPexelsImage(imageId)}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
