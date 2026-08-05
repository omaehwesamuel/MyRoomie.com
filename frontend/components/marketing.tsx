'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  MapPin,
  Search,
  Wallet,
  Users,
  CalendarDays,
  ShieldCheck,
  MessageSquare,
  Sparkles,
  Home as HomeIcon,
  Star,
  Bell,
  Menu,
  X
} from 'lucide-react';

const EASE = [0.2, 0.7, 0.3, 1] as const;

/* ----------------------------- Marketing nav ----------------------------- */

export function MarketingNav() {
  const [open, setOpen] = React.useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-30 glass-light">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-b from-gold-light to-gold text-sm font-bold text-primary-dark shadow-emboss">MR</div>
          <span className="font-serif text-lg font-semibold text-text">MyRoomie</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="#apartments" className="text-sm font-medium text-text-secondary transition hover:text-primary">Apartments</a>
          <a href="#roommates" className="text-sm font-medium text-text-secondary transition hover:text-primary">Roommates</a>
          <a href="#explore" className="text-sm font-medium text-text-secondary transition hover:text-primary">Explore Abuja</a>
          <Link href="/landlord" className="text-sm font-medium text-text-secondary transition hover:text-primary">For Landlords</Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/home" className="text-sm font-semibold text-text transition hover:text-primary">Log in</Link>
          <Link href="/home" className="rounded-button bg-gradient-to-b from-gold-light to-gold px-4 py-2.5 text-sm font-semibold text-primary-dark shadow-emboss transition hover:opacity-95">
            Get Started
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="overflow-hidden border-t border-border bg-white md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              <a href="#apartments" className="rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary hover:bg-tint">Apartments</a>
              <a href="#roommates" className="rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary hover:bg-tint">Roommates</a>
              <a href="#explore" className="rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary hover:bg-tint">Explore Abuja</a>
              <Link href="/landlord" className="rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary hover:bg-tint">For Landlords</Link>
              <Link href="/home" className="mt-2 rounded-button bg-gradient-to-b from-gold-light to-gold px-4 py-3 text-center text-sm font-semibold text-primary-dark shadow-emboss">
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* --------------------------------- Hero --------------------------------- */

const HERO_SLIDES = [
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=75&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=75&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=75&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1600&q=75&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=75&auto=format&fit=crop'
];

export function Hero() {
  const [slide, setSlide] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-20">
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={slide}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.1, ease: EASE }, scale: { duration: 5.5, ease: 'linear' } }}
            className="absolute inset-0"
          >
            <Image src={HERO_SLIDES[slide]} alt="" fill priority={slide === 0} sizes="100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/70 to-primary-dark/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/60 via-transparent to-primary-dark/40" />
      </div>

      {/* Floating decorative glass orbs */}
      <div className="animate-float pointer-events-none absolute -left-16 top-1/4 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
      <div
        className="animate-float pointer-events-none absolute -right-10 bottom-1/4 h-72 w-72 rounded-full bg-primary/30 blur-3xl"
        style={{ animationDelay: '1.5s' }}
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-6 text-center md:px-10">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="glass-card mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light"
        >
          <MapPin size={13} /> Now live in Abuja
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          className="font-serif max-w-3xl text-4xl font-semibold leading-[1.1] text-white md:text-6xl"
        >
          Find Your Perfect Roommate &amp; Home
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          className="mt-5 max-w-xl text-base text-white/80 md:text-lg"
        >
          Discover verified roommates, trusted landlords, and beautiful apartments in Abuja.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Link href="/home" className="rounded-button bg-gradient-to-b from-gold-light to-gold px-6 py-3.5 text-sm font-semibold text-primary-dark shadow-emboss transition hover:opacity-95">
            Find a Roommate
          </Link>
          <Link href="/home" className="rounded-button glass-card px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20">
            Find Apartments
          </Link>
          <Link href="/landlord" className="rounded-button border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
            Become a Landlord
          </Link>
        </motion.div>

        <div className="mt-10 flex gap-2">
          {HERO_SLIDES.map((src, i) => (
            <button
              key={src}
              onClick={() => setSlide(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${i === slide ? 'w-6 bg-gold' : 'w-1.5 bg-white/40'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Search bar ------------------------------ */

export function GlassSearchBar() {
  return (
    <div className="relative z-20 mx-auto -mt-14 w-full max-w-5xl px-6 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE }}
        className="glass-light grid gap-3 rounded-dashboard p-5 shadow-lift sm:grid-cols-2 lg:grid-cols-6"
      >
        <div className="flex items-center gap-2 rounded-[15px] border border-border bg-white px-3 py-3 lg:col-span-1">
          <MapPin size={16} className="text-gold" />
          <span className="text-sm font-semibold text-text">Abuja</span>
        </div>
        <label className="flex items-center gap-2 rounded-[15px] border border-border bg-white px-3 py-3 lg:col-span-1">
          <Wallet size={16} className="text-text-secondary" />
          <select className="w-full bg-transparent text-sm text-text outline-none">
            <option>Budget</option>
            <option>Under ₦1.5M/yr</option>
            <option>₦1.5M – ₦3M/yr</option>
            <option>₦3M – ₦5M/yr</option>
            <option>₦5M+/yr</option>
          </select>
        </label>
        <label className="flex items-center gap-2 rounded-[15px] border border-border bg-white px-3 py-3 lg:col-span-1">
          <HomeIcon size={16} className="text-text-secondary" />
          <select className="w-full bg-transparent text-sm text-text outline-none">
            <option>Apartment type</option>
            <option>Apartment</option>
            <option>Duplex</option>
            <option>Bungalow</option>
            <option>Self-contain</option>
          </select>
        </label>
        <label className="flex items-center gap-2 rounded-[15px] border border-border bg-white px-3 py-3 lg:col-span-1">
          <Users size={16} className="text-text-secondary" />
          <select className="w-full bg-transparent text-sm text-text outline-none">
            <option>Room type</option>
            <option>Shared room</option>
            <option>Private room</option>
            <option>Entire place</option>
          </select>
        </label>
        <label className="flex items-center gap-2 rounded-[15px] border border-border bg-white px-3 py-3 lg:col-span-1">
          <CalendarDays size={16} className="text-text-secondary" />
          <input type="date" className="w-full bg-transparent text-sm text-text outline-none" />
        </label>
        <button className="flex items-center justify-center gap-2 rounded-[15px] bg-gradient-to-b from-gold-light to-gold px-4 py-3 text-sm font-semibold text-primary-dark shadow-emboss transition hover:opacity-95 lg:col-span-1">
          <Search size={16} /> Search
        </button>
      </motion.div>
    </div>
  );
}

/* ----------------------------- Section title ----------------------------- */

export function MarketingSectionTitle({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: EASE }}
      className="mx-auto mb-10 max-w-2xl text-center"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">{eyebrow}</p>
      <h2 className="font-serif mt-3 text-3xl font-semibold text-text md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-sm text-text-secondary md:text-base">{subtitle}</p>}
    </motion.div>
  );
}

/* --------------------------- Explore Abuja card --------------------------- */

export function NeighborhoodCard({
  name,
  description,
  image,
  count,
  startingPrice,
  index
}: {
  name: string;
  description: string;
  image: string;
  count: string;
  startingPrice: string;
  index: number;
}) {
  return (
    <motion.a
      href="#"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease: EASE }}
      whileHover={{ y: -6 }}
      className="group relative block h-64 overflow-hidden rounded-card shadow-soft transition-shadow hover:shadow-lift"
    >
      <Image src={image} alt={name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4">
        <p className="font-serif text-lg font-semibold text-white">{name}</p>
        <p className="mt-1 text-xs text-white/75">{description}</p>
        <div className="mt-2 flex items-center justify-between text-xs text-white/85">
          <span>{count} listings</span>
          <span className="font-semibold text-gold-light">from {startingPrice}</span>
        </div>
      </div>
    </motion.a>
  );
}

/* ------------------------------ Feature card ------------------------------ */

const FEATURE_ICONS = {
  'shield-check': ShieldCheck,
  home: HomeIcon,
  message: MessageSquare,
  sparkles: Sparkles,
  users: Users,
  search: Search,
} as const;

type FeatureIconName = keyof typeof FEATURE_ICONS;

export function FeatureCard({ icon, title, description, index, image }: { icon: FeatureIconName; title: string; description: string; index: number; image?: string }) {
  const Icon = FEATURE_ICONS[icon] ?? ShieldCheck;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: EASE }}
      whileHover={{ y: -5 }}
      className="overflow-hidden rounded-card border border-border bg-white shadow-soft"
    >
      {image ? (
        <div className="relative h-40 overflow-hidden">
          <Image src={image} alt={title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 via-transparent to-transparent" />
        </div>
      ) : (
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-[18px] bg-gradient-to-b from-gold-light to-gold text-primary-dark shadow-emboss">
          <Icon size={22} />
        </div>
      )}
      <div className="p-6 text-center">
        {!image && (
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-[18px] bg-gradient-to-b from-gold-light to-gold text-primary-dark shadow-emboss">
            <Icon size={22} />
          </div>
        )}
        <p className="font-serif text-base font-semibold text-text">{title}</p>
        <p className="mt-2 text-sm leading-6 text-text-secondary">{description}</p>
      </div>
    </motion.div>
  );
}

