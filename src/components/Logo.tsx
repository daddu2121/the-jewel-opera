"use client";

interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = "", size = 48 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="The Jewel Opera Logo"
    >
      <defs>
        {/* Luxury Champagne Gold Metallic Gradient */}
        <linearGradient id="tjoGoldGrad" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#DFBA73" />
          <stop offset="25%" stopColor="#C29B53" />
          <stop offset="50%" stopColor="#F5E1A4" />
          <stop offset="70%" stopColor="#B88E44" />
          <stop offset="100%" stopColor="#E0BD77" />
        </linearGradient>

        {/* Highlight Gradient for Diamond */}
        <linearGradient id="tjoDiamondGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2D6" />
          <stop offset="50%" stopColor="#DFBA73" />
          <stop offset="100%" stopColor="#B88E44" />
        </linearGradient>
      </defs>

      {/* ─── Diamond Solitaire Mount at Top (Zero Blue Background) ─── */}
      <g>
        {/* Diamond Table */}
        <polygon
          points="86,30 114,30 126,38 74,38"
          fill="url(#tjoDiamondGrad)"
          stroke="url(#tjoGoldGrad)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Diamond Pavilion / Lower Body */}
        <polygon
          points="74,38 126,38 100,52"
          fill="url(#tjoGoldGrad)"
          stroke="url(#tjoGoldGrad)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Diamond Inner Facets */}
        <line x1="86" y1="30" x2="88" y2="38" stroke="#FFFFFF" strokeWidth="1" opacity="0.6" />
        <line x1="114" y1="30" x2="112" y2="38" stroke="#FFFFFF" strokeWidth="1" opacity="0.6" />
        <line x1="88" y1="38" x2="100" y2="52" stroke="#FFFFFF" strokeWidth="1" opacity="0.5" />
        <line x1="112" y1="38" x2="100" y2="52" stroke="#FFFFFF" strokeWidth="1" opacity="0.5" />
      </g>

      {/* ─── Outer Ring Band ─── */}
      <circle
        cx="100"
        cy="114"
        r="64"
        stroke="url(#tjoGoldGrad)"
        strokeWidth="9"
        fill="none"
        strokeLinecap="round"
      />

      {/* Ring Inner Hairline Depth Accent */}
      <circle
        cx="100"
        cy="114"
        r="57.5"
        stroke="url(#tjoGoldGrad)"
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />

      {/* ─── Interwoven "TJ" Monogram In Center ─── */}
      <g stroke="url(#tjoGoldGrad)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Top "T" Horizontal Bar */}
        <path
          d="M74 80 L126 80"
          strokeWidth="7"
        />

        {/* Left "J" Stylized Stem & Hook */}
        <path
          d="M93 80 L93 134 C93 146 82 148 76 142 C72 138 72 131 73 126"
          strokeWidth="6.5"
        />

        {/* Intersecting Right "T / J" Arm */}
        <path
          d="M107 80 L107 142 C107 150 102 153 98 152"
          strokeWidth="6"
        />
      </g>
    </svg>
  );
}
