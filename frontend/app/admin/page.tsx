import Link from 'next/link';
import { BarChart3, FileText, Layers, LogOut, PieChart, ShieldCheck, User, Users, Wallet } from 'lucide-react';
import { DocCard, SidebarLink, BottomNav, StatusChip } from '@/components/ui';

const adminLinks = ['Overview', 'Users', 'Landlords', 'Properties', 'Verifications', 'Reports', 'Transactions', 'Analytics', 'Settings', 'Logout'];

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-background px-6 py-8 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="rounded-dashboard border border-border bg-white p-5 shadow-soft">
          <div className="mb-6">
            <p className="text-sm font-semibold text-text">Admin Panel</p>
          </div>
          <div className="space-y-3">
            {adminLinks.map((label) => (
              <SidebarLink key={label} icon={label === 'Overview' ? BarChart3 : label === 'Users' ? Users : label === 'Landlords' ? User : label === 'Properties' ? Layers : label === 'Verifications' ? ShieldCheck : label === 'Reports' ? FileText : label === 'Transactions' ? Wallet : label === 'Analytics' ? PieChart : label === 'Settings' ? BarChart3 : LogOut} label={label} active={label === 'Overview'} />
            ))}
          </div>
        </aside>

        <section className="space-y-6">
          <div className="rounded-dashboard border border-border bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-text">Property Verification</p>
                <p className="text-sm text-text-secondary">Pending approvals and documents overview.</p>
              </div>
              <Link href="#" className="text-sm font-medium text-primary">View all</Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-card border border-border bg-purple-light p-4 shadow-soft">
                <p className="text-sm font-semibold text-text">Pending</p>
                <p className="mt-2 text-3xl font-semibold text-text">14</p>
              </div>
              <div className="rounded-card border border-border bg-purple-light p-4 shadow-soft">
                <p className="text-sm font-semibold text-text">Approved</p>
                <p className="mt-2 text-3xl font-semibold text-text">68</p>
              </div>
              <div className="rounded-card border border-border bg-purple-light p-4 shadow-soft">
                <p className="text-sm font-semibold text-text">Rejected</p>
                <p className="mt-2 text-3xl font-semibold text-text">7</p>
              </div>
            </div>
          </div>

          <div className="rounded-dashboard border border-border bg-white p-6 shadow-soft">
            <div className="mb-6 flex items-center justify-between gap-4">
              <p className="text-lg font-semibold text-text">Verification Queue</p>
              <StatusChip label="Active Review" status="warning" />
            </div>
            <div className="space-y-4">
              {['Ikoyi Duplex', 'Yaba Apartment', 'Victoria Office'].map((property) => (
                <div key={property} className="rounded-card border border-border bg-purple-light p-4 shadow-soft">
                  <div className="flex items-start justify-between gap-4">
                    <div className="h-24 w-24 rounded-[20px] bg-gradient-to-br from-primary to-primary-dark" />
                    <div className="flex-1 space-y-2">
                      <p className="text-base font-semibold text-text">{property}</p>
                      <p className="text-sm text-text-secondary">Landlord ID: LG-2091 • Submitted: Jul 18, 2026</p>
                      <p className="text-sm text-text-secondary">Uploaded documents available for review.</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button className="rounded-button bg-success px-4 py-3 text-sm font-medium text-white">Approve</button>
                    <button className="rounded-button bg-warning px-4 py-3 text-sm font-medium text-white">Reject</button>
                    <button className="rounded-button border border-border bg-white px-4 py-3 text-sm font-medium text-text">Request More Info</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-dashboard border border-border bg-white p-6 shadow-soft">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-lg font-semibold text-text">Property Details Panel</p>
              <Link href="#" className="text-sm font-medium text-primary">Manage</Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-card border border-border bg-purple-light p-4 shadow-soft">
                <p className="text-sm font-semibold text-text">Property Type</p>
                <p className="mt-2 text-sm text-text-secondary">Duplex</p>
              </div>
              <div className="rounded-card border border-border bg-purple-light p-4 shadow-soft">
                <p className="text-sm font-semibold text-text">Bedrooms</p>
                <p className="mt-2 text-sm text-text-secondary">3</p>
              </div>
              <div className="rounded-card border border-border bg-purple-light p-4 shadow-soft">
                <p className="text-sm font-semibold text-text">Bathrooms</p>
                <p className="mt-2 text-sm text-text-secondary">2</p>
              </div>
              <div className="rounded-card border border-border bg-purple-light p-4 shadow-soft">
                <p className="text-sm font-semibold text-text">Address</p>
                <p className="mt-2 text-sm text-text-secondary">Ikoyi, Lagos</p>
              </div>
            </div>
          </div>

          <div className="rounded-dashboard border border-border bg-white p-6 shadow-soft">
            <p className="text-lg font-semibold text-text">Documents</p>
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
