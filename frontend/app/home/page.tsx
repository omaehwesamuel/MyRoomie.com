import Link from 'next/link';
import { Bell, Search, MapPin, Home, MessageSquare, Bookmark, User } from 'lucide-react';
import { CategoryPill, PropertyCard, BottomNav } from '@/components/ui';

const categories = ['Apartments', 'Roommates', 'Houses', 'Flats', 'Student Housing', 'Short Stay', 'View All'];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background px-6 pb-24 pt-8 md:px-10">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <div className="flex items-center justify-between gap-4 rounded-dashboard border border-border bg-white p-5 shadow-soft">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-[20px] bg-purple-light" />
            <div>
              <p className="text-sm font-medium text-text-secondary">Good morning,</p>
              <p className="text-lg font-semibold text-text">Sofia Olani</p>
            </div>
          </div>
          <button className="rounded-[18px] border border-border bg-white p-3 text-text-secondary shadow-glass">
            <Bell size={20} />
          </button>
        </div>

        <div className="rounded-dashboard border border-border bg-white p-5 shadow-soft">
          <div className="flex items-center gap-3 rounded-[18px] border border-border bg-purple-light px-4 py-3">
            <Search size={18} className="text-primary" />
            <input className="w-full bg-transparent text-text outline-none placeholder:text-text-secondary" placeholder="Search for homes, roommates, agents" />
          </div>
          <div className="mt-4 flex items-center justify-between gap-3 text-text-secondary">
            <div className="flex items-center gap-2">
              <MapPin size={18} />
              <span className="text-sm">Current location</span>
            </div>
            <span className="text-sm font-medium text-text">Ikeja, Lagos</span>
          </div>
        </div>

        <section className="rounded-dashboard border border-border bg-white p-5 shadow-soft">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-text">Categories</h2>
            <span className="text-sm text-text-secondary">Choose a category</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-4 xl:grid-cols-7">
            {categories.map((category) => (
              <CategoryPill key={category} label={category} />
            ))}
          </div>
        </section>

        <section className="rounded-dashboard border border-border bg-white p-5 shadow-soft">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Featured Properties</h2>
              <p className="text-sm text-text-secondary">Luxury duplexes and verified homes.</p>
            </div>
            <Link href="/property" className="text-sm font-medium text-primary">See all</Link>
          </div>
          <div className="grid gap-5 xl:grid-cols-3">
            <PropertyCard title="Luxury Duplex" location="Ikoyi, Lagos" price="₦4,500,000/yr" rooms="4 Rooms" baths="3 Baths" parking="2 Parking" />
            <PropertyCard title="Premium Apartment" location="Yaba, Lagos" price="₦3,200,000/yr" rooms="3 Rooms" baths="2 Baths" parking="1 Parking" />
            <PropertyCard title="Modern Townhouse" location="Victoria Island, Lagos" price="₦5,200,000/yr" rooms="5 Rooms" baths="4 Baths" parking="2 Parking" />
          </div>
        </section>
      </section>

      <BottomNav />
    </main>
  );
}
