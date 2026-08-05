'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  BarChart3,
  Bath,
  BedDouble,
  Bell,
  Briefcase,
  CalendarDays,
  Camera,
  Car,
  CheckCircle2,
  ChevronRight,
  Clock3,
  DollarSign,
  Download,
  Eye,
  FileText,
  Heart,
  Home,
  Layers,
  LogOut,
  MessageSquare,
  PieChart,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  User,
  UserCheck,
  Users,
  Wallet,
  Wifi,
} from 'lucide-react';

const EASE = [0.2, 0.7, 0.3, 1] as const;

const ICONS = {
  home: Home,
  search: Search,
  message: MessageSquare,
  heart: Heart,
  user: User,
  chart: BarChart3,
  shield: ShieldCheck,
  fileText: FileText,
  layers: Layers,
  wallet: Wallet,
  pieChart: PieChart,
  logout: LogOut,
  eye: Eye,
  dollar: DollarSign,
  briefcase: Briefcase,
  calendar: CalendarDays,
  userCheck: UserCheck,
  users: Users,
  sparkles: Sparkles,
  star: Star,
  bell: Bell,
  camera: Camera,
  download: Download,
  clock: Clock3,
  wifi: Wifi,
  check: CheckCircle2,
  bed: BedDouble,
  bath: Bath,
  car: Car,
} as const;

export type SvgIconName = keyof typeof ICONS;
export type SvgIconComponent = typeof Home;

export function PillButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.button
      whileHover={{ y: -2, boxShadow: '0 2px 4px rgba(36,31,23,0.1), 0 16px 30px rgba(184,145,47,0.45)' }}
      whileTap={{ y: 0, scale: 0.98 }}
      transition={{ duration: 0.2, ease: EASE }}
      className={`rounded-button bg-gradient-to-b from-gold-light to-gold px-5 py-3 text-sm font-semibold text-primary-dark shadow-emboss ${className ?? ''}`}
    >
      {children}
    </motion.button>
  );
}

export function GhostButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.button
      whileHover={{ y: -2, borderColor: '#0E3B2E' }}
      whileTap={{ y: 0, scale: 0.98 }}
      transition={{ duration: 0.2, ease: EASE }}
      className={`rounded-button border-[1.5px] border-border bg-white text-text font-semibold px-5 py-3 shadow-soft transition-colors hover:text-primary ${className ?? ''}`}
    >
      {children}
    </motion.button>
  );
}

export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6 flex items-center justify-between gap-4">
      <div>
        <p className="font-serif text-2xl font-semibold text-text">{title}</p>
        {subtitle ? <p className="text-sm text-text-secondary mt-1">{subtitle}</p> : null}
      </div>
    </div>
  );
}

export function CategoryPill({ label }: { label: string }) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.97 }}
      transition={{ duration: 0.18, ease: EASE }}
      className="rounded-[15px] border border-border bg-white px-4 py-2 text-sm font-medium text-text shadow-soft transition-colors hover:border-primary hover:text-primary"
    >
      {label}
    </motion.button>
  );
}

