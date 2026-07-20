import Link from 'next/link';
import { ArrowLeft, CalendarDays, CheckCircle2, ChevronRight, MessageSquare, Star, Wifi } from 'lucide-react';
import { VerifiedBadge, BottomNav, StatusChip } from '@/components/ui';

export default function PropertyDetailsPage() {
  return (
    <main className="min-h-screen bg-background px-6 pb-24 pt-8 md:px-10">
      <section className="mx-auto w-full max-w-6xl rounded-dashboard bg-white p-6 shadow-soft border border-border">
        <div className="flex items-center justify-between gap-4">
          <Link href="/home" className="inline-flex items-center gap-2 rounded-[18px] border border-border px-4 py-3 text-sm font-medium text-text-secondary shadow-glass">
            <ArrowLeft size={18} /> Back
          </Link>
          <VerifiedBadge label="Verified" />
        </div>
        <div className="mt-6 space-y-4">
          <div className="grid gap-4 rounded-[20px] overflow-hidden border border-border bg-purple-light p-4 md:grid-cols-3">
            <div className="h-64 rounded-[20px] bg-gradient-to-br from-primary to-primary-dark md:col-span-2" />
            <div className="space-y-4">
              <div className="rounded-card bg-white p-4 shadow-soft">
                <p className="text-sm font-semibold text-text">Luxury Duplex</p>
                <p className="text-sm text-text-secondary">Ikoyi, Lagos</p>
                <p className="mt-3 text-3xl font-semibold text-text">₦4,500,000/yr</p>
              </div>
              <div className="rounded-card bg-white p-4 shadow-soft">
                <h2 className="text-lg font-semibold text-text">Description</h2>
                <p className="mt-3 text-sm leading-7 text-text-secondary">A beautifully appointed duplex with expansive living areas, premium finishes, and smart home connectivity. Ideal for families or professionals seeking a luxury rental.</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            {['3 Bedrooms', '2 Bathrooms', '1 Kitchen', '2 Parking'].map((item) => (
              <div key={item} className="rounded-card border border-border bg-white p-4 shadow-soft text-center">
                <p className="text-sm font-semibold text-text">{item}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <button className="rounded-button bg-primary px-6 py-4 text-sm font-medium text-white shadow-soft transition hover:bg-primary-dark">Chat Landlord</button>
            <button className="rounded-button border border-border bg-white px-6 py-4 text-sm font-medium text-text shadow-soft transition hover:bg-purple-light">Schedule Inspection</button>
          </div>
        </div>
      </section>

      <BottomNav />
    </main>
  );
}
