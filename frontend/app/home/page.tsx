import Link from 'next/link';
import { Bell, Search, MapPin } from 'lucide-react';
import { CategoryPill, PropertyCard, BottomNav } from '@/components/ui';

const categories = ['Apartments', 'Roommates', 'Houses', 'Flats', 'Student Housing', 'Short Stay', 'View All'];

const properties = [
  {
    title: 'Luxury Duplex',
    location: 'Ikoyi, Lagos',
    price: '₦4,500,000/yr',
    rooms: '4 Rooms',
    baths: '3 Baths',
    parking: '2 Parking',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80&auto=format&fit=crop',
    rating: '4.8'
  },
  {
    title: 'Premium Apartment',
    location: 'Yaba, Lagos',
    price: '₦3,200,000/yr',
    rooms: '3 Rooms',
    baths: '2 Baths',
    parking: '1 Parking',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80&auto=format&fit=crop',
    rating: '4.6'
  },
  {
    title: 'Modern Townhouse',
    location: 'Victoria Island, Lagos',
    price: '₦5,200,000/yr',
    rooms: '5 Rooms',
    baths: '4 Baths',
    parking: '2 Parking',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80&auto=format&fit=crop',
    rating: '4.9'
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background px-6 pb-24 pt-8 md:px-10 md:pb-10 md:pt-24">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <div className="animate-rise flex items-center justify-between gap-4 rounded-dashboard border border-border bg-gradient-to-br from-[#145240] via-primary to-primary-dark p-6 shadow-lift">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-gradient-to-b from-gold-light to-gold font-serif text-lg font-semibold text-primary-dark shadow-emboss">SO</div>
            <div>
              <p className="text-sm font-medium text-gold-light">Good morning,</p>
              <p className="font-serif text-lg font-semibold text-white">Sofia Olani</p>
            </div>
          </div>
          <button className="rounded-[18px] border border-white/20 bg-white/10 p-3 text-white shadow-glass">
            <Bell size={20} />
          </button>
        </div>

        <div className="animate-rise rounded-dashboard border border-border bg-white p-5 shadow-soft" style={{ animationDelay: '0.05s' }}>
          <div className="flex items-center gap-3 rounded-[18px] border border-border bg-tint px-4 py-3">
            <Search size={18} className="text-primary" />
            <input className="w-full bg-transparent text-text outline-none placeholder:text-text-secondary" placeholder="Search for homes, roommates, agents" />
          </div>
          <div className="mt-4 flex items-center justify-between gap-3 text-text-secondary">
            <div className="flex items-center gap-2">
              <MapPin size={18} className="text-gold" />
              <span className="text-sm">Current location</span>
            </div>
            <span className="text-sm font-medium text-text">Ikeja, Lagos</span>
          </div>
        </div>

        <section className="animate-rise rounded-dashboard border border-border bg-white p-5 shadow-soft" style={{ animationDelay: '0.1s' }}>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-serif text-lg font-semibold text-text">Categories</h2>
            <span className="text-sm text-text-secondary">Choose a category</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-4 xl:grid-cols-7">
            {categories.map((category) => (
              <CategoryPill key={category} label={category} />
            ))}
          </div>
        </section>

        <section className="animate-rise rounded-dashboard border border-border bg-white p-5 shadow-soft" style={{ animationDelay: '0.15s' }}>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-lg font-semibold text-text">Featured Properties</h2>
              <p className="text-sm text-text-secondary">Verified homes, checked by our team.</p>
            </div>
            <Link href="/property" className="text-sm font-medium text-gold">See all</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard key={property.title} {...property} />
            ))}
          </div>
        </section>
      </section>

      <BottomNav />
    </main>
  );
}
