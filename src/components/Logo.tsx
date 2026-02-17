import React from 'react';

const Logo = ({ className }: { className?: string }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 160 40"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="eBazaar"
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: 'hsl(var(--accent))', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <text
        fontFamily="Inter, sans-serif"
        fontSize="30"
        fontWeight="bold"
        fill="url(#logoGradient)"
        x="0"
        y="30"
      >
        eBazaar
      </text>
    </svg>
  );
};

export default Logo;
