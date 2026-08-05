import Link from 'next/link';
import Image from 'next/image';
import { BarChart3, Briefcase, CalendarDays, DollarSign, Eye, Home, MessageSquare, UserCheck } from 'lucide-react';
import { DashboardMetric, SidebarLink, BottomNav, StatusChip } from '@/components/ui';

const metrics = [
  { icon: 'home', label: 'Total Properties', value: '24', change: '+12%' },
  { icon: 'eye', label: 'Total Views', value: '8.9K', change: '+18%' },
  { icon: 'message', label: 'Tenant Requests', value: '46', change: '+9%' },
  { icon: 'dollar', label: 'Total Earnings', value: '₦9.2M', change: '+21%' }
] as const;

const sidebarItems = [
  { label: 'Dashboard', icon: 'home' },
  { label: 'My Properties', icon: 'briefcase' },
  { label: 'Tenant Requests', icon: 'message' },
  { label: 'Messages', icon: 'message' },
  { label: 'Bookings', icon: 'calendar' },
  { label: 'Payments', icon: 'dollar' },
  { label: 'Analytics', icon: 'chart' },
  { label: 'Profile Settings', icon: 'userCheck' },
  { label: 'Verification', icon: 'shield' },
  { label: 'Logout', icon: 'logout' }
] as const;

const activeProperties = [
  { property: 'Ikoyi Duplex', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=200&q=70&auto=format&fit=crop' },
  { property: 'Victoria Apartment', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=200&q=70&auto=format&fit=crop' },
  { property: 'Yaba Townhouse', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=200&q=70&auto=format&fit=crop' }
];

export default function LandlordDashboard() {
  return (
    <main className="min-h-screen bg-background px-6 py-8 md:px-10 md:pt-24">
      <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[280px_minmax(0,1fr)_320px]">
        <aside className="rounded-dashboard border border-border bg-white p-5 shadow-soft xl:sticky xl:top-24 xl:self-start">
          <div className="mb-8 space-y-3">
            <p className="font-serif text-sm font-semibold text-text">Landlord Menu</p>
            {sidebarItems.map(({ label, icon }, index) => (
              <SidebarLink
                key={label}
                icon={icon}
                label={label}
                active={label === 'Dashboard'}
              />
            ))}
          </div>
        </aside>

        <section className="space-y-6">
          <div className="rounded-dashboard border border-border bg-white p-6 shadow-soft">
            <p className="text-sm font-semibold text-text-secondary">Dashboard Overview</p>
            <div className="mt-4 grid gap-4 xl:grid-cols-4">
              {metrics.map((metric) => (
                <DashboardMetric key={metric.label} icon={metric.icon} label={metric.label} value={metric.value} change={metric.change} />
              ))}
            </div>
          </div>

          <div className="rounded-dashboard border border-border bg-white p-6 shadow-soft">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="font-serif text-lg font-semibold text-text">Active Properties</p>
                <p className="text-sm text-text-secondary">Manage property status and requests.</p>
              </div>
              <Link href="/property" className="text-sm font-medium text-gold">View all</Link>
            </div>
            <div className="space-y-4">
              {activeProperties.map(({ property, image }) => (
                <div key={property} className="rounded-card border border-border bg-tint p-4 shadow-soft">
                  <div className="flex items-start justify-between gap-4">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[20px] bg-gradient-to-br from-primary to-primary-dark">
                      <Image src={image} alt={property} fill sizes="96px" className="object-cover" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-base font-semibold text-text">{property}</p>
                        <StatusChip label="Available" status="success" />
                      </div>
                      <p className="text-sm text-text-secondary">₦4,500,000/yr • 8.9K views • 14 requests</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-dashboard border border-border bg-white p-6 shadow-soft">
            <p className="font-serif text-sm font-semibold text-text">Verification Status</p>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-card border border-border bg-tint px-4 py-3 shadow-soft">
                <span className="text-sm">Account Verified</span>
                <span className="text-sm font-semibold text-success">Active</span>
              </div>
              <div className="flex items-center justify-between rounded-card border border-border bg-tint px-4 py-3 shadow-soft">
                <span className="text-sm">Property Verified</span>
                <span className="text-sm font-semibold text-success">Active</span>
              </div>
              <div className="flex items-center justify-between rounded-card border border-border bg-tint px-4 py-3 shadow-soft">
                <span className="text-sm">Documents Approved</span>
                <span className="text-sm font-semibold text-success">Active</span>
              </div>
            </div>
          </div>
          <div className="rounded-dashboard border border-border bg-white p-6 shadow-soft">
            <p className="font-serif text-sm font-semibold text-text">Subscription</p>
            <div className="mt-4 space-y-3 rounded-card border border-border bg-tint p-4 shadow-soft">
              <p className="text-sm font-semibold text-text">Premium Plan</p>
              <p className="text-sm text-text-secondary">Expiry date: 31 Dec 2026</p>
              <button className="w-full rounded-button bg-gradient-to-b from-gold-light to-gold px-5 py-3 text-sm font-semibold text-primary-dark shadow-emboss">Manage Subscription</button>
            </div>
          </div>
          <div className="rounded-dashboard border border-border bg-white p-6 shadow-soft">
            <p className="font-serif text-sm font-semibold text-text">Support</p>
            <div className="mt-4 space-y-3">
              <button className="w-full rounded-[18px] border border-border bg-tint px-4 py-3 text-left text-sm font-medium text-text transition hover:border-primary">Visit Help Center</button>
              <button className="w-full rounded-[18px] border border-border bg-tint px-4 py-3 text-left text-sm font-medium text-text transition hover:border-primary">Contact Support</button>
            </div>
          </div>
        </aside>
      </div>

      <BottomNav />
    </main>
  );
}