type SvgIcon = React.ComponentType<React.ComponentProps<typeof ShieldCheck>>;

/* -------------------------------- Counter -------------------------------- */

export function StatCounter({ value, label, suffix = '' }: { value: number; label: string; suffix?: string }) {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <div ref={ref} className="text-center">
      <p className="font-serif text-3xl font-semibold text-white md:text-4xl">
        {count.toLocaleString()}{suffix}
      </p>
      <p className="mt-1 text-sm text-white/70">{label}</p>
    </div>
  );
}

/* ------------------------------ Testimonial ------------------------------ */

export function TestimonialCard({ quote, name, role, index }: { quote: string; name: string; role: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: EASE }}
      className="rounded-card border border-border bg-white p-6 shadow-soft"
    >
      <div className="mb-3 flex gap-0.5 text-gold">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={14} className="fill-gold" />
        ))}
      </div>
      <p className="text-sm leading-6 text-text-secondary">&ldquo;{quote}&rdquo;</p>
      <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-tint font-serif text-xs font-semibold text-primary">
          {name.split(' ').map((n) => n[0]).join('')}
        </div>
        <div>
          <p className="text-sm font-semibold text-text">{name}</p>
          <p className="text-xs text-text-secondary">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ----------------------------- Coming soon city ---------------------------- */

