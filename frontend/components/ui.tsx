import * as React from 'react';
import { Bell, Camera, CheckCircle2, ChevronRight, Home, MessageSquare, Search, ShieldCheck, Star, User, Users, Wallet, Wifi, Sparkles, CalendarDays, Clock3, Download, FileText, Heart } from 'lucide-react';

export function PillButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button className={`rounded-button bg-primary text-white px-5 py-3 text-sm font-medium shadow-soft transition hover:bg-primary-dark ${className ?? ''}`}>
      {children}
    </button>
  );
}

export function GhostButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button className={`rounded-button border border-border bg-white text-text font-medium px-5 py-3 shadow-soft transition hover:border-primary hover:text-primary ${className ?? ''}`}>
      {children}
    </button>
  );
}

export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6 flex items-center justify-between gap-4">
      <div>
        <p className="text-2xl font-semibold text-text">{title}</p>
        {subtitle ? <p className="text-sm text-text-secondary mt-1">{subtitle}</p> : null}
      </div>
    </div>
  );
}

export function CategoryPill({ label }: { label: string }) {
  return (
    <button className="rounded-[15px] border border-border bg-white px-4 py-2 text-sm font-medium text-text transition hover:border-primary hover:text-primary shadow-soft">
      {label}
    </button>
  );
}

export function PropertyCard({ title, location, price, rooms, baths, parking }: { title: string; location: string; price: string; rooms: string; baths: string; parking: string; }) {
  return (
    <article className="rounded-card border border-border bg-white shadow-soft overflow-hidden">
      <div className="relative h-52 bg-gradient-to-br from-primary to-primary-dark">
        <div className="absolute right-4 top-4 rounded-[15px] bg-white/90 px-3 py-2 text-xs font-semibold text-text flex items-center gap-2">
          <ShieldCheck size={14} className="text-primary" /> Verified
        </div>
      </div>
      <div className="p-5">
        <p className="text-sm font-semibold text-primary mb-2">{title}</p>
        <p className="text-sm text-text-secondary mb-4">{location}</p>
        <div className="mb-4 text-xl font-semibold text-text">{price}</div>
        <div className="grid grid-cols-3 gap-3 text-xs text-text-secondary">
          <span className="rounded-[15px] bg-purple-light px-3 py-2 text-center">{rooms}</span>
          <span className="rounded-[15px] bg-purple-light px-3 py-2 text-center">{baths}</span>
          <span className="rounded-[15px] bg-purple-light px-3 py-2 text-center">{parking}</span>
        </div>
      </div>
    </article>
  );
}

export type SvgIconComponent = React.ComponentType<React.ComponentProps<typeof Home>>;

export function DashboardMetric({ icon: Icon, label, value, change }: { icon: SvgIconComponent; label: string; value: string; change: string; }) {
  return (
    <div className="rounded-dashboard border border-border bg-white p-6 shadow-glass">
      <div className="flex items-center justify-between mb-5">
        <div className="rounded-2xl bg-purple-light p-3 text-primary">
          <Icon size={20} />
        </div>
        <span className="text-xs font-medium text-success">{change}</span>
      </div>
      <p className="text-sm font-semibold text-text-secondary mb-3">{label}</p>
      <p className="text-3xl font-semibold text-text">{value}</p>
    </div>
  );
}

export function SidebarLink({ label, icon: Icon, active }: { label: string; icon: SvgIconComponent; active?: boolean; }) {
  return (
    <button className={`flex w-full items-center gap-3 rounded-[18px] px-4 py-3 text-left text-sm font-medium transition ${active ? 'bg-purple-light text-primary' : 'text-text-secondary hover:bg-white/80'}`}>
      <Icon size={18} />
      {label}
    </button>
  );
}

export function DocCard({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between rounded-card border border-border bg-white p-4 shadow-soft">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-[15px] bg-purple-light text-primary"><FileText size={18} /></div>
        <div>
          <p className="text-sm font-semibold text-text">{label}</p>
        </div>
      </div>
      <button className="rounded-[15px] bg-primary px-3 py-2 text-xs font-medium text-white">Download</button>
    </div>
  );
}

export function StatusChip({ label, status }: { label: string; status: 'success' | 'warning' | 'info'; }) {
  const color = status === 'success' ? 'bg-success/10 text-success' : status === 'warning' ? 'bg-warning/10 text-warning' : 'bg-primary/10 text-primary';
  return <span className={`rounded-[15px] px-3 py-2 text-xs font-medium ${color}`}>{label}</span>;
}

export function BottomNav() {
  return (
    <nav className="fixed bottom-4 left-1/2 z-10 w-[min(760px,calc(100%-32px))] -translate-x-1/2 rounded-[24px] border border-border bg-white/90 p-3 shadow-soft backdrop-blur-sm">
      <div className="grid grid-cols-5 gap-2">
        {[
          { icon: Home, label: 'Home', active: true },
          { icon: Search, label: 'Search' },
          { icon: MessageSquare, label: 'Messages' },
          { icon: Heart, label: 'Saved' },
          { icon: User, label: 'Profile' }
        ].map((item) => (
          <button key={item.label} className={`flex flex-col items-center justify-center gap-1 rounded-[18px] px-2 py-3 text-[11px] font-medium transition ${item.active ? 'bg-primary text-white' : 'text-text-secondary hover:bg-purple-light hover:text-primary'}`}>
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

export function VerifiedBadge({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-[15px] bg-white/90 px-4 py-2 text-xs font-semibold text-text shadow-glass border border-border">
      <CheckCircle2 size={14} className="text-success" />
      {label}
    </div>
  );
}

export function IconStat({ icon: Icon, label, value }: { icon: SvgIconComponent; label: string; value: string; }) {
  return (
    <div className="rounded-card border border-border bg-white p-4 shadow-soft text-center">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-[18px] bg-purple-light text-primary"><Icon size={20} /></div>
      <p className="text-sm font-semibold text-text mb-1">{label}</p>
      <p className="text-xl font-semibold text-text-secondary">{value}</p>
    </div>
  );
}
