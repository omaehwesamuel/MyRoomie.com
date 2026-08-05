import Link from 'next/link';
import Image from 'next/image';
import { BarChart3, FileText, Layers, LogOut, PieChart, ShieldCheck, User, Users, Wallet } from 'lucide-react';
import { DocCard, SidebarLink, BottomNav, StatusChip } from '@/components/ui';

const adminLinks = [
  { label: 'Overview', icon: 'chart' },
  { label: 'Users', icon: 'users' },
  { label: 'Landlords', icon: 'user' },
  { label: 'Properties', icon: 'layers' },
  { label: 'Verifications', icon: 'shield' },
  { label: 'Reports', icon: 'fileText' },
  { label: 'Transactions', icon: 'wallet' },
  { label: 'Analytics', icon: 'pieChart' },
  { label: 'Settings', icon: 'chart' },
  { label: 'Logout', icon: 'logout' }
] as const;

const queue = [
  { property: 'Ikoyi Duplex', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=200&q=70&auto=format&fit=crop' },
  { property: 'Yaba Apartment', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=200&q=70&auto=format&fit=crop' },
  { property: 'Victoria Office', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=200&q=70&auto=format&fit=crop' }
];

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-background px-6 py-8 md:px-10 md:pt-24">
      <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="rounded-dashboard border border-border bg-white p-5 shadow-soft xl:sticky xl:top-24 xl:self-start">
          <div className="mb-6">
            <p className="font-serif text-sm font-semibold text-text">Admin Panel</p>
          </div>
          <div className="space-y-3">
            {adminLinks.map(({ label, icon }) => (
              <SidebarLink key={label} icon={icon} label={label} active={label === 'Overview'} />
            ))}
          </div>
        </aside>

        <section className="space-y-6">
          <div className="rounded-dashboard border border-border bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-serif text-lg font-semibold text-text">Property Verification</p>
                <p className="text-sm text-text-secondary">Pending approvals and documents overview.</p>
              </div>
              <Link href="#" className="text-sm font-medium text-gold">View all</Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-card border border-border bg-tint p-4 shadow-soft">
                <p className="text-sm font-semibold text-text">Pending</p>
                <p className="font-serif mt-2 text-3xl font-semibold text-text">14</p>
              </div>
              <div className="rounded-card border border-border bg-tint p-4 shadow-soft">
                <p className="text-sm font-semibold text-text">Approved</p>
                <p className="font-serif mt-2 text-3xl font-semibold text-success">68</p>
              </div>
              <div className="rounded-card border border-border bg-tint p-4 shadow-soft">
                <p className="text-sm font-semibold text-text">Rejected</p>
                <p className="font-serif mt-2 text-3xl font-semibold text-warning">7</p>
              </div>
            </div>
          </div>

          <div className="rounded-dashboard border border-border bg-white p-6 shadow-soft">
            <div className="mb-6 flex items-center justify-between gap-4">
              <p className="font-serif text-lg font-semibold text-text">Verification Queue</p>
              <StatusChip label="Active Review" status="warning" />
            </div>
            <div className="space-y-4">
              {queue.map(({ property, image }) => (
                <div key={property} className="rounded-card border border-border bg-tint p-4 shadow-soft">
                  <div className="flex items-start justify-between gap-4">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[20px] bg-gradient-to-br from-primary to-primary-dark">
                      <Image src={image} alt={property} fill sizes="96px" className="object-cover" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <p className="text-base font-semibold text-text">{property}</p>
                      <p className="text-sm text-text-secondary">Landlord ID: LG-2091 • Submitted: Jul 18, 2026</p>
                      <p className="text-sm text-text-secondary">Uploaded documents available for review.</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button className="rounded-button bg-success px-4 py-3 text-sm font-medium text-white shadow-soft transition hover:opacity-90">Approve</button>
                    <button className="rounded-button bg-warning px-4 py-3 text-sm font-medium text-white shadow-soft transition hover:opacity-90">Reject</button>
                    <button className="rounded-button border border-border bg-white px-4 py-3 text-sm font-medium text-text shadow-soft transition hover:bg-tint">Request More Info</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-dashboard border border-border bg-white p-6 shadow-soft">
            <div className="mb-5 flex items-center justify-between">
              <p className="font-serif text-lg font-semibold text-text">Property Details Panel</p>
              <Link href="#" className="text-sm font-medium text-gold">Manage</Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-card border border-border bg-tint p-4 shadow-soft">
                <p className="text-sm font-semibold text-text">Property Type</p>
                <p className="mt-2 text-sm text-text-secondary">Duplex</p>
              </div>
              <div className="rounded-card border border-border bg-tint p-4 shadow-soft">
                <p className="text-sm font-semibold text-text">Bedrooms</p>
                <p className="mt-2 text-sm text-text-secondary">3</p>
              </div>
              <div className="rounded-card border border-border bg-tint p-4 shadow-soft">
                <p className="text-sm font-semibold text-text">Bathrooms</p>
                <p className="mt-2 text-sm text-text-secondary">2</p>
              </div>
              <div className="rounded-card border border-border bg-tint p-4 shadow-soft">
                <p className="text-sm font-semibold text-text">Address</p>
                <p className="mt-2 text-sm text-text-secondary">Ikoyi, Lagos</p>
              </div>
            </div>
          </div>

          <div className="rounded-dashboard border border-border bg-white p-6 shadow-soft">
            <p className="font-serif text-lg font-semibold text-text">Documents</p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {['Certificate of Occupancy', 'Deed of Assignment', 'Survey Plan', 'Government ID', 'Utility Bill', 'Selfie Verification'].map((doc) => (
                <DocCard key={doc} label={doc} />
              ))}
            </div>
          </div>
        </section>
      </div>

      <BottomNav />
    </main>
  );
}