export function ComingSoonCard({ city, index }: { city: string; index: number }) {
  const [notified, setNotified] = React.useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: (index % 5) * 0.05, ease: EASE }}
      className="relative overflow-hidden rounded-card bg-gradient-to-br from-primary to-primary-dark p-5 text-center shadow-soft"
    >
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/5" />
      <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-gold-light">
        Coming soon
      </span>
      <p className="font-serif mt-3 text-lg font-semibold text-white">{city}</p>
      <button
        onClick={() => setNotified(true)}
        disabled={notified}
        className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/10 disabled:opacity-70"
      >
        <Bell size={12} /> {notified ? "You're on the list" : 'Notify me'}
      </button>
    </motion.div>
  );
}

/* --------------------------------- Footer -------------------------------- */

export function MarketingFooter() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4 md:px-10">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-b from-gold-light to-gold text-sm font-bold text-primary-dark shadow-emboss">MR</div>
            <span className="font-serif text-lg font-semibold text-text">MyRoomie</span>
          </div>
          <p className="mt-4 text-sm leading-6 text-text-secondary">Verified roommates, trusted landlords, and beautiful apartments — starting in Abuja.</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-text">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
            <li><a href="#apartments" className="transition hover:text-primary">Apartments</a></li>
            <li><a href="#roommates" className="transition hover:text-primary">Roommates</a></li>
            <li><a href="#explore" className="transition hover:text-primary">Neighborhoods</a></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-text">Company</p>
          <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
            <li><Link href="/landlord" className="transition hover:text-primary">For Landlords</Link></li>
            <li><a href="#" className="transition hover:text-primary">About</a></li>
            <li><a href="#" className="transition hover:text-primary">Contact</a></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-text">Stay updated</p>
          <p className="mt-4 text-sm text-text-secondary">Get notified when MyRoomie launches in your city.</p>
          <div className="mt-3 flex items-center gap-2 rounded-[15px] border border-border bg-tint px-3 py-2.5">
            <input placeholder="Email address" className="w-full bg-transparent text-sm text-text outline-none" />
            <button className="rounded-full bg-gradient-to-b from-gold-light to-gold px-3 py-1.5 text-xs font-semibold text-primary-dark shadow-emboss">Join</button>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-text-secondary">
        © 2026 MyRoomie. Made for Abuja, built for Nigeria.
      </div>
    </footer>
  );
}
