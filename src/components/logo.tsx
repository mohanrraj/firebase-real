import type { SVGProps } from "react";

const Logo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 25"
    width="100"
    height="25"
    {...props}
  >
    <style>
      {
        ".logo-text { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; fill: currentColor; }"
      }
    </style>
    <path
      d="M5 20 L5 10 Q5 5, 10 5 L20 5 Q25 5, 25 10 L25 20 Z M15 5 L15 2.5 L12.5 0 L17.5 0 L15 2.5"
      fill="hsl(var(--primary))"
    />
    <rect x="7" y="12" width="16" height="8" rx="1" fill="hsl(var(--accent))" />
    <text x="35" y="19" className="logo-text">
      Estate Vision
    </text>
  </svg>
);
export default Logo;
