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

/** Hand-drawn crescent moon & stars doodle echoing late-night 4 AM hours. */
export function MoonStarDoodle({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <path
        d="M27.5 8.5C21.5 9.2 16.8 14.3 16.8 20.5C16.8 27.2 22.2 32.6 28.9 32.6C31.5 32.6 33.9 31.8 35.8 30.4C33.4 35.2 28.4 38.5 22.6 38.5C14.5 38.5 8 32 8 23.9C8 15.9 14.4 9.4 22.4 9.3C24.2 9.3 25.9 9 27.5 8.5Z"
        fill="#FFF8EC"
        stroke="#1B1613"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M32 6L33.4 10.2L37.5 11.5L33.4 12.8L32 17L30.6 12.8L26.5 11.5L30.6 10.2L32 6Z"
        fill="#EB4A1B"
        stroke="#1B1613"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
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

/**
 * Neo-pop screenprint poster illustration for the right-side tilted collage card:
 * crescent moon, stars, UNO/Jenga game accents, steaming kulhad chai & melting cheese drips.
 */
export function LateNightVibePoster() {
  return (
    <svg
      viewBox="0 0 360 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full aspect-[3/4] block"
      role="img"
      aria-label="Late-night cafe poster with crescent moon, stacked Jenga blocks, playing cards, steaming kulhad chai, and melting cheese waves"
    >
      {/* Background espresso ink night sky */}
      <rect width="360" height="480" fill="#1B1613" />

      {/* Melted cheese wave dripping from top */}
      <path
        d="M0 0H360V88C334 88 326 128 298 128C272 128 264 76 236 76C208 76 196 144 166 144C136 144 128 84 98 84C68 84 62 122 36 122C16 122 10 98 0 92V0Z"
        fill="#F6BD23"
      />
      <path
        d="M0 92C10 98 16 122 36 122C62 122 68 84 98 84C128 84 136 144 166 144C196 144 208 76 236 76C264 76 272 128 298 128C326 128 334 88 360 88"
        stroke="#1B1613"
        strokeWidth="5"
      />

      {/* Big cheese badge at top */}
      <text
        x="180"
        y="52"
        textAnchor="middle"
        fill="#1B1613"
        fontFamily="Archivo Black, sans-serif"
        fontSize="26"
        letterSpacing="1"
      >
        OPEN TILL 4 AM
      </text>

      {/* Moon & twinkling stars */}
      <path
        d="M118 165C92 170 76 194 80 220C84 246 108 264 134 260C144 258 153 254 160 247C149 270 124 285 96 281C61 276 37 244 42 209C47 175 78 151 113 156C115 156 117 157 118 165Z"
        fill="#FFF8EC"
        stroke="#F6BD23"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M168 172L173 185L186 190L173 195L168 208L163 195L150 190L163 185L168 172Z"
        fill="#EB4A1B"
      />
      <circle cx="58" cy="148" r="4" fill="#F6BD23" />
      <circle cx="292" cy="158" r="5" fill="#FFF8EC" />
      <circle cx="318" cy="196" r="3.5" fill="#F6BD23" />

      {/* Stacked Jenga-style wooden block tower */}
      <g transform="translate(212, 180)">
        <rect x="0" y="96" width="96" height="22" rx="4" fill="#FCE28B" stroke="#FFF8EC" strokeWidth="2.5" />
        <rect x="6" y="72" width="84" height="22" rx="4" fill="#F6BD23" stroke="#FFF8EC" strokeWidth="2.5" />
        <rect x="12" y="48" width="96" height="22" rx="4" fill="#EB4A1B" stroke="#FFF8EC" strokeWidth="2.5" />
        <rect x="4" y="24" width="84" height="22" rx="4" fill="#FCE28B" stroke="#FFF8EC" strokeWidth="2.5" />
        <rect x="18" y="0" width="76" height="22" rx="4" fill="#F6BD23" stroke="#FFF8EC" strokeWidth="2.5" />
        <line x1="36" y1="72" x2="36" y2="94" stroke="#1B1613" strokeWidth="2" opacity="0.4" />
        <line x1="62" y1="72" x2="62" y2="94" stroke="#1B1613" strokeWidth="2" opacity="0.4" />
        <line x1="48" y1="24" x2="48" y2="46" stroke="#1B1613" strokeWidth="2" opacity="0.4" />
      </g>

      {/* Tilted UNO-inspired game cards */}
      <g transform="translate(52, 302) rotate(-14)">
        <rect x="0" y="0" width="72" height="104" rx="12" fill="#EB4A1B" stroke="#FFF8EC" strokeWidth="4" />
        <ellipse cx="36" cy="52" rx="22" ry="34" transform="rotate(18 36 52)" fill="#F6BD23" />
        <text x="36" y="61" textAnchor="middle" fill="#1B1613" fontFamily="Archivo Black, sans-serif" fontSize="26">
          4
        </text>
      </g>
      <g transform="translate(96, 294) rotate(8)">
        <rect x="0" y="0" width="72" height="104" rx="12" fill="#F6BD23" stroke="#FFF8EC" strokeWidth="4" />
        <ellipse cx="36" cy="52" rx="22" ry="34" transform="rotate(-16 36 52)" fill="#FFF8EC" />
        <text x="36" y="59" textAnchor="middle" fill="#EB4A1B" fontFamily="Permanent Marker, cursive" fontSize="22">
          AM
        </text>
      </g>

      {/* Steaming Kulhad Chai cup */}
      <g transform="translate(222, 312)">
        {/* Steam lines */}
        <path d="M22 -6C15 -18 29 -24 23 -36" stroke="#FFF8EC" strokeWidth="4" strokeLinecap="round" />
        <path d="M46 -2C39 -15 53 -22 47 -34" stroke="#F6BD23" strokeWidth="4" strokeLinecap="round" />
        <path d="M68 -6C62 -17 75 -24 70 -35" stroke="#EB4A1B" strokeWidth="3.5" strokeLinecap="round" />
        {/* Clay cup body */}
        <path
          d="M8 10H82L70 96C69 102 64 106 58 106H32C26 106 21 102 20 96L8 10Z"
          fill="#EB4A1B"
          stroke="#FFF8EC"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <ellipse cx="45" cy="10" rx="37" ry="10" fill="#FCE28B" stroke="#FFF8EC" strokeWidth="3.5" />
        <ellipse cx="45" cy="10" rx="26" ry="5.5" fill="#1B1613" opacity="0.55" />
        <path d="M16 42H74" stroke="#F6BD23" strokeWidth="3.5" strokeDasharray="6 5" />
        <path d="M20 72H70" stroke="#FFF8EC" strokeWidth="3" opacity="0.7" />
      </g>

      {/* Bottom tagline bar */}
      <rect x="28" y="428" width="304" height="34" rx="17" fill="#F6BD23" />
      <text
        x="180"
        y="451"
        textAnchor="middle"
        fill="#1B1613"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        fontSize="13"
        letterSpacing="1.4"
      >
        CHAI • SHAKES • UNO • JENGA
      </text>
    </svg>
  );
}

/** Bold neo-pop inline artwork for companion arched menu cards. */
export type MenuArtKey =
  | 'cheesy-momos'
  | 'tandoori-momos'
  | 'paneer-momos'
  | 'peri-fries'
  | 'fast-food'
  | 'kulhad-chai'
  | 'healthy-salads';

export function MenuCardArtwork({ variant }: { variant: MenuArtKey }) {
  switch (variant) {
    case 'cheesy-momos':
      return (
        <svg viewBox="0 0 280 280" className="w-full h-full block" aria-hidden="true">
          <rect width="280" height="280" fill="#F6BD23" />
          <circle cx="140" cy="158" r="96" fill="#FFF8EC" stroke="#1B1613" strokeWidth="5" />
          {/* Three plump momos covered in melted cheese */}
          <path d="M68 158C68 126 102 112 126 130C140 140 140 164 122 174C100 186 68 180 68 158Z" fill="#FFF8EC" stroke="#1B1613" strokeWidth="4.5" />
          <path d="M150 132C176 112 212 128 212 158C212 182 178 186 156 174C138 164 138 142 150 132Z" fill="#FFF8EC" stroke="#1B1613" strokeWidth="4.5" />
          <path d="M98 186C98 150 182 150 182 186C182 212 98 212 98 186Z" fill="#FFF8EC" stroke="#1B1613" strokeWidth="4.5" />
          {/* Melted cheese drizzle */}
          <path
            d="M84 146C106 130 172 130 196 146C198 156 184 156 178 172C174 182 162 178 158 164C152 150 142 188 128 188C114 188 110 156 98 164C88 170 80 158 84 146Z"
            fill="#FCE28B"
            stroke="#1B1613"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="116" cy="112" r="5" fill="#EB4A1B" />
          <circle cx="164" cy="108" r="4" fill="#EB4A1B" />
          <path d="M126 98C122 86 132 82 128 70" stroke="#1B1613" strokeWidth="4" strokeLinecap="round" />
          <path d="M152 98C148 86 158 82 154 70" stroke="#EB4A1B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'tandoori-momos':
      return (
        <svg viewBox="0 0 280 280" className="w-full h-full block" aria-hidden="true">
          <rect width="280" height="280" fill="#EB4A1B" />
          <circle cx="140" cy="158" r="96" fill="#1B1613" stroke="#FFF8EC" strokeWidth="5" />
          {/* Smoky flames */}
          <path d="M98 112C102 90 120 82 124 66C136 82 136 96 144 104C150 86 164 78 166 64C182 82 186 104 176 122H98Z" fill="#F6BD23" stroke="#FFF8EC" strokeWidth="3" strokeLinejoin="round" />
          {/* Smoky charred momos */}
          <ellipse cx="104" cy="164" rx="34" ry="26" fill="#EB4A1B" stroke="#FFF8EC" strokeWidth="4.5" />
          <ellipse cx="176" cy="164" rx="34" ry="26" fill="#EB4A1B" stroke="#FFF8EC" strokeWidth="4.5" />
          <ellipse cx="140" cy="186" rx="40" ry="28" fill="#EB4A1B" stroke="#FFF8EC" strokeWidth="4.5" />
          {/* Char marks */}
          <path d="M120 176L134 186M148 176L160 186M94 156L108 164M168 156L182 164" stroke="#1B1613" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="140" cy="134" r="6" fill="#FCE28B" />
        </svg>
      );
    case 'paneer-momos':
      return (
        <svg viewBox="0 0 280 280" className="w-full h-full block" aria-hidden="true">
          <rect width="280" height="280" fill="#FCE28B" />
          <circle cx="140" cy="158" r="96" fill="#FFF8EC" stroke="#1B1613" strokeWidth="5" />
          {/* Leaf green badge */}
          <rect x="192" y="64" width="32" height="32" rx="6" fill="#FFF8EC" stroke="#1B1613" strokeWidth="3.5" />
          <circle cx="208" cy="80" r="8" fill="#2E7D32" />
          {/* Dumpling basket */}
          <path d="M68 164H212L198 206H82L68 164Z" fill="#F6BD23" stroke="#1B1613" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M84 162C84 128 136 122 140 162" fill="#FFF8EC" stroke="#1B1613" strokeWidth="4.5" />
          <path d="M140 162C144 122 196 128 196 162" fill="#FFF8EC" stroke="#1B1613" strokeWidth="4.5" />
          <path d="M110 156C110 120 170 120 170 156" fill="#FFF8EC" stroke="#1B1613" strokeWidth="4.5" />
          {/* Green chutney side dots */}
          <circle cx="128" cy="134" r="4" fill="#2E7D32" />
          <circle cx="150" cy="138" r="4" fill="#EB4A1B" />
          <path d="M120 108C116 94 128 88 124 76" stroke="#1B1613" strokeWidth="4" strokeLinecap="round" />
          <path d="M148 108C144 94 156 88 152 76" stroke="#2E7D32" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'peri-fries':
      return (
        <svg viewBox="0 0 280 280" className="w-full h-full block" aria-hidden="true">
          <rect width="280" height="280" fill="#FCE28B" />
          {/* Fries sticking out */}
          <g stroke="#1B1613" strokeWidth="4" strokeLinejoin="round">
            <rect x="86" y="76" width="22" height="90" rx="6" transform="rotate(-10 86 76)" fill="#F6BD23" />
            <rect x="112" y="60" width="22" height="104" rx="6" transform="rotate(-3 112 60)" fill="#F6BD23" />
            <rect x="138" y="66" width="22" height="98" rx="6" transform="rotate(4 138 66)" fill="#F6BD23" />
            <rect x="164" y="80" width="22" height="88" rx="6" transform="rotate(12 164 80)" fill="#F6BD23" />
          </g>
          {/* Red carton */}
          <path d="M74 142C96 154 184 154 206 142L190 232H90L74 142Z" fill="#EB4A1B" stroke="#1B1613" strokeWidth="5" strokeLinejoin="round" />
          <circle cx="140" cy="188" r="22" fill="#FFF8EC" stroke="#1B1613" strokeWidth="4" />
          <path d="M140 174L144 184L154 188L144 192L140 202L136 192L126 188L136 184L140 174Z" fill="#F6BD23" />
          {/* Peri peri spice sparks */}
          <circle cx="72" cy="96" r="5" fill="#EB4A1B" />
          <circle cx="210" cy="108" r="5" fill="#EB4A1B" />
          <circle cx="198" cy="70" r="4" fill="#1B1613" />
        </svg>
      );
    case 'fast-food':
      return (
        <svg viewBox="0 0 280 280" className="w-full h-full block" aria-hidden="true">
          <rect width="280" height="280" fill="#1B1613" />
          {/* Pizza slice */}
          <path d="M140 62L222 198C168 220 112 220 58 198L140 62Z" fill="#F6BD23" stroke="#FFF8EC" strokeWidth="5" strokeLinejoin="round" />
          <path d="M58 198C112 224 168 224 222 198L212 180C166 202 114 202 68 180L58 198Z" fill="#EB4A1B" stroke="#FFF8EC" strokeWidth="4" strokeLinejoin="round" />
          {/* Cheese & toppings */}
          <circle cx="136" cy="132" r="14" fill="#EB4A1B" stroke="#1B1613" strokeWidth="3.5" />
          <circle cx="108" cy="166" r="12" fill="#EB4A1B" stroke="#1B1613" strokeWidth="3.5" />
          <circle cx="168" cy="162" r="13" fill="#EB4A1B" stroke="#1B1613" strokeWidth="3.5" />
          <circle cx="144" cy="104" r="6" fill="#FFF8EC" />
          <circle cx="122" cy="150" r="5" fill="#FFF8EC" />
          {/* Steam/sparkle accent */}
          <path d="M76 86L81 98L93 103L81 108L76 120L71 108L59 103L71 98L76 86Z" fill="#F6BD23" />
        </svg>
      );
    case 'kulhad-chai':
      return (
        <svg viewBox="0 0 280 280" className="w-full h-full block" aria-hidden="true">
          <rect width="280" height="280" fill="#FCE28B" />
          <circle cx="140" cy="166" r="94" fill="#FFF8EC" stroke="#1B1613" strokeWidth="5" />
          {/* Steam swirls */}
          <path d="M116 108C108 92 126 84 118 68" stroke="#1B1613" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M142 104C134 86 154 78 144 62" stroke="#EB4A1B" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M168 108C160 92 178 84 170 68" stroke="#1B1613" strokeWidth="4.5" strokeLinecap="round" />
          {/* Terracotta kulhad cup */}
          <path d="M90 124H190L174 222C173 228 168 232 162 232H118C112 232 107 228 106 222L90 124Z" fill="#EB4A1B" stroke="#1B1613" strokeWidth="5" strokeLinejoin="round" />
          <ellipse cx="140" cy="124" rx="50" ry="13" fill="#F6BD23" stroke="#1B1613" strokeWidth="4.5" />
          <ellipse cx="140" cy="124" rx="36" ry="7" fill="#1B1613" opacity="0.45" />
          <path d="M99 162H181" stroke="#FCE28B" strokeWidth="4" strokeDasharray="8 6" />
          <path d="M104 196H176" stroke="#1B1613" strokeWidth="3.5" opacity="0.6" />
        </svg>
      );
    case 'healthy-salads':
      return (
        <svg viewBox="0 0 280 280" className="w-full h-full block" aria-hidden="true">
          <rect width="280" height="280" fill="#FFF8EC" />
          {/* Fresh green & cheddar salad bowl */}
          <path d="M62 156H218C218 206 184 234 140 234C96 234 62 206 62 156Z" fill="#F6BD23" stroke="#1B1613" strokeWidth="5" strokeLinejoin="round" />
          {/* Leaves & veggies */}
          <circle cx="102" cy="138" r="26" fill="#2E7D32" stroke="#1B1613" strokeWidth="4" />
          <circle cx="144" cy="122" r="28" fill="#43A047" stroke="#1B1613" strokeWidth="4" />
          <circle cx="182" cy="138" r="24" fill="#2E7D32" stroke="#1B1613" strokeWidth="4" />
          <circle cx="122" cy="146" r="14" fill="#EB4A1B" stroke="#1B1613" strokeWidth="3.5" />
          <circle cx="164" cy="146" r="12" fill="#FCE28B" stroke="#1B1613" strokeWidth="3.5" />
          {/* Sandwich triangle tucked beside */}
          <path d="M150 96L212 96L182 146Z" fill="#FFF8EC" stroke="#1B1613" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="72" cy="96" r="6" fill="#2E7D32" />
          <circle cx="218" cy="128" r="5" fill="#F6BD23" />
        </svg>
      );
  }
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
