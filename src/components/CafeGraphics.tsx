import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface DividerProps {
  topColor: string;
  bottomColor: string;
  className?: string;
}

/**
 * Seamless melted-cheese drip SVG divider transitioning between two flat brand colors.
 */
export function CheeseDripDivider({ topColor, bottomColor, className = '' }: DividerProps) {
  return (
    <div
      className={`w-full overflow-hidden leading-none select-none ${className}`}
      style={{ backgroundColor: bottomColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block w-full h-[54px] sm:h-[76px] lg:h-[96px]"
      >
        <path
          d="M0 0H1440V32C1408 32 1388 54 1364 54C1334 54 1326 18 1296 18C1260 18 1252 96 1212 96C1176 96 1170 40 1134 40C1098 40 1094 74 1058 74C1022 74 1014 26 972 26C930 26 922 108 880 108C838 108 830 42 786 42C746 42 742 66 704 66C666 66 654 22 612 22C570 22 560 90 520 90C480 90 474 36 434 36C394 36 382 102 340 102C298 102 292 44 252 44C212 44 202 72 162 72C122 72 114 24 72 24C40 24 20 38 0 42V0Z"
          fill={topColor}
        />
        <path
          d="M0 42C20 38 40 24 72 24C114 24 122 72 162 72C202 72 212 44 252 44C292 44 298 102 340 102C382 102 394 36 434 36C474 36 480 90 520 90C560 90 570 22 612 22C654 22 666 66 704 66C742 66 746 42 786 42C830 42 838 108 880 108C922 108 930 26 972 26C1014 26 1022 74 1058 74C1094 74 1098 40 1134 40C1170 40 1176 96 1212 96C1252 96 1260 18 1296 18C1326 18 1334 54 1364 54C1388 54 1408 32 1440 32"
          stroke="#1B1613"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/**
 * Wavy scallop SVG divider transitioning cleanly between bold neo-pop bands.
 */
export function ScallopWaveDivider({ topColor, bottomColor, className = '' }: DividerProps) {
  return (
    <div
      className={`w-full overflow-hidden leading-none select-none ${className}`}
      style={{ backgroundColor: bottomColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block w-full h-[36px] sm:h-[48px] lg:h-[58px]"
      >
        <path
          d="M0 0H1440V30C1400 58 1360 58 1320 30C1280 2 1240 2 1200 30C1160 58 1120 58 1080 30C1040 2 1000 2 960 30C920 58 880 58 840 30C800 2 760 2 720 30C680 58 640 58 600 30C560 2 520 2 480 30C440 58 400 58 360 30C320 2 280 2 240 30C200 58 160 58 120 30C80 2 40 2 0 30V0Z"
          fill={topColor}
        />
        <path
          d="M0 30C40 2 80 2 120 30C160 58 200 58 240 30C280 2 320 2 360 30C400 58 440 58 480 30C520 2 560 2 600 30C640 58 680 58 720 30C760 2 800 2 840 30C880 58 920 58 960 30C1000 2 1040 2 1080 30C1120 58 1160 58 1200 30C1240 2 1280 2 1320 30C1360 58 1400 58 1440 30"
          stroke="#1B1613"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/** Mini melted-cheese drop logo emblem paired next to the Cheezaz wordmark. */
export function CheeseMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 12.5C5 7.8 9.2 4 14 4C18.8 4 23 7.8 23 12.5C23 15.8 20.4 17.5 19.6 20.2C19.1 21.8 18.6 24 16.9 24C15.2 24 15.1 20.8 13.7 20.8C12.3 20.8 12.2 22.8 10.6 22.8C9 22.8 8.8 19.8 7.6 18C6 15.6 5 14.5 5 12.5Z"
        fill="#F6BD23"
        stroke="#1B1613"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="11.5" cy="11.5" r="1.8" fill="#EB4A1B" />
      <circle cx="16.8" cy="14" r="1.3" fill="#1B1613" />
    </svg>
  );
}

/** Hand-drawn ink music note doodle. */
export function MusicNoteDoodle({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M15 29V11L32 7V24"
        stroke="#1B1613"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse cx="11" cy="30" rx="5.5" ry="4" transform="rotate(-14 11 30)" fill="#EB4A1B" stroke="#1B1613" strokeWidth="2.4" />
      <ellipse cx="28" cy="25.5" rx="5.5" ry="4" transform="rotate(-14 28 25.5)" fill="#F6BD23" stroke="#1B1613" strokeWidth="2.4" />
    </svg>
  );
}

/** Hand-drawn swirling steam curls doodle. */
export function SteamDoodle({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 36C8 29 16 25 13 18C11 13 13 9 15 6"
        stroke="#1B1613"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M23 38C19 30 28 24 24 17C22 13 24 8 26 5"
        stroke="#1B1613"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M33 34C30 28 37 24 34 18C33 15 34 12 35 10"
        stroke="#EB4A1B"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Hand-drawn curved ink arrow pointing toward the interactive accordions. */
export function CurvedArrowDoodle({ className = 'w-20 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 14C28 8 56 14 70 30C78 39 81 48 82 55"
        stroke="#1B1613"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="6 6"
      />
      <path
        d="M70 46L82 57L93 44"
        stroke="#EB4A1B"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Small hand-drawn spark starburst. */
export function SparkDoodle({ className = 'w-7 h-7', color = '#EB4A1B' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 2L19.4 12.6L30 16L19.4 19.4L16 30L12.6 19.4L2 16L12.6 12.6L16 2Z"
        fill={color}
        stroke="#1B1613"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hand-drawn coffee bean ink doodle. */
export function CoffeeBeanDoodle({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <ellipse
        cx="18"
        cy="18"
        rx="10"
        ry="14"
        transform="rotate(28 18 18)"
        fill="#FFF8EC"
        stroke="#1B1613"
        strokeWidth="2.6"
      />
      <path
        d="M23 7C17 13 21 21 13 29"
        stroke="#1B1613"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Hand-drawn chili spark doodle. */
export function ChiliDoodle({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 9C24 6.5 26 5 28 5"
        stroke="#1B1613"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M25 10C28 16 23 26 11 30C9.5 30.5 8 29 9 27.5C13 22 15 16 17.5 11.5C19 9 23.2 7.5 25 10Z"
        fill="#EB4A1B"
        stroke="#1B1613"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  priority?: boolean;
}

/**
 * Image renderer with zero-broken-image CSS/SVG fallback.
 */
export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-[#FCE28B] text-[#1B1613] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-14 h-14 rounded-full bg-[#FFF8EC] border-2 border-[#1B1613] flex items-center justify-center">
          <Utensils className="w-6 h-6 text-[#EB4A1B]" />
        </div>
        <span className="font-display text-sm leading-tight">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
