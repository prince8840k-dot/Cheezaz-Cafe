/**
 * =============================================================================
 * CHEEZAZ CAFE — SINGLE EDITABLE SITE CONFIGURATION
 * =============================================================================
 * Update any address, hours, links, phone number, or menu items right here.
 * Leave `phone`, `instagramUrl`, or `zomatoUrl` as "" to hide those buttons
 * cleanly across the page until you paste in real values.
 */
const SITE_CONFIG = {
  cafeName: 'Cheezaz Cafe',
  shortWordmark: 'Cheezaz',
  address:
    'Shop No. 78/1, Main Market, Govindpuri Rd, Govindpuri, Kalkaji, New Delhi, Delhi 110019',
  metroNote: 'Main Market, ~700m from Govindpuri Metro Station',
  hoursLabel: 'Mon–Sun: 11:00 AM – 10:30 PM',
  openHour24: 11,
  closeHour24: 22.5,
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Cheezaz+Cafe+Shop+No.+78%2F1+Main+Market+Govindpuri+Kalkaji+New+Delhi+110019',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Cheezaz+Cafe+Shop+No.+78%2F1+Main+Market+Govindpuri+Kalkaji+New+Delhi+110019&t=&z=16&ie=UTF8&iwloc=&output=embed',
  phone: '', // Paste e.g. "+919876543210" to automatically enable Call / WhatsApp
  instagramUrl: '', // Paste full Instagram URL to show icon in footer & mobile drawer
  zomatoUrl: '', // Paste full Zomato URL to show icon in footer & mobile drawer
  rating: {
    score: '4.7',
    count: '14',
    justdialNote: 'Also rated 4.5 / 5 across 8 ratings on Justdial',
  },
  services: ['Dine-in', 'Takeout', 'Curbside Pickup', 'Delivery'],
  menuItems: [
    {
      id: 'veg-steam-momos',
      name: 'Veg Steam Momos',
      category: 'Momos' as const,
      description:
        'Soft steamed dumplings served piping hot with spicy chili chutney—the #1 dish locals rave about.',
      badge: 'Reviewer Favorite',
      image: '/src/assets/images/menu_veg_momos_1797842006454.jpg',
      alt: 'Plate of steaming hand-pleated vegetable momos with scallions, sesame seeds, and fiery chili chutney',
      sample: false,
    },
    {
      id: 'chinese-bowls-noodles',
      name: 'Classic Chinese Bowls & Noodles',
      category: 'Chinese' as const,
      description:
        'Bold, saucy, wok-tossed comfort plates made for sharing with the squad.',
      badge: '',
      image: '/src/assets/images/menu_chinese_noodles_1797842010690.jpg',
      alt: 'Dark bowl of wok-tossed vegetable Hakka noodles and glossy Manchurian balls lifted with chopsticks',
      sample: false,
    },
    {
      id: 'cheesy-italian-plates',
      name: 'Cheesy Italian Plates',
      category: 'Italian' as const,
      description:
        'Creamy, indulgent pasta and oven-baked comfort bites with serious cheese pull.',
      badge: '',
      image: '/src/assets/images/menu_cheesy_italian_1797842009901.jpg',
      alt: 'Oven-baked cheesy penne pasta with bubbling golden mozzarella crust and stretching cheese pull',
      sample: false,
    },
    {
      id: 'hot-cold-coffee',
      name: 'Hot & Cold Cafe Coffee',
      category: 'Coffee' as const,
      description:
        'Freshly brewed coffee to fuel long hangouts, catch-ups, and evening chats.',
      badge: '',
      image: '/src/assets/images/menu_cafe_coffee_1797842010721.jpg',
      alt: 'Swirling iced cafe coffee in a ribbed glass beside a speckled ceramic cappuccino cup with latte art',
      sample: false,
    },
  ],
};

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Clock,
  Coffee,
  ExternalLink,
  Instagram,
  MapPin,
  Menu,
  Music,
  Phone,
  ShoppingBag,
  Star,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  CheeseDripDivider,
  CheeseMark,
  ChiliDoodle,
  CoffeeBeanDoodle,
  CurvedArrowDoodle,
  MusicNoteDoodle,
  ResilientImage,
  ScallopWaveDivider,
  SparkDoodle,
  SteamDoodle,
} from './components/CafeGraphics';

type MenuCategory = 'All' | 'Momos' | 'Chinese' | 'Italian' | 'Coffee';

interface CafeStatus {
  isOpen: boolean;
  label: string;
}

