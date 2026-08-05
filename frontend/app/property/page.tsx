import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { VerifiedBadge, BottomNav } from '@/components/ui';

const gallery = [
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&q=75&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=400&q=75&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400&q=75&auto=format&fit=crop'
];

export default function PropertyDetailsPage() {
  return (
    <main className="min-h-screen bg-background px-6 pb-24 pt-8 md:px-10 md:pb-10 md:pt-24">
      <section className="mx-auto w-full max-w-6xl rounded-dashboard bg-white p-6 shadow-soft border border-border">
        <div className="flex items-center justify-between gap-4">
          <Link href="/home" className="inline-flex items-center gap-2 rounded-[18px] border border-border px-4 py-3 text-sm font-medium text-text-secondary shadow-glass transition hover:text-primary">
            <ArrowLeft size={18} /> Back
          </Link>
          <VerifiedBadge label="Verified" />
        </div>
        <div className="mt-6 space-y-4">
          <div className="grid gap-4 rounded-[20px] overflow-hidden border border-border bg-tint p-4 md:grid-cols-3">
            <div className="relative h-64 overflow-hidden rounded-[20px] bg-gradient-to-br from-primary to-primary-dark md:col-span-2">
              <Image src={gallery[0]} alt="Luxury Duplex living area" fill sizes="(min-width: 768px) 66vw, 100vw" className="object-cover" />
            </div>
            <div className="grid grid-cols-3 gap-3 md:grid-cols-1">
              {gallery.slice(1).map((src) => (
                <div key={src} className="relative h-20 overflow-hidden rounded-[16px] bg-gradient-to-br from-primary to-primary-dark md:h-[76px]">
                  <Image src={src} alt="Property detail" fill sizes="200px" className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-card bg-white p-4 shadow-soft border border-border md:col-span-1">
              <p className="font-serif text-lg font-semibold text-text">Luxury Duplex</p>
              <p className="text-sm text-text-secondary">Ikoyi, Lagos</p>
              <p className="font-serif mt-3 text-3xl font-semibold text-primary">₦4,500,000<span className="text-sm font-sans font-normal text-text-secondary">/yr</span></p>
            </div>
            <div className="rounded-card bg-white p-4 shadow-soft border border-border md:col-span-2">
              <h2 className="font-serif text-lg font-semibold text-text">Description</h2>
              <p className="mt-3 text-sm leading-7 text-text-secondary">A beautifully appointed duplex with expansive living areas, premium finishes, and smart home connectivity. Ideal for families or professionals seeking a luxury rental.</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            {['3 Bedrooms', '2 Bathrooms', '1 Kitchen', '2 Parking'].map((item) => (
              <div key={item} className="rounded-card border border-border bg-white p-4 shadow-soft text-center transition-shadow hover:shadow-lift">
                <p className="text-sm font-semibold text-text">{item}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <button className="rounded-button border-[1.5px] border-primary bg-white px-6 py-4 text-sm font-semibold text-primary shadow-soft transition hover:bg-tint">Chat Landlord</button>
            <button className="rounded-button bg-gradient-to-b from-gold-light to-gold px-6 py-4 text-sm font-semibold text-primary-dark shadow-emboss transition hover:opacity-95">Schedule Inspection</button>
          </div>
        </div>
      </section>

      <BottomNav />
    </main>
  );
}
