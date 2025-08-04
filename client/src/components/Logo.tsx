import React from 'react';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "h-12 w-12" }: LogoProps) {
  return (
    <div className={`${className} flex items-center justify-center`}>
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Circular logo with colorful segments inspired by the design */}
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF6B6B" />
            <stop offset="33%" stopColor="#4ECDC4" />
            <stop offset="66%" stopColor="#45B7D1" />
            <stop offset="100%" stopColor="#96CEB4" />
          </linearGradient>
        </defs>
        
        {/* Outer circle segments */}
        <circle 
          cx="50" 
          cy="50" 
          r="40" 
          fill="none" 
          stroke="url(#gradient1)" 
          strokeWidth="8"
          strokeDasharray="15 5"
          className="animate-spin"
          style={{ animationDuration: '20s' }}
        />
        
        {/* Inner circle */}
        <circle 
          cx="50" 
          cy="50" 
          r="25" 
          fill="url(#gradient1)" 
          opacity="0.2"
        />
        
        {/* Center symbol - stylized Y */}
        <path 
          d="M 35 35 L 50 50 L 65 35 M 50 50 L 50 65" 
          stroke="#1e3a8a" 
          strokeWidth="4" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>
  );
}