import React from 'react';

interface AppIconProps {
  className?: string;
  size?: number;
  withConfetti?: boolean;
}

export default function AppIcon({ className = '', size = 48, withConfetti = false }: AppIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Decorative Confetti / Orbital Stardust (Emulates the uploaded image scribble texture) */}
      {withConfetti && (
        <g opacity="0.85">
          {/* Turquoise/Sky Swirl Dots */}
          <circle cx="30" cy="50" r="1.5" fill="#38BDF8" opacity="0.6" />
          <circle cx="20" cy="80" r="1.2" fill="#38BDF8" opacity="0.4" />
          <circle cx="45" cy="110" r="1.8" fill="#38BDF8" opacity="0.7" />
          <circle cx="120" cy="30" r="2" fill="#38BDF8" opacity="0.5" />
          <circle cx="135" cy="65" r="1.5" fill="#38BDF8" opacity="0.8" />
          <circle cx="140" cy="100" r="1.3" fill="#38BDF8" opacity="0.4" />
          <circle cx="100" cy="140" r="1.7" fill="#38BDF8" opacity="0.6" />
          <circle cx="60" cy="150" r="1.2" fill="#38BDF8" opacity="0.5" />
          
          {/* Coral / Orange-Red Swirl Dots */}
          <circle cx="50" cy="25" r="1.5" fill="#F87171" opacity="0.8" />
          <circle cx="15" cy="115" r="1.2" fill="#F87171" opacity="0.5" />
          <circle cx="125" cy="115" r="1.6" fill="#F87171" opacity="0.7" />
          <circle cx="110" cy="50" r="1.4" fill="#F87171" opacity="0.6" />
          
          {/* Gold / Yellow Swirl Dots */}
          <circle cx="85" cy="15" r="1.6" fill="#FBBF24" opacity="0.7" />
          <circle cx="145" cy="45" r="1.3" fill="#FBBF24" opacity="0.5" />
          <circle cx="115" cy="130" r="1.8" fill="#FBBF24" opacity="0.8" />
          <circle cx="35" cy="135" r="1.2" fill="#FBBF24" opacity="0.6" />
          
          {/* Stylized Orbital Arcs */}
          <path d="M 20 40 A 60 60 0 0 1 140 40" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 6" strokeLinecap="round" opacity="0.2" />
          <path d="M 10 90 A 70 70 0 0 0 150 90" stroke="#F87171" strokeWidth="0.8" strokeDasharray="2 5" strokeLinecap="round" opacity="0.15" />
          <path d="M 40 140 A 50 50 0 1 1 120 140" stroke="#FBBF24" strokeWidth="1" strokeDasharray="4 8" strokeLinecap="round" opacity="0.2" />
        </g>
      )}

      {/* CORE ICON GROUP */}
      <g>
        {/* Unified Black Background Plate / Key silhouette block */}
        <path
          d="
            M 24 20 
            H 60 
            V 56 
            H 96 
            V 92 
            H 67 
            V 120
            H 91
            V 156
            H 77
            V 134
            H 53
            V 92
            H 24
            Z
          "
          fill="#000000"
          stroke="#1E293B"
          strokeWidth="1.5"
          strokeLinejoin="miter"
        />

        {/* 1. Orange Square (Top Left cell) */}
        <rect
          x="30"
          y="26"
          width="24"
          height="24"
          fill="#F97316"
          rx="1"
        />

        {/* 2. Yellow Square (Bottom Left cell) */}
        <rect
          x="30"
          y="62"
          width="24"
          height="24"
          fill="#FBBF24"
          rx="1"
        />

        {/* 3. Blue Square (Bottom Right cell) */}
        <rect
          x="66"
          y="62"
          width="24"
          height="24"
          fill="#38BDF8"
          rx="1"
        />
      </g>
    </svg>
  );
}