/** Computes live Open/Closed status in Asia/Kolkata (IST). */
function getIstCafeStatus(): CafeStatus {
  try {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(new Date());
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const currentDecimal = hour + minute / 60;
    const isOpen =
      currentDecimal >= SITE_CONFIG.openHour24 &&
      currentDecimal < SITE_CONFIG.closeHour24;
    return {
      isOpen,
      label: isOpen ? 'Open Now' : 'Closed · Opens 11 AM',
    };
  } catch {
    return { isOpen: true, label: '11 AM – 10:30 PM' };
  }
}

const BRAND_PILLARS = [
  {
    id: 'pocket-friendly',
    title: 'Pocket-Friendly',
    copy: 'Good food at prices that actually fit student and friend-group budgets without cutting corners on taste.',
  },
  {
    id: 'jam-sessions',
    title: 'Weekly Jam Sessions',
    copy: 'Live local energy that turns an ordinary evening hangout into a happening music night.',
  },
  {
    id: 'graffiti-wall',
    title: 'Graffiti Wall & Vibes',
    copy: 'A colorful street-art backdrop, upbeat playlists, and super-polite owners right off a busy Kalkaji market lane.',
  },
];

const RITUAL_STEPS = [
  {
    step: '1',
    title: 'Grab Your Crew',
    copy: "Pull up at Main Market, Govindpuri Rd—easy drop-in whether it's 11 AM coffee or 9 PM dinner.",
    tilt: '-rotate-1 sm:-rotate-2',
    bg: 'bg-[#FFF8EC]',
  },
  {
    step: '2',
    title: 'Pick Your Order',
    copy: 'Dine in by the graffiti wall, swing by for takeout or curbside pickup, or order delivery.',
    tilt: 'rotate-1 sm:rotate-2',
    bg: 'bg-[#FCE28B]',
  },
  {
    step: '3',
    title: 'Stay for the Jam',
    copy: 'Catch our weekly jam sessions with great music and good energy till 10:30 PM.',
    tilt: '-rotate-1 sm:-rotate-1',
    bg: 'bg-[#FFF8EC]',
  },
];

const REVIEW_HIGHLIGHTS = [
  {
    id: 'rev-1',
    tag: 'Signature Dish',
    quote:
      'The Veg Steam Momos are the absolute must-try on the menu—served piping hot with standout taste and a great hangout vibe that keeps you coming back.',
    source: 'Google Maps Review Highlight',
  },
  {
    id: 'rev-2',
    tag: 'Food & Hospitality',
    quote:
      'Delicious Chinese and Italian plates paired with super-polite owners, upbeat playlists, and a fun graffiti wall that makes it easy to chill with friends.',
    source: 'Google Maps Review Highlight',
  },
  {
    id: 'rev-3',
    tag: 'Budget & Music',
    quote:
      'Genuinely pocket-friendly quality food with a lively crowd and awesome energy whenever the weekly jam sessions kick off.',
    source: 'Google Maps Review Highlight',
  },
];

const MENU_TABS: MenuCategory[] = ['All', 'Momos', 'Chinese', 'Italian', 'Coffee'];

