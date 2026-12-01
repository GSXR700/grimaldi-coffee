"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Skeleton from "react-loading-skeleton";
import { BRAND } from "@/data/brand";
import { cn } from "@/lib/cn";

export interface SmartImageProps {
  src: string;
  alt: string;
  sizes?: string;
  borderRadius?: number;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}

const DEFAULT_SIZES =
  "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw";

/**
 * Zero-CLS, cache-safe image wrapper for Menu & Event cards.
 * - Immediately reveals already-cached images via ref.complete + naturalWidth check
 * - Hard 1500ms fail-safe timer guarantees a card can never stay stuck on a skeleton
 * - Swaps cleanly to /images/fallback-dish.webp on error and marks loaded=true
 */
export function SmartImage({
  src,
  alt,
  sizes = DEFAULT_SIZES,
  borderRadius = 20,
  className,
  imageClassName,
  priority = false,
}: SmartImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const prevSrcRef = useRef<string>(src);
  const [activeSrc, setActiveSrc] = useState<string>(src);
  const [loaded, setLoaded] = useState<boolean>(false);

  // Sync activeSrc ONLY when the incoming src prop genuinely changes
  useEffect(() => {
    if (prevSrcRef.current !== src) {
      prevSrcRef.current = src;
      setActiveSrc(src);
      setLoaded(false);
    }
  }, [src]);

  // Cached-image onLoad trap fix + 1500ms hard fail-safe reveal
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
      return;
    }

    const failsafe = window.setTimeout(() => {
      setLoaded(true);
    }, 1500);

    return () => {
      window.clearTimeout(failsafe);
    };
  }, [activeSrc]);

  const handleError = () => {
    if (activeSrc !== BRAND.assets.fallbackDish) {
      setActiveSrc(BRAND.assets.fallbackDish);
    }
    setLoaded(true);
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[var(--cg-primary-container)]/35",
        className
      )}
    >
      {!loaded && (
        <div className="pointer-events-none absolute inset-0 z-10 leading-none">
          <Skeleton height="100%" width="100%" borderRadius={borderRadius} />
        </div>
      )}

      <Image
        ref={imgRef}
        src={activeSrc}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={handleError}
        className={cn(
          "object-cover transition-opacity duration-300 ease-out",
          loaded ? "opacity-100" : "opacity-0",
          imageClassName
        )}
      />
    </div>
  );
}
