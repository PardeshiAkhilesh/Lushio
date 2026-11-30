import React from "react";

interface ShardMotifProps {
  className?: string;
  palette?: {
    lime?: string;
    emerald?: string;
    deep?: string;
  };
}

export default function ShardMotif({
  className = "w-full h-full opacity-60",
  palette = {
    lime: "#D2E023",
    emerald: "#27B573",
    deep: "#07492A",
  },
}: ShardMotifProps) {
  return (
    <svg
      viewBox="0 0 1200 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Top Left Lime Shard */}
      <polygon points="0,0 480,0 160,520 0,380" fill={palette.lime} opacity="0.85" />
      
      {/* Top Center Emerald Wedge */}
      <polygon points="480,0 920,0 620,440 280,320" fill={palette.emerald} opacity="0.9" />
      
      {/* Bottom Left Deep Shard */}
      <polygon points="0,380 340,620 120,800 0,800" fill={palette.deep} opacity="0.95" />
      
      {/* Bottom Center Curved / Arc Flow */}
      <path
        d="M260,800 C420,680 720,710 1020,540 L1200,680 L1200,800 Z"
        fill={palette.emerald}
        opacity="0.8"
      />
      
      {/* Right Angular Facet */}
      <polygon points="920,0 1200,0 1200,680 840,420" fill={palette.lime} opacity="0.75" />
      
      {/* Diagonal Accent Sliver */}
      <polygon points="340,410 780,260 760,280 320,430" fill="#FFFFFF" opacity="0.3" />
    </svg>
  );
}
