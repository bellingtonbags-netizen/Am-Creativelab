import React, { useState, useRef, useEffect } from "react";
import { Eye, ArrowLeftRight } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeUrl: string;
  afterUrl: string;
  title?: string;
  className?: string;
  key?: string | number;
}

export default function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  title,
  className = "",
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [imgLoaded, setImgLoaded] = useState({ before: false, after: false });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove, { passive: false });
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onTouchStart = () => {
    setIsDragging(true);
  };

  return (
    <div className={`flex flex-col w-full ${className}`} id="slider-root">
      <div
        ref={containerRef}
        className="relative aspect-video w-full overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 shadow-2xl select-none group cursor-ew-resize"
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        id="slider-container"
      >
        {/* Skeleton Loader */}
        {(!imgLoaded.before || !imgLoaded.after) && (
          <div className="absolute inset-0 flex items-center justify-center bg-neutral-950 text-neutral-500 animate-pulse">
            <span className="text-sm font-mono tracking-widest uppercase">Loading Canvas...</span>
          </div>
        )}

        {/* After Image (Base) */}
        <img
          src={afterUrl || "https://picsum.photos/seed/after/800/450"}
          alt={title ? `${title} - After` : "After Photo Editing"}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            imgLoaded.after ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImgLoaded((prev) => ({ ...prev, after: true }))}
          referrerPolicy="no-referrer"
          id="slider-img-after"
        />

        {/* Before Image (Overlay clipped from right) */}
        <img
          src={beforeUrl || "https://picsum.photos/seed/before/800/450"}
          alt={title ? `${title} - Before` : "Before Photo Editing"}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            imgLoaded.before ? "opacity-100" : "opacity-0"
          }`}
          style={{
            clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
          }}
          onLoad={() => setImgLoaded((prev) => ({ ...prev, before: true }))}
          referrerPolicy="no-referrer"
          id="slider-img-before"
        />

        {/* Text Badges */}
        <div className="absolute bottom-4 left-4 z-20 pointer-events-none rounded bg-black/75 px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-neutral-400 backdrop-blur-md">
          Before
        </div>
        <div className="absolute bottom-4 right-4 z-20 pointer-events-none rounded bg-gold-500 px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-neutral-950 font-bold backdrop-blur-md">
          After
        </div>

        {/* Slider Handle Line */}
        <div
          className="absolute bottom-0 top-0 z-30 w-0.5 bg-gold-500/80 cursor-ew-resize pointer-events-none group-hover:bg-gold-500 transition-colors"
          style={{ left: `${sliderPosition}%` }}
          id="slider-line"
        >
          {/* Slider Center Knob */}
          <div
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-gold-400 bg-neutral-950 text-gold-500 shadow-2xl backdrop-blur-md hover:scale-110 active:scale-95 transition-transform"
            id="slider-knob"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
