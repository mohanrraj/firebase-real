import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

const AnimatedSkyline = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1440 120"
    preserveAspectRatio="none"
    {...props}
  >
    <defs>
      <style>
        {`
        .building-window {
          animation: flicker 8s infinite;
        }
        @keyframes flicker {
          0%, 100% { opacity: 0.7; }
          20% { opacity: 0.3; }
          40% { opacity: 0.8; }
          60% { opacity: 0.5; }
          80% { opacity: 1; }
        }
        .building-window:nth-child(2n) { animation-delay: -2s; }
        .building-window:nth-child(3n) { animation-delay: -4s; }
        .building-window:nth-child(5n) { animation-delay: -6s; }
        `}
      </style>
    </defs>
    <g fill="hsl(var(--primary-foreground))" opacity="0.05">
      <path d="M0 120 V90 H20 V120z" />
      <path d="M30 120 V80 H60 V120z" />
      <path d="M50 80 V70 H55 V80z" />
      <path d="M70 120 V60 H110 V120z" />
      <rect className="building-window" x="75" y="65" width="5" height="5" rx="1"/>
      <rect className="building-window" x="85" y="65" width="5" height="5" rx="1"/>
      <rect className="building-window" x="95" y="65" width="5" height="5" rx="1"/>
      <rect className="building-window" x="75" y="75" width="5" height="5" rx="1"/>
      <rect className="building-window" x="85" y="75" width="5" height="5" rx="1"/>
      <path d="M120 120 V95 H150 V120z" />
      <path d="M160 120 V70 H180 V120z" />
      <path d="M190 120 V85 H230 V120z" />
      <rect className="building-window" x="195" y="90" width="10" height="10" rx="1"/>
      <rect className="building-window" x="215" y="90" width="10" height="10" rx="1"/>
      <path d="M240 120 V50 H290 V120z" />
      <path d="M290 120 V60 H300 L295 50 L290 60 Z" />
      <rect className="building-window" x="250" y="55" width="30" height="8" rx="1"/>
      <rect className="building-window" x="250" y="70" width="30" height="8" rx="1"/>
      <path d="M300 120 V90 H340 V120z" />
      <path d="M350 120 V80 H390 V120z" />
      <rect className="building-window" x="360" y="85" width="20" height="30" rx="1"/>
      <path d="M400 120 V75 H420 V120z" />
      <path d="M430 120 V95 H460 V120z" />
      <path d="M470 120 V80 H510 V120z" />
      <path d="M520 120 V65 H560 V120z" />
      <rect className="building-window" x="525" y="70" width="5" height="40" rx="1"/>
      <rect className="building-window" x="535" y="70" width="5" height="40" rx="1"/>
      <rect className="building-window" x="545" y="70" width="5" height="40" rx="1"/>
      
      {/* Repeating pattern for larger screens */}
      <g transform="translate(570, 0)">
        <path d="M30 120 V80 H60 V120z" />
        <path d="M50 80 V70 H55 V80z" />
        <path d="M70 120 V60 H110 V120z" />
        <rect className="building-window" x="75" y="65" width="5" height="5" rx="1"/>
        <path d="M120 120 V95 H150 V120z" />
        <path d="M190 120 V85 H230 V120z" />
        <path d="M240 120 V50 H290 V120z" />
        <rect className="building-window" x="250" y="70" width="30" height="8" rx="1"/>
        <path d="M350 120 V80 H390 V120z" />
        <path d="M470 120 V80 H510 V120z" />
      </g>
      <g transform="translate(1140, 0)">
        <path d="M0 120 V90 H20 V120z" />
        <path d="M30 120 V80 H60 V120z" />
        <path d="M70 120 V60 H110 V120z" />
        <path d="M160 120 V70 H180 V120z" />
        <path d="M190 120 V85 H230 V120z" />
        <path d="M240 120 V50 H290 V120z" />
        <path d="M300 120 V90 H340 V120z" />
      </g>
    </g>
  </svg>
);

export default AnimatedSkyline;
