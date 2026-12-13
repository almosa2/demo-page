import React from 'react';

interface LogoProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Wordmark: "theline."
 * Keeps letterforms dark (#202722) on light surfaces or white (#FFFFFF) on dark footer,
 * with ONLY the dot above "i" and the final period "." in Burnt Orange (#EA7949).
 */
export function TheLineLogo({ tone = 'dark', size = 'md' }: LogoProps) {
  const inkColor = tone === 'light' ? '#FFFFFF' : '#202722';
  const dimensions =
    size === 'sm'
      ? { width: 84, height: 24, fontSize: '21px' }
      : size === 'lg'
      ? { width: 108, height: 30, fontSize: '27px' }
      : { width: 94, height: 26, fontSize: '23px' };

  return (
    <span
      className="inline-flex items-baseline font-bold tracking-[-0.035em] leading-none select-none whitespace-nowrap shrink-0"
      style={{
        color: inkColor,
        fontSize: dimensions.fontSize,
        minWidth: `${dimensions.width}px`,
        height: `${dimensions.height}px`,
      }}
      aria-label="theline."
    >
      <span>thel</span>
      <span className="relative inline-block">
        <span>&#x0131;</span>
        <span
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 rounded-full bg-[#EA7949]"
          style={{
            width: '0.18em',
            height: '0.18em',
            top: '0.07em',
          }}
        />
      </span>
      <span>ne</span>
      <span className="text-[#EA7949]">.</span>
    </span>
  );
}

interface SignatureTrajectoryProps {
  variant?: 'watermark' | 'compact' | 'category' | 'connector' | 'portrait' | 'book' | 'footer';
  className?: string;
}

/**
 * The Signature Trajectory:
 * Continuous brand line with Burnt Orange start & end markers, Forest Green primary arc,
 * and Scientific Blue secondary trajectory.
 */
export function SignatureTrajectory({
  variant = 'compact',
  className = '',
}: SignatureTrajectoryProps) {
  if (variant === 'watermark') {
    return (
      <svg
        viewBox="0 0 720 380"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <path
          d="M28 320 C 145 316, 185 188, 290 198 C 395 208, 435 84, 575 74 C 630 70, 672 58, 696 42"
          stroke="#315F49"
          strokeOpacity="0.07"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M28 296 C 175 292, 230 232, 355 212 C 470 194, 550 132, 696 96"
          stroke="#527B9A"
          strokeOpacity="0.06"
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
        <circle cx="28" cy="320" r="5" fill="#EA7949" fillOpacity="0.14" />
        <circle cx="290" cy="198" r="5" fill="#EA7949" fillOpacity="0.14" />
        <circle cx="696" cy="42" r="5" fill="#EA7949" fillOpacity="0.14" />
      </svg>
    );
  }

  if (variant === 'connector') {
    return (
      <svg
        viewBox="0 0 1120 72"
        fill="none"
        aria-hidden="true"
        className={`w-full h-14 ${className}`}
      >
        <path
          d="M16 52 C 180 50, 270 18, 420 28 C 560 38, 630 56, 770 30 C 900 6, 995 16, 1104 14"
          stroke="#527B9A"
          strokeOpacity="0.32"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          d="M16 44 C 195 44, 290 22, 430 24 C 570 26, 650 50, 790 26 C 915 4, 1005 18, 1104 12"
          stroke="#315F49"
          strokeWidth="2"
          strokeLinecap="round"
          className="signature-draw"
        />
        <circle cx="16" cy="44" r="4" fill="#EA7949" />
        <circle cx="430" cy="24" r="4" fill="#315F49" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="790" cy="26" r="4.5" fill="#EA7949" />
        <circle cx="1104" cy="12" r="4.5" fill="#EA7949" />
      </svg>
    );
  }

  if (variant === 'portrait') {
    return (
      <svg
        viewBox="0 0 160 360"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <path
          d="M132 332 C 122 252, 48 232, 62 158 C 76 84, 134 72, 128 18"
          stroke="#315F49"
          strokeOpacity="0.22"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M144 332 C 124 270, 74 246, 86 172"
          stroke="#527B9A"
          strokeOpacity="0.2"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <circle cx="132" cy="332" r="3.5" fill="#EA7949" fillOpacity="0.5" />
        <circle cx="62" cy="158" r="3.5" fill="#EA7949" fillOpacity="0.5" />
        <circle cx="128" cy="18" r="3.5" fill="#EA7949" fillOpacity="0.5" />
      </svg>
    );
  }

  if (variant === 'book') {
    return (
      <svg viewBox="0 0 220 140" fill="none" aria-hidden="true" className={className}>
        <g stroke="#E7EBE8" strokeWidth="1">
          <line x1="20" y1="30" x2="200" y2="30" />
          <line x1="20" y1="65" x2="200" y2="65" />
          <line x1="20" y1="100" x2="200" y2="100" />
          <line x1="65" y1="15" x2="65" y2="120" />
          <line x1="115" y1="15" x2="115" y2="120" />
          <line x1="165" y1="15" x2="165" y2="120" />
        </g>
        <path
          d="M24 108 C 62 104, 82 64, 114 68 C 146 72, 162 28, 196 22"
          stroke="#527B9A"
          strokeOpacity="0.5"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <path
          d="M24 114 C 60 112, 84 48, 118 52 C 150 56, 168 20, 196 16"
          stroke="#315F49"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="24" cy="114" r="4" fill="#EA7949" />
        <circle cx="118" cy="52" r="4" fill="#315F49" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="196" cy="16" r="4.5" fill="#EA7949" />
      </svg>
    );
  }

  if (variant === 'footer') {
    return (
      <svg viewBox="0 0 180 34" fill="none" aria-hidden="true" className={className}>
        <path
          d="M8 26 C 44 26, 62 11, 94 16 C 126 21, 144 6, 172 6"
          stroke="#527B9A"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <path
          d="M8 22 C 42 22, 64 9, 96 14 C 128 19, 146 5, 172 5"
          stroke="#315F49"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="8" cy="22" r="3" fill="#EA7949" />
        <circle cx="96" cy="14" r="3" fill="#315F49" />
        <circle cx="172" cy="5" r="3" fill="#EA7949" />
      </svg>
    );
  }

  // compact or category
  const isCategory = variant === 'category';
  return (
    <svg
      viewBox="0 0 140 36"
      fill="none"
      aria-hidden="true"
      className={isCategory ? `w-32 h-8 ${className}` : `w-24 h-6 ${className}`}
    >
      <path
        d="M6 28 C 36 27, 46 11, 72 16 C 96 21, 110 7, 134 6"
        stroke="#527B9A"
        strokeOpacity="0.45"
        strokeWidth="1.25"
        strokeDasharray="3 3"
      />
      <path
        d="M6 25 C 34 25, 48 9, 72 13 C 96 17, 112 5, 134 5"
        stroke="#315F49"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="6" cy="25" r="3" fill="#EA7949" />
      <circle cx="72" cy="13" r="3" fill="#315F49" stroke="#FFFFFF" strokeWidth="1.25" />
      <circle cx="134" cy="5" r="3" fill="#EA7949" />
    </svg>
  );
}
