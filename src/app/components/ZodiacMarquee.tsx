"use client";

import React, { useEffect, useMemo, useRef } from "react";

type ZodiacItem = {
  id: string;
  src: string;
  alt: string;
};

export default function ZodiacMarquee({
  items,
  className,
  baseDurationMs = 22000,
  hoverPlaybackRate = 0.55,
}: {
  items: ZodiacItem[];
  className?: string;
  baseDurationMs?: number;
  hoverPlaybackRate?: number;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const animationRef = useRef<Animation | null>(null);

  const doubled = useMemo(() => [...items, ...items], [items]);

  useEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;

    const start = () => {
      animationRef.current?.cancel();

      // We render items twice. Slide by half the scrollWidth to loop seamlessly.
      const distance = inner.scrollWidth / 2;
      if (!Number.isFinite(distance) || distance <= 0) return;

      animationRef.current = inner.animate(
        [{ transform: "translateX(0px)" }, { transform: `translateX(-${distance}px)` }],
        { duration: baseDurationMs, iterations: Infinity, easing: "linear" }
      );
      animationRef.current.playbackRate = 1;
    };

    start();

    const ro = new ResizeObserver(() => start());
    ro.observe(inner);

    return () => {
      ro.disconnect();
      animationRef.current?.cancel();
    };
  }, [baseDurationMs, doubled.length]);

  const slowDown = () => {
    if (!animationRef.current) return;
    animationRef.current.playbackRate = hoverPlaybackRate;
  };

  const normalSpeed = () => {
    if (!animationRef.current) return;
    animationRef.current.playbackRate = 1;
  };

  return (
    <div
      ref={containerRef}
      className={className}
      onMouseEnter={slowDown}
      onMouseLeave={normalSpeed}
    >
      <div className="overflow-hidden w-full">
        <div ref={innerRef} className="flex w-max">
          {doubled.map((z, idx) => (
            <div key={`${z.id}-${idx}`} className="px-6">
              <div className="h-20 w-20 mob:h-24 mob:w-24 rounded-full bg-[#D0D803] flex items-center justify-center">
                <img src={z.src} alt={z.alt} className="h-12 w-12 mob:h-16 mob:w-16" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

