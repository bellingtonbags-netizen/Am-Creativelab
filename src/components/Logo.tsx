import React from "react";

interface LogoProps {
  className?: string;
  showSubtitle?: boolean;
}

export default function Logo({ className = "h-12", showSubtitle = false }: LogoProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center select-none" id="brand-logo">
      <div className={`flex items-center gap-3 ${className}`}>
        {/* Custom SVG Monogram reflecting the golden A, silver M and pen tool curve */}
        <svg
          viewBox="0 0 120 120"
          className="h-full w-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background subtle circle */}
          <circle cx="60" cy="60" r="56" fill="#0e0e10" stroke="#1c1c1f" strokeWidth="2" />
          
          <defs>
            {/* Gold Gradients */}
            <linearGradient id="goldGradient" x1="20" y1="20" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF8D6" />
              <stop offset="30%" stopColor="#D4AF37" />
              <stop offset="70%" stopColor="#AA7C11" />
              <stop offset="100%" stopColor="#F3E5AB" />
            </linearGradient>
            
            <linearGradient id="silverGradient" x1="40" y1="40" x2="110" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#E4E4E7" />
              <stop offset="100%" stopColor="#A1A1AA" />
            </linearGradient>

            {/* Glowing filter */}
            <filter id="goldGlow" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Pen Tool Vector Sweep */}
          <path
            d="M 40 75 Q 85 45 92 65 Q 98 85 70 95 Q 60 98 52 94"
            stroke="url(#goldGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.9"
          />

          {/* Golden Letter A */}
          <path
            d="M 32 90 L 52 35 L 68 35 L 82 90 L 71 90 L 66 73 L 44 73 L 39 90 Z"
            fill="url(#goldGradient)"
          />
          {/* Inner triangle cutout of A */}
          <path
            d="M 47 64 L 63 64 L 55 42 Z"
            fill="#0e0e10"
          />

          {/* Silver/White Letter M (Interlinked behind/above A) */}
          <path
            d="M 54 90 L 54 50 L 68 76 L 76 76 L 90 50 L 90 90 L 100 90 L 100 38 L 87 38 L 72 66 L 57 38 L 44 38 L 44 90 Z"
            fill="url(#silverGradient)"
            opacity="0.95"
          />

          {/* Pen Tool Nib Accent */}
          <g transform="translate(90, 52) rotate(42)">
            {/* Nib Base */}
            <path
              d="M -4 -8 L 4 -8 L 5 0 L 0 12 L -5 0 Z"
              fill="url(#goldGradient)"
            />
            {/* Nib split line */}
            <line x1="0" y1="-8" x2="0" y2="4" stroke="#0e0e10" strokeWidth="1" />
            {/* Nib breather hole */}
            <circle cx="0" cy="4" r="1.2" fill="#0e0e10" />
          </g>
        </svg>

        <div className="flex flex-col items-start leading-none">
          <span className="font-display text-lg sm:text-xl font-bold tracking-[0.18em] uppercase text-white">
            Am<span className="text-gold-500 font-extrabold">creative</span>lab
          </span>
          <span className="text-[9px] sm:text-[10px] tracking-[0.45em] text-neutral-400 font-mono uppercase mt-1">
            Photo Editing Studio
          </span>
        </div>
      </div>
      
      {showSubtitle && (
        <p className="text-[10px] tracking-[0.3em] text-gold-500 font-mono uppercase mt-2 border-t border-neutral-800 pt-1.5 w-full">
          Creative Designs. Strong Impact.
        </p>
      )}
    </div>
  );
}