export function PropertyCard({
  title,
  location,
  price,
  rooms,
  baths,
  parking,
  image,
  gallery,
  rating = '4.8',
  saveable = false
}: {
  title: string;
  location: string;
  price: string;
  rooms: string;
  baths: string;
  parking: string;
  image?: string;
  gallery?: string[];
  rating?: string;
  saveable?: boolean;
}) {
  const images = gallery && gallery.length > 0 ? gallery : image ? [image] : [];
  const [active, setActive] = React.useState(0);
  const [saved, setSaved] = React.useState(false);

  React.useEffect(() => {
    if (images.length < 2) return;
    const id = setInterval(() => setActive((i) => (i + 1) % images.length), 4200);
    return () => clearInterval(id);
  }, [images.length]);

  return (
    <motion.article
      whileHover={{ y: -6, boxShadow: '0 2px 4px rgba(36,31,23,0.08), 0 18px 30px rgba(36,31,23,0.10), 0 34px 64px rgba(14,59,46,0.18)' }}
      transition={{ duration: 0.25, ease: EASE }}
      className="rounded-card border border-border bg-white shadow-soft overflow-hidden"
    >
      <div className="relative h-52 bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
        {images.map((src, i) => (
          <motion.div
            key={src}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: i === active ? 1 : 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <Image
              src={src}
              alt={title}
              fill
              sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </motion.div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 via-transparent to-transparent" />

        {images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {images.map((src, i) => (
              <button
                key={src}
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${i === active ? 'w-4 bg-white' : 'w-1.5 bg-white/50'}`}
              />
            ))}
          </div>
        )}

        <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-gold-light to-gold px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary-dark shadow-emboss">
          <ShieldCheck size={13} /> Verified
        </div>
        <div className="absolute right-4 top-4 flex items-center gap-2">
          {saveable && (
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => setSaved((s) => !s)}
              aria-label="Save property"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-glass"
            >
              <Heart size={14} className={saved ? 'fill-gold text-gold' : 'text-text'} />
            </motion.button>
          )}
          <div className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1.5 text-xs font-semibold text-text shadow-glass">
            <Star size={12} className="fill-gold text-gold" /> {rating}
          </div>
        </div>
        {images.length === 0 && <div className="absolute inset-0" />}
        <p className="font-serif absolute bottom-3 left-4 right-4 text-lg font-semibold text-white drop-shadow">{title}</p>
      </div>
      <div className="p-5">
        <p className="text-sm text-text-secondary mb-3">{location}</p>
        <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
          <span className="font-serif text-xl font-semibold text-primary">{price}</span>
        </div>
        <div className="grid grid-cols-3 gap-3 text-xs text-text-secondary">
          <span className="flex items-center justify-center gap-1.5 rounded-[15px] bg-tint px-3 py-2 text-center">
            <BedDouble size={13} /> {rooms}
          </span>
          <span className="flex items-center justify-center gap-1.5 rounded-[15px] bg-tint px-3 py-2 text-center">
            <Bath size={13} /> {baths}
          </span>
          <span className="flex items-center justify-center gap-1.5 rounded-[15px] bg-tint px-3 py-2 text-center">
            <Car size={13} /> {parking}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export function Avatar({ src, name, size = 56 }: { src?: string; name: string; size?: number }) {
  const [failed, setFailed] = React.useState(false);
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  if (!src || failed) {
    return (
      <div
        style={{ width: size, height: size }}
        className="flex shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-gold-light to-gold font-serif font-semibold text-primary-dark shadow-emboss"
      >
        {initials}
      </div>
    );
  }

  return (
    <div style={{ width: size, height: size }} className="relative shrink-0 overflow-hidden rounded-full shadow-soft">
      <Image src={src} alt={name} fill sizes={`${size}px`} className="object-cover" onError={() => setFailed(true)} />
    </div>
  );
}

export function RoommateCard({
  name,
  age,
  occupation,
  lifestyle,
  compatibility,
  online = false,
  avatar
}: {
  name: string;
  age: number;
  occupation: string;
  lifestyle: string[];
  compatibility: number;
  online?: boolean;
  avatar?: string;
}) {
  const [saved, setSaved] = React.useState(false);
  return (
    <motion.article
      whileHover={{ y: -6, boxShadow: '0 2px 4px rgba(36,31,23,0.08), 0 18px 30px rgba(36,31,23,0.10), 0 34px 64px rgba(14,59,46,0.18)' }}
      transition={{ duration: 0.25, ease: EASE }}
      className="rounded-card border border-border bg-white p-5 shadow-soft"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar src={avatar} name={name} size={56} />
            {online && <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-success" />}
          </div>
          <div>
            <p className="font-serif text-base font-semibold text-text">{name}, {age}</p>
            <p className="text-xs text-text-secondary">{occupation}</p>
          </div>
        </div>
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => setSaved((s) => !s)}
          aria-label="Save profile"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-tint"
        >
          <Heart size={14} className={saved ? 'fill-gold text-gold' : 'text-text-secondary'} />
        </motion.button>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {lifestyle.map((tag) => (
          <span key={tag} className="rounded-full bg-tint px-2.5 py-1 text-[11px] font-medium text-text-secondary">{tag}</span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
        <div className="flex items-center gap-1.5 text-sm font-semibold text-primary">
          <Sparkles size={14} className="text-gold" /> {compatibility}% match
        </div>
        <button className="inline-flex items-center gap-1.5 rounded-[15px] bg-gradient-to-b from-gold-light to-gold px-3.5 py-2 text-xs font-semibold text-primary-dark shadow-emboss">
          Message
        </button>
      </div>
    </motion.article>
  );
}

export function DashboardMetric({ icon, label, value, change }: { icon: SvgIconName; label: string; value: string; change: string; }) {
  const Icon = ICONS[icon] ?? Home;
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 18px 34px rgba(14,59,46,0.16)' }}
      transition={{ duration: 0.22, ease: EASE }}
      className="rounded-dashboard border border-border bg-white p-6 shadow-glass"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="rounded-2xl bg-tint p-3 text-primary">
          <Icon size={20} />
        </div>
        <span className="text-xs font-medium text-success">{change}</span>
      </div>
      <p className="text-sm font-semibold text-text-secondary mb-3">{label}</p>
      <p className="font-serif text-3xl font-semibold text-text">{value}</p>
    </motion.div>
  );
}

export function SidebarLink({ label, icon, active }: { label: string; icon: SvgIconName; active?: boolean; }) {
  const Icon = ICONS[icon] ?? Home;
  return (
    <button
      className={`flex w-full items-center gap-3 rounded-[18px] px-4 py-3 text-left text-sm font-medium transition-colors ${
        active ? 'bg-gradient-to-b from-gold-light to-gold text-primary-dark shadow-emboss' : 'text-text-secondary hover:bg-tint hover:text-primary'
      }`}
    >
      <Icon size={18} />
      {label}
    </button>
  );
}

export function DocCard({ label }: { label: string }) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18, ease: EASE }}
      className="flex items-center justify-between rounded-card border border-border bg-white p-4 shadow-soft"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-[15px] bg-tint text-primary"><FileText size={18} /></div>
        <div>
          <p className="text-sm font-semibold text-text">{label}</p>
        </div>
      </div>
      <button className="inline-flex items-center gap-1.5 rounded-[15px] bg-gradient-to-b from-gold-light to-gold px-3 py-2 text-xs font-semibold text-primary-dark shadow-emboss">
        <Download size={13} /> Download
      </button>
    </motion.div>
  );
}

export function StatusChip({ label, status }: { label: string; status: 'success' | 'warning' | 'info'; }) {
  const color = status === 'success' ? 'bg-success/10 text-success' : status === 'warning' ? 'bg-warning/10 text-warning' : 'bg-primary/10 text-primary';
  return <span className={`rounded-[15px] px-3 py-2 text-xs font-medium ${color}`}>{label}</span>;
}

const NAV_ITEMS = [
  { icon: Home, label: 'Home', active: true },
  { icon: Search, label: 'Search' },
  { icon: MessageSquare, label: 'Messages' },
  { icon: Heart, label: 'Saved' },
  { icon: User, label: 'Profile' }
];

export function BottomNav() {
  return (
    <>
      {/* Mobile / tablet: floating pill nav */}
      <nav className="fixed bottom-4 left-1/2 z-10 w-[min(760px,calc(100%-32px))] -translate-x-1/2 rounded-[24px] border border-border bg-white/90 p-3 shadow-lift backdrop-blur-sm md:hidden">
        <div className="grid grid-cols-5 gap-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              className={`flex flex-col items-center justify-center gap-1 rounded-[18px] px-2 py-3 text-[11px] font-medium transition-colors ${
                item.active ? 'bg-gradient-to-b from-gold-light to-gold text-primary-dark shadow-emboss' : 'text-text-secondary hover:bg-tint hover:text-primary'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Desktop: persistent top bar */}
      <nav className="fixed inset-x-0 top-0 z-10 hidden border-b border-border bg-white/95 backdrop-blur-sm shadow-soft md:flex">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-8 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-b from-gold-light to-gold text-xs font-bold text-primary-dark shadow-emboss">MR</div>
            <span className="font-serif text-base font-semibold text-text">MyRoomie</span>
          </div>
          <div className="flex items-center gap-8">
            {NAV_ITEMS.slice(0, 4).map((item) => (
              <button
                key={item.label}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${item.active ? 'text-primary' : 'text-text-secondary hover:text-primary'}`}
              >
                <item.icon size={16} /> {item.label}
              </button>
            ))}
          </div>
          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-b from-gold-light to-gold text-xs font-bold text-primary-dark shadow-emboss">SO</button>
        </div>
      </nav>
    </>
  );
}

export function VerifiedBadge({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-[15px] bg-gradient-to-b from-gold-light to-gold px-4 py-2 text-xs font-semibold uppercase tracking-wide text-primary-dark shadow-emboss">
      <CheckCircle2 size={14} />
      {label}
    </div>
  );
}

export function IconStat({ icon: Icon, label, value }: { icon: SvgIconComponent; label: string; value: string; }) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18, ease: EASE }}
      className="rounded-card border border-border bg-white p-4 shadow-soft text-center"
    >
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-[18px] bg-tint text-primary"><Icon size={20} /></div>
      <p className="text-sm font-semibold text-text mb-1">{label}</p>
      <p className="font-serif text-xl font-semibold text-text-secondary">{value}</p>
    </motion.div>
  );
}

export function BrandMark({ className = '' }: { className?: string }) {
  const glowId = React.useId().replace(/:/g, '');
  const bgId = React.useId().replace(/:/g, '');

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 80 80" className="h-full w-full" role="img" aria-label="MyRoomie logo">
        <defs>
          <linearGradient id={glowId} x1="12" y1="10" x2="60" y2="72" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F9E8A3" />
            <stop offset="1" stopColor="#C89B2F" />
          </linearGradient>
          <linearGradient id={bgId} x1="12" y1="8" x2="66" y2="74" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0E3B2E" />
            <stop offset="1" stopColor="#123C42" />
          </linearGradient>
        </defs>

        <rect x="8" y="8" width="64" height="64" rx="18" fill={`url(#${bgId})`} />
        <path d="M23 35L40 20L57 35" stroke="#F9E8A3" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M28 34.5V52.5C28 54.4 29.6 56 31.5 56H48.5C50.4 56 52 54.4 52 52.5V34.5" stroke="#F9E8A3" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 49.5C32 44.6 35.5 41 40 41C44.5 41 48 44.6 48 49.5V52.5H32V49.5Z" fill="#F9E8A3" opacity="0.18" />
        <path d="M40 28.4C36.7 24.8 31.8 24.3 28.6 28.1C25.1 32.3 25.8 38.8 31.2 42.4C35.3 45.1 38.2 46.9 40 48.2C41.8 46.9 44.7 45.1 48.8 42.4C54.2 38.8 54.9 32.3 51.4 28.1C48.2 24.3 43.3 24.8 40 28.4Z" fill={`url(#${glowId})`} />
      </svg>
    </div>
  );
}
