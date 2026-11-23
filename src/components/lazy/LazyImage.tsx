import React, { useState } from 'react';
import { ImageIcon } from 'lucide-react';

export interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  alt?: string;
  className?: string;
  placeholderSrc?: string;
  fallbackSrc?: string;
  wrapperClassName?: string;
  effect?: 'blur' | 'opacity' | 'none';
  rootMargin?: string;
}

export function LazyImage({
  src,
  alt = '',
  className = '',
  placeholderSrc,
  fallbackSrc,
  wrapperClassName = '',
  effect: _effect,
  rootMargin: _rootMargin,
  style,
  onLoad,
  onError,
  ...props
}: LazyImageProps) {
  const [hasError, setHasError] = useState(false);

  const effectiveSrc = hasError ? fallbackSrc || placeholderSrc : src;

  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setHasError(true);
    onError?.(e);
  };

  return (
    <div className={`relative min-h-px overflow-hidden ${wrapperClassName}`}>
      {effectiveSrc ? (
        <img
          src={effectiveSrc}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={onLoad}
          onError={handleError}
          style={style}
          className={`relative z-1 ${className}`}
          {...props}
        />
      ) : (
        <div className="bg-muted/70 absolute inset-0 flex items-center justify-center dark:bg-white/[0.06]">
          <ImageIcon className="text-muted-foreground/30 size-6" />
        </div>
      )}
    </div>
  );
}