const TICKER_ITEMS = [
  'DINE-IN',
  'TAKEOUT',
  'CURBSIDE PICKUP',
  'DELIVERY',
  'OPEN DAILY 11 AM – 10:30 PM',
  'GOVINDPURI MAIN MARKET',
];

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Jam Nights', href: '#jam-nights' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#visit' },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePillar, setActivePillar] = useState<string>('pocket-friendly');
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const [cafeStatus, setCafeStatus] = useState<CafeStatus>(() => getIstCafeStatus());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCafeStatus(getIstCafeStatus());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const filteredMenu = useMemo(() => {
    if (activeCategory === 'All') return SITE_CONFIG.menuItems;
    return SITE_CONFIG.menuItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const hasPhone = SITE_CONFIG.phone.trim().length > 0;
  const hasInstagram = SITE_CONFIG.instagramUrl.trim().length > 0;
  const hasZomato = SITE_CONFIG.zomatoUrl.trim().length > 0;
  const whatsappHref = hasPhone
    ? `https://wa.me/${SITE_CONFIG.phone.replace(/\D/g, '')}`
    : '';
  const telHref = hasPhone ? `tel:${SITE_CONFIG.phone.trim()}` : '';

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="min-h-screen bg-[#FFF8EC] text-[#1B1613]">
      {/* =================================================================
          1. STICKY FLOATING PILL NAVBAR
          ================================================================= */}
      <header className="fixed top-2.5 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
        <div className="max-w-5xl mx-auto pointer-events-auto">
          <div className="flex items-center justify-between gap-3 sm:gap-6 bg-[#FFF8EC]/95 backdrop-blur-sm border-[1.5px] border-[#1B1613] rounded-full px-4 sm:px-5 h-[52px] sm:h-[60px] neo-shadow-sm">
            {/* Left: Bold wordmark + mini melted-cheese emblem */}
            <a
              href="#top"
              className="flex items-center gap-1.5 font-display text-lg sm:text-xl tracking-tight text-[#1B1613] whitespace-nowrap shrink-0"
              aria-label="Cheezaz Cafe Home"
            >
              <span>{SITE_CONFIG.shortWordmark}</span>
              <CheeseMark className="w-5 h-5 shrink-0" />
            </a>

            {/* Center: Single-line navigation links */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#1B1613]"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#EB4A1B] transition-colors whitespace-nowrap shrink-0 py-1 underline-offset-4 hover:underline decoration-2"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right: Live IST status + primary CTA on desktop, hamburger on mobile */}
            <div className="flex items-center gap-2 shrink-0">
              <div
                className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 border-[1.5px] border-[#1B1613] ${
                  cafeStatus.isOpen
                    ? 'bg-[#F6BD23] text-[#1B1613]'
                    : 'bg-[#FFF8EC] text-[#1B1613]'
                }`}
                title="Live status based on New Delhi (IST) time"
              >
                <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{cafeStatus.label}</span>
              </div>

              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#1B1613] text-[#FFF8EC] hover:bg-[#EB4A1B] transition-colors px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 min-h-[38px]"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border-[1.5px] border-[#1B1613] bg-[#F6BD23] text-[#1B1613] hover:bg-[#EB4A1B] hover:text-[#FFF8EC] transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Yellow Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed inset-0 z-[60] bg-[#F6BD23] text-[#1B1613] flex flex-col justify-between p-6 transition-transform duration-300 ease-out md:hidden ${
          mobileMenuOpen ? 'translate-x-0 pointer-events-auto' : 'translate-x-full pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-display text-2xl text-[#1B1613]">
            <span>{SITE_CONFIG.cafeName}</span>
            <CheeseMark className="w-6 h-6" />
          </div>
          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Close menu"
            className="w-11 h-11 rounded-full bg-[#1B1613] text-[#FFF8EC] flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex flex-col gap-3 my-auto py-8" aria-label="Mobile links">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMobileMenu}
              className="font-display text-4xl text-[#1B1613] hover:text-[#EB4A1B] transition-colors py-2 flex items-center justify-between border-b-2 border-[#1B1613]/15"
            >
              <span>{link.label}</span>
              <ArrowRight className="w-7 h-7" aria-hidden="true" />
            </a>
          ))}
        </nav>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1B1613]">
            <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">
              {cafeStatus.label} · {SITE_CONFIG.hoursLabel}
            </span>
          </div>
          <div className="flex flex-col gap-2.5">
            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobileMenu}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#1B1613] text-[#FFF8EC] font-bold text-sm px-6 py-3"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Open in Google Maps</span>
            </a>
            {hasPhone && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#FFF8EC] text-[#1B1613] border-2 border-[#1B1613] font-bold text-sm px-6 py-3"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call / WhatsApp Cafe</span>
              </a>
            )}
          </div>
        </div>
      </div>

      <main id="top">
        {/* =================================================================
            2. HERO SECTION (Asymmetric 50/50 Split + Melted-Cheese Drip)
            ================================================================= */}
        <section className="relative overflow-x-clip">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px] lg:min-h-[700px] items-stretch">
            {/* Left Half: Warm Cream Base */}
            <div className="relative bg-[#FFF8EC] pt-24 pb-14 lg:pt-32 lg:pb-20 px-5 sm:px-8 lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))] lg:pr-16 flex flex-col justify-center">
              <div className="max-w-xl mx-auto lg:mx-0">
                {/* Tiny burnt-orange Google Maps rating badge */}
                <div className="inline-flex items-center gap-2 rounded-full bg-[#EB4A1B] text-[#FFF8EC] px-3.5 py-1.5 text-xs font-bold mb-6 border-[1.5px] border-[#1B1613] neo-shadow-sm">
                  <Star className="w-3.5 h-3.5 fill-[#F6BD23] text-[#F6BD23] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">
                    {SITE_CONFIG.rating.score} / 5 on Google Maps · {SITE_CONFIG.rating.count} Reviews
                  </span>
                </div>

                {/* Massive Hero Headline */}
                <h1 className="font-display text-[clamp(2.35rem,5vw,4.1rem)] leading-[0.98] tracking-[-0.02em] text-[#1B1613] [text-wrap:balance]">
                  BIG{' '}
                  <span className="marker-highlight font-editorial italic font-bold tracking-[-0.01em] px-1">
                    Cheesy
                  </span>{' '}
                  VIBES.
                  <br />
                  POCKET-FRIENDLY BITES.
                </h1>

                <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#1B1613]/85 font-medium max-w-[50ch]">
                  Govindpuri&apos;s happiest hangout spot—loaded Italian &amp; Chinese plates,
                  hot Veg Steam Momos, fresh coffee, a graffiti wall, and weekly jam sessions.
                </p>

                {/* Primary CTA Row */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#menu"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B1613] text-[#FFF8EC] hover:bg-[#EB4A1B] transition-colors px-7 py-3.5 text-sm font-bold min-h-[48px] neo-shadow-sm whitespace-nowrap shrink-0"
                  >
                    <span>Explore Menu</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFF8EC] text-[#1B1613] border-2 border-[#1B1613] hover:bg-[#F6BD23] transition-colors px-7 py-3.5 text-sm font-bold min-h-[48px] whitespace-nowrap shrink-0"
                  >
                    <MapPin className="w-4 h-4 shrink-0 text-[#EB4A1B]" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>

                {/* Subtle quick-info row */}
                <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm font-semibold text-[#1B1613]/80">
                  <span>Open Daily 11 AM – 10:30 PM</span>
                  <span aria-hidden="true" className="text-[#EB4A1B] font-bold">•</span>
                  <span>Main Market, Govindpuri</span>
                </div>
              </div>
            </div>

            {/* Right Half: Primary Cheese Yellow with seam-straddling food cutout */}
            <div className="relative bg-[#F6BD23] border-t-2 lg:border-t-0 lg:border-l-[3px] border-[#1B1613] px-6 sm:px-10 py-14 lg:py-24 flex items-center justify-center">
              {/* Floating hand-drawn ink doodles */}
              <div className="absolute top-6 right-8 sm:right-14 animate-float-doodle pointer-events-none">
                <SteamDoodle className="w-11 h-11 sm:w-14 sm:h-14" />
              </div>
              <div className="hidden sm:block absolute bottom-16 right-6 lg:right-12 animate-float-doodle-delayed pointer-events-none">
                <MusicNoteDoodle className="w-10 h-10" />
              </div>
              <div className="hidden sm:block absolute top-20 left-8 lg:-left-6 animate-float-doodle pointer-events-none z-20">
                <SparkDoodle className="w-9 h-9" color="#EB4A1B" />
              </div>
              <div className="absolute bottom-8 left-6 sm:left-12 animate-float-doodle-delayed pointer-events-none">
                <CoffeeBeanDoodle className="w-8 h-8" />
              </div>

              {/* Oversized angled hero food spread straddling the vertical seam on desktop */}
              <div className="relative z-10 w-full max-w-[420px] lg:max-w-[500px] lg:-ml-28 xl:-ml-36">
                <div className="rounded-[2.25rem] border-[3px] border-[#1B1613] bg-[#F6BD23] overflow-hidden neo-shadow-lg animate-float-gentle">
                  <ResilientImage
                    src="/src/assets/images/hero_cafe_spread_1797842009512.jpg"
                    alt="Cheezaz Cafe spread featuring steaming Veg Steam Momos, chili chutney, cheesy baked pasta with cheese pull, wok-tossed noodles, and iced coffee"
                    fallbackTitle="Cheezaz Cafe Spread"
                    priority
                    className="w-full aspect-square object-cover"
                  />
                </div>

                {/* Small expressive marker callout */}
                <div className="hidden sm:block absolute -top-5 -right-4 rotate-[7deg] bg-[#FFF8EC] border-2 border-[#1B1613] rounded-2xl px-3.5 py-1.5 neo-shadow-sm">
                  <span className="font-marker text-sm text-[#EB4A1B] tracking-wide">
                    Hot &amp; Cheesy!
                  </span>
                </div>
              </div>

              {/* Round burnt-orange badge pinned at bottom corner */}
              <a
                href="#service-options"
                className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 z-20 w-[88px] h-[88px] sm:w-[100px] sm:h-[100px] rounded-full bg-[#EB4A1B] text-[#FFF8EC] border-2 border-[#1B1613] neo-shadow-sm flex flex-col items-center justify-center text-center p-2 hover:scale-105 transition-transform focus-visible:scale-105"
                aria-label="Jump to 4 ways to order"
              >
                <span className="font-display text-xl leading-none tabular-nums">4</span>
                <span className="text-[11px] leading-tight font-bold mt-0.5">
                  Ways to Order
                </span>
              </a>
            </div>
          </div>

          {/* Seamless melted-cheese drip SVG melting down into the ticker bar */}
          <CheeseDripDivider topColor="#F6BD23" bottomColor="#1B1613" />
        </section>

        {/* =================================================================
            3. SERVICE OPTIONS TICKER STRIP
            ================================================================= */}
        <section
          id="service-options"
          aria-label="Service options and hours"
          className="bg-[#1B1613] text-[#F6BD23] py-3.5 overflow-hidden border-b-[3px] border-[#1B1613]"
        >
          <div className="animate-ticker flex items-center gap-8">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex items-center gap-8 shrink-0 pr-8"
                aria-hidden={dup === 1 ? true : undefined}
              >
                {TICKER_ITEMS.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="inline-flex items-center gap-8 font-display text-sm sm:text-base tracking-wider whitespace-nowrap"
                  >
                    <span>{item}</span>
                    <SparkDoodle className="w-4 h-4 shrink-0" color="#EB4A1B" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* =================================================================
            4. INTERACTIVE BRAND PILLARS ("WHY CHEEZAZ?")
            ================================================================= */}
        <section id="jam-nights" className="bg-[#FFF8EC] py-16 sm:py-24 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Heading + Stacked Pill Accordions */}
            <div className="lg:col-span-7">
              <p className="text-xs font-extrabold tracking-widest uppercase text-[#EB4A1B] mb-2">
                Why Cheezaz?
              </p>
              <div className="flex flex-wrap items-end gap-4 mb-8">
                <h2 className="font-display text-[clamp(2rem,4vw,3.15rem)] leading-[1.03] text-[#1B1613] [text-wrap:balance]">
                  Not your quiet corner cafe.
                </h2>
                <CurvedArrowDoodle className="hidden sm:block w-24 h-12 -mb-2 shrink-0" />
              </div>

              <div className="space-y-4">
                {BRAND_PILLARS.map((pillar) => {
                  const isOpen = activePillar === pillar.id;
                  return (
                    <div
                      key={pillar.id}
                      className={`border-[1.5px] border-[#1B1613] transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#F6BD23] rounded-3xl neo-shadow'
                          : 'bg-[#FFF8EC] rounded-[2rem] hover:bg-[#FCE28B]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActivePillar(isOpen ? '' : pillar.id)}
                        aria-expanded={isOpen}
                        aria-controls={`panel-${pillar.id}`}
                        className="w-full flex items-center justify-between gap-4 px-6 py-4 sm:py-5 text-left min-h-[60px] cursor-pointer"
                      >
                        <span className="font-display text-lg sm:text-xl tracking-wide text-[#1B1613] uppercase">
                          {pillar.title}
                        </span>
                        <span
                          className={`w-9 h-9 rounded-full border-[1.5px] border-[#1B1613] flex items-center justify-center shrink-0 transition-transform duration-200 ${
                            isOpen ? 'bg-[#1B1613] text-[#FFF8EC] rotate-180' : 'bg-[#FFF8EC] text-[#1B1613]'
                          }`}
                          aria-hidden="true"
                        >
                          <ChevronDown className="w-5 h-5" />
                        </span>
                      </button>

                      <div
                        id={`panel-${pillar.id}`}
                        data-open={isOpen}
                        className="accordion-panel"
                      >
                        <div className="accordion-inner">
                          <p className="px-6 pb-5 pt-0 text-sm sm:text-base font-medium leading-relaxed text-[#1B1613]/90 max-w-[54ch]">
                            {pillar.copy}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Tilted Graffiti & Jam Poster Collage Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
                {/* Offset backing accent card */}
                <div
                  className="absolute inset-0 bg-[#EB4A1B] rounded-[2rem] border-2 border-[#1B1613] rotate-[4deg] translate-x-2 translate-y-2"
                  aria-hidden="true"
                />

                {/* Main tilted poster frame */}
                <div className="relative bg-[#FFF8EC] p-3 rounded-[2rem] border-[2.5px] border-[#1B1613] -rotate-[2.5deg] neo-shadow-lg">
                  <div className="rounded-[1.4rem] overflow-hidden border-2 border-[#1B1613]">
                    <ResilientImage
                      src="/src/assets/images/graffiti_jam_poster_1797842010924.jpg"
                      alt="Street-art graffiti poster showing an acoustic guitar, steaming coffee cup, music notes, and melting cheese waves"
                      fallbackTitle="Weekly Jam Sessions"
                      className="w-full aspect-[3/4] object-cover"
                    />
                  </div>
                  <div className="pt-3 px-1 flex items-center justify-between gap-2">
                    <span className="font-marker text-lg text-[#1B1613]">
                      Live Jams &amp; Graffiti Wall
                    </span>
                    <Music className="w-5 h-5 text-[#EB4A1B] shrink-0" aria-hidden="true" />
                  </div>
                </div>

                {/* Rotating circular SVG badge */}
                <div
                  className="hidden sm:flex absolute -top-6 -right-6 w-20 h-20 rounded-full bg-[#F6BD23] border-2 border-[#1B1613] items-center justify-center neo-shadow-sm animate-spin-slow"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 80 80" className="w-full h-full">
                    <defs>
                      <path
                        id="jamCirclePath"
                        d="M 40,40 m -27,0 a 27,27 0 1,1 54,0 a 27,27 0 1,1 -54,0"
                      />
                    </defs>
                    <text fill="#1B1613" fontSize="9.5" fontWeight="800" letterSpacing="1.8">
                      <textPath href="#jamCirclePath">
                        LIVE JAMS • FRESH COFFEE •
                      </textPath>
                    </text>
                  </svg>
                  <Coffee className="w-5 h-5 text-[#EB4A1B] absolute" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Top Scalloped Wavy Transition into Yellow Menu Band */}
        <ScallopWaveDivider topColor="#FFF8EC" bottomColor="#F6BD23" />

        {/* =================================================================
            5. ARCHED MENU SHOWCASE ("CRAVE-WORTHY PICKS")
            ================================================================= */}
        <section id="menu" className="bg-[#F6BD23] py-16 sm:py-24 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-xs font-extrabold tracking-widest uppercase text-[#1B1613] mb-2">
                Crave-Worthy Picks
              </p>
              <h2 className="font-display text-[clamp(2rem,4.5vw,3.35rem)] leading-[1.02] text-[#1B1613] [text-wrap:balance]">
                MOMOS. CHINESE. ITALIAN. COFFEE.
              </h2>
            </div>

            {/* Interactive Filter Pill Tabs */}
            <div
              role="tablist"
              aria-label="Filter menu by category"
              className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
            >
              {MENU_TABS.map((tab) => {
                const isActive = activeCategory === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab)}
                    className={`min-h-[44px] px-5 py-2 rounded-full text-sm font-bold border-2 border-[#1B1613] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#1B1613] text-[#FFF8EC] neo-shadow-sm'
                        : 'bg-[#FFF8EC] text-[#1B1613] hover:bg-[#FCE28B]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Arched-Top Menu Card Grid */}
            <div
              className={`mt-12 grid gap-7 ${
                filteredMenu.length === 1
                  ? 'grid-cols-1 max-w-sm mx-auto'
                  : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
              }`}
            >
              {filteredMenu.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col bg-[#FFF8EC] border-2 border-[#1B1613] rounded-t-full rounded-b-[1.75rem] p-3.5 pb-6 transition-transform duration-200 hover:-translate-y-1.5 neo-shadow"
                >
                  {/* Arched Food Image Frame */}
                  <div className="relative rounded-t-full rounded-b-2xl overflow-hidden border-[1.5px] border-[#1B1613] bg-[#FCE28B] aspect-square">
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      fallbackTitle={item.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-1"
                    />
                  </div>

                  {/* Card Details */}
                  <div className="pt-4 px-1.5 flex-1 flex flex-col">
                    {item.badge ? (
                      <span className="self-start inline-flex items-center gap-1 rounded-full bg-[#EB4A1B] text-[#FFF8EC] text-[11px] font-bold px-2.5 py-0.5 mb-2.5 border border-[#1B1613]">
                        <Star className="w-3 h-3 fill-[#F6BD23] text-[#F6BD23]" aria-hidden="true" />
                        {item.badge}
                      </span>
                    ) : (
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#EB4A1B] mb-2">
                        {item.category}
                      </span>
                    )}

                    <h3 className="font-editorial italic font-bold text-xl leading-snug text-[#1B1613]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#1B1613]/85 font-medium">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Subtle Counter Menu Micro-Notice */}
            <div className="mt-10 text-center">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B1613] bg-[#FCE28B] border-[1.5px] border-[#1B1613] rounded-full px-5 py-2.5">
                <UtensilsCrossed className="w-4 h-4 text-[#EB4A1B] shrink-0" aria-hidden="true" />
                <span>Ask at the counter for today&apos;s full menu, combos, and prices.</span>
              </p>
            </div>
          </div>
        </section>

        {/* Wavy transition into Burnt Chili Orange Ritual Block */}
        <ScallopWaveDivider topColor="#F6BD23" bottomColor="#EB4A1B" />

        {/* =================================================================
            6. NUMBERED HANGOUT EXPERIENCE STRIP ("THE CHEEZAZ RITUAL")
            ================================================================= */}
        <section className="relative bg-[#EB4A1B] py-16 sm:py-24 px-5 sm:px-8 overflow-x-clip">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
              <p className="font-marker text-lg text-[#F6BD23] tracking-wide mb-2">
                Three Easy Steps
              </p>
              <h2 className="font-display text-[clamp(2rem,4.5vw,3.3rem)] leading-[1.02] text-[#FFF8EC] [text-wrap:balance]">
                THE CHEEZAZ RITUAL
              </h2>
            </div>

            <div className="relative">
              {/* Squiggly connecting yellow line behind cards on desktop */}
              <svg
                viewBox="0 0 1000 120"
                fill="none"
                aria-hidden="true"
                className="hidden md:block absolute top-1/2 left-0 w-full -translate-y-1/2 pointer-events-none z-0"
              >
                <path
                  d="M 80 65 C 210 10, 310 115, 495 55 C 670 0, 770 110, 920 55"
                  stroke="#F6BD23"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="16 14"
                />
              </svg>

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9">
                {RITUAL_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className={`${item.bg} ${item.tilt} border-2 border-[#1B1613] rounded-[2rem] p-7 neo-shadow-lg transition-transform duration-200 hover:rotate-0 hover:-translate-y-1`}
                  >
                    <div className="w-12 h-12 rounded-full bg-[#1B1613] text-[#F6BD23] font-display text-2xl flex items-center justify-center mb-5 border-2 border-[#1B1613] tabular-nums">
                      {item.step}
                    </div>
                    <h3 className="font-display text-2xl text-[#1B1613] leading-tight">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base font-medium leading-relaxed text-[#1B1613]/90">
                      {item.copy}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Melted drip transition back to Cream Reviews Section */}
        <CheeseDripDivider topColor="#EB4A1B" bottomColor="#FFF8EC" />

        {/* =================================================================
            7. COMMUNITY & REVIEWS ("LOVED BY GOVINDPURI")
            ================================================================= */}
        <section id="reviews" className="bg-[#FFF8EC] py-16 sm:py-24 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-xs font-extrabold tracking-widest uppercase text-[#EB4A1B] mb-2">
                  Community Proof
                </p>
                <h2 className="font-display text-[clamp(2rem,4.2vw,3.2rem)] leading-[1.02] text-[#1B1613] [text-wrap:balance]">
                  LOVED BY GOVINDPURI
                </h2>
              </div>

              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1B1613] bg-[#FCE28B] border-[1.5px] border-[#1B1613] rounded-full px-4 py-2 self-start md:self-auto">
                <Star className="w-4 h-4 fill-[#EB4A1B] text-[#EB4A1B] shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.rating.justdialNote}</span>
              </div>
            </div>

            {/* Oversized Stat Callouts */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-12 mb-12 border-b-2 border-[#1B1613]/15">
              <div>
                <div className="font-display text-5xl sm:text-6xl text-[#1B1613] leading-none tabular-nums">
                  {SITE_CONFIG.rating.score}★
                </div>
                <p className="mt-2 text-sm font-bold text-[#EB4A1B]">
                  Google Maps Rating
                </p>
              </div>
              <div>
                <div className="font-display text-5xl sm:text-6xl text-[#1B1613] leading-none tabular-nums">
                  {SITE_CONFIG.rating.count}+
                </div>
                <p className="mt-2 text-sm font-bold text-[#EB4A1B]">
                  Verified Google Reviews
                </p>
              </div>
              <div>
                <div className="font-display text-5xl sm:text-6xl text-[#1B1613] leading-none tabular-nums">
                  7 Days
                </div>
                <p className="mt-2 text-sm font-bold text-[#EB4A1B]">
                  11 AM – 10:30 PM
                </p>
              </div>
            </div>

            {/* Speech-Bubble Review Cards (natural paraphrased sentiment, no invented names) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {REVIEW_HIGHLIGHTS.map((rev) => (
                <article key={rev.id} className="relative flex flex-col">
                  <div className="flex-1 bg-[#FFF8EC] border-2 border-[#1B1613] rounded-[1.75rem] rounded-bl-md p-6 neo-shadow">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#EB4A1B]">
                        {rev.tag}
                      </span>
                      <div className="flex items-center gap-0.5 text-[#F6BD23]" aria-label="5 stars">
                        {[0, 1, 2, 3, 4].map((starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-3.5 h-3.5 fill-[#F6BD23] text-[#1B1613]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-[15px] leading-relaxed font-medium text-[#1B1613]">
                      &ldquo;{rev.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-3 pl-2 text-xs font-bold text-[#1B1613]/75">
                    — {rev.source}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Melted Cheese Drip into Yellow Visit Us Footer */}
        <CheeseDripDivider topColor="#FFF8EC" bottomColor="#F6BD23" />

        {/* =================================================================
            8. VISIT US & DIRECTIONS FOOTER ("PULL UP TODAY")
            ================================================================= */}
        <footer id="visit" className="bg-[#F6BD23] text-[#1B1613] pt-14 sm:pt-20 pb-24 md:pb-0">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Address, Hours, Service Options, CTA */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 mb-3">
                  <ChiliDoodle className="w-7 h-7" />
                  <span className="font-marker text-lg text-[#EB4A1B]">
                    Pull Up Today
                  </span>
                </div>

                <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.35rem)] leading-[0.95] text-[#1B1613]">
                  SEE YOU
                  <br />
                  AT 78/1.
                </h2>

                <div className="mt-6 space-y-3 text-base font-semibold text-[#1B1613]">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-5 h-5 text-[#EB4A1B] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{SITE_CONFIG.address}</span>
                  </p>
                  <p className="text-sm font-bold text-[#1B1613]/80 pl-7">
                    {SITE_CONFIG.metroNote}
                  </p>
                  <p className="flex items-center gap-2.5 pt-1">
                    <Clock className="w-5 h-5 text-[#EB4A1B] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">{SITE_CONFIG.hoursLabel}</span>
                  </p>
                </div>

                {/* 4 Service-Option Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {SITE_CONFIG.services.map((service) => (
                    <span
                      key={service}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF8EC] text-[#1B1613] border-[1.5px] border-[#1B1613] px-3.5 py-1.5 text-xs font-bold"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-[#EB4A1B]" aria-hidden="true" />
                      {service}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B1613] text-[#FFF8EC] hover:bg-[#EB4A1B] transition-colors px-7 py-3.5 text-sm font-bold min-h-[48px] neo-shadow-sm whitespace-nowrap shrink-0"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  {hasPhone && (
                    <a
                      href={telHref}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFF8EC] text-[#1B1613] border-2 border-[#1B1613] hover:bg-[#FCE28B] transition-colors px-6 py-3.5 text-sm font-bold min-h-[48px] whitespace-nowrap shrink-0"
                    >
                      <Phone className="w-4 h-4 shrink-0 text-[#EB4A1B]" aria-hidden="true" />
                      <span>Call / WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Column: Interactive Google Maps Embed Frame */}
              <div className="lg:col-span-6">
                <div className="rounded-[2rem] overflow-hidden border-[3px] border-[#1B1613] bg-[#FFF8EC] neo-shadow-lg aspect-[4/3] sm:aspect-[16/11]">
                  <iframe
                    title="Cheezaz Cafe Location on Google Maps"
                    src={SITE_CONFIG.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Dark Espresso Strip */}
          <div className="bg-[#1B1613] text-[#FFF8EC] py-5 px-5 sm:px-8">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm font-medium">
              <p>© 2026 Cheezaz Cafe • Govindpuri, Kalkaji, New Delhi</p>

              {(hasInstagram || hasZomato || hasPhone) && (
                <div className="flex items-center gap-4">
                  {hasInstagram && (
                    <a
                      href={SITE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#F6BD23] hover:text-[#FFF8EC] transition-colors"
                    >
                      <Instagram className="w-4 h-4" aria-hidden="true" />
                      <span>Instagram</span>
                    </a>
                  )}
                  {hasZomato && (
                    <a
                      href={SITE_CONFIG.zomatoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F6BD23] hover:text-[#FFF8EC] transition-colors font-bold"
                    >
                      Zomato
                    </a>
                  )}
                  {hasPhone && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#F6BD23] hover:text-[#FFF8EC] transition-colors"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </footer>
      </main>

      {/* =================================================================
          MOBILE STICKY COMPACT BOTTOM BAR (<= 15% viewport height w/ top bar)
          ================================================================= */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FFF8EC]/95 backdrop-blur-sm border-t-2 border-[#1B1613] px-3 py-2 flex items-center gap-2.5"
        aria-label="Quick actions"
      >
        <a
          href="#menu"
          className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F6BD23] text-[#1B1613] border-[1.5px] border-[#1B1613] text-sm font-bold"
        >
          <UtensilsCrossed className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Menu</span>
        </a>
        <a
          href={SITE_CONFIG.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1B1613] text-[#FFF8EC] text-sm font-bold"
        >
          <MapPin className="w-4 h-4 shrink-0 text-[#F6BD23]" aria-hidden="true" />
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
}
