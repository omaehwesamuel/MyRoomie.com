import Link from 'next/link';
import { BarChart3, Briefcase, CalendarDays, DollarSign, Eye, Home, MessageSquare, UserCheck } from 'lucide-react';
import { DashboardMetric, SidebarLink, BottomNav, StatusChip } from '@/components/ui';

const metrics = [
  { icon: Home, label: 'Total Properties', value: '24', change: '+12%' },
  { icon: Eye, label: 'Total Views', value: '8.9K', change: '+18%' },
  { icon: MessageSquare, label: 'Tenant Requests', value: '46', change: '+9%' },
  { icon: DollarSign, label: 'Total Earnings', value: '₦9.2M', change: '+21%' }
];

const sidebarItems = ['Dashboard', 'My Properties', 'Tenant Requests', 'Messages', 'Bookings', 'Payments', 'Analytics', 'Profile Settings', 'Verification', 'Logout'];

export default function LandlordDashboard() {
  return (
    <main className="min-h-screen bg-background px-6 py-8 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[280px_minmax(0,1fr)_320px]">
        <aside className="rounded-dashboard border border-border bg-white p-5 shadow-soft">
          <div className="mb-8 space-y-3">
            <p className="text-sm font-semibold text-text">Landlord Menu</p>
            {sidebarItems.map((item, index) => (
              <SidebarLink
                key={item}
                icon={
                  index === 0
                    ? Home
                    : index === 1
                    ? Briefcase
                    : index === 2
                    ? MessageSquare
                    : index === 3
                    ? MessageSquare
                    : index === 4
                    ? CalendarDays
                    : index === 5
                    ? DollarSign
                    : index === 6
                    ? BarChart3
                    : index === 7
                    ? UserCheck
                    : UserCheck
                }
                label={item}
                active={item === 'Dashboard'}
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
                <p className="text-lg font-semibold text-text">Active Properties</p>
                <p className="text-sm text-text-secondary">Manage property status and requests.</p>
              </div>
              <Link href="/property" className="text-sm font-medium text-primary">View all</Link>
            </div>
            <div className="space-y-4">
              {['Ikoyi Duplex', 'Victoria Apartment', 'Yaba Townhouse'].map((property) => (
                <div key={property} className="rounded-card border border-border bg-purple-light p-4 shadow-soft">
                  <div className="flex items-start justify-between gap-4">
                    <div className="h-24 w-24 rounded-[20px] bg-gradient-to-br from-primary to-primary-dark" />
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
            <p className="text-sm font-semibold text-text">Verification Status</p>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-card border border-border bg-purple-light px-4 py-3 shadow-soft">
                <span>Account Verified</span>
                <span className="text-sm font-semibold text-success">Active</span>
              </div>
              <div className="flex items-center justify-between rounded-card border border-border bg-purple-light px-4 py-3 shadow-soft">
                <span>Property Verified</span>
                <span className="text-sm font-semibold text-success">Active</span>
              </div>
              <div className="flex items-center justify-between rounded-card border border-border bg-purple-light px-4 py-3 shadow-soft">
                <span>Documents Approved</span>
                <span className="text-sm font-semibold text-success">Active</span>
              </div>
            </div>
          </div>
          <div className="rounded-dashboard border border-border bg-white p-6 shadow-soft">
            <p className="text-sm font-semibold text-text">Subscription</p>
            <div className="mt-4 space-y-3 rounded-card border border-border bg-purple-light p-4 shadow-soft">
              <p className="text-sm font-semibold text-text">Premium Plan</p>
              <p className="text-sm text-text-secondary">Expiry date: 31 Dec 2026</p>
              <button className="rounded-button bg-primary px-5 py-3 text-sm font-medium text-white shadow-soft w-full">Manage Subscription</button>
            </div>
          </div>
          <div className="rounded-dashboard border border-border bg-white p-6 shadow-soft">
            <p className="text-sm font-semibold text-text">Support</p>
            <div className="mt-4 space-y-3">
              <button className="w-full rounded-[18px] border border-border bg-purple-light px-4 py-3 text-left text-sm font-medium text-text">Visit Help Center</button>
              <button className="w-full rounded-[18px] border border-border bg-purple-light px-4 py-3 text-left text-sm font-medium text-text">Contact Support</button>
            </div>
          </div>
        </aside>
      </div>

      <BottomNav />
    </main>
  );
}
