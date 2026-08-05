import { PropertyCard, RoommateCard } from '@/components/ui';
import {
  MarketingNav,
  Hero,
  GlassSearchBar,
  MarketingSectionTitle,
  NeighborhoodCard,
  FeatureCard,
  StatCounter,
  TestimonialCard,
  ComingSoonCard,
  MarketingFooter
} from '@/components/marketing';

const APARTMENTS = [
  {
    title: 'Luxury 3-Bed Apartment',
    location: 'Maitama, Abuja',
    price: '₦3,800,000/yr',
    rooms: '3 Rooms',
    baths: '3 Baths',
    parking: '2 Parking',
    rating: '4.9',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80&auto=format&fit=crop'
    ]
  },
  {
    title: 'Modern Studio Flat',
    location: 'Wuse II, Abuja',
    price: '₦1,600,000/yr',
    rooms: '1 Room',
    baths: '1 Bath',
    parking: '1 Parking',
    rating: '4.6',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&q=80&auto=format&fit=crop'
    ]
  },
  {
    title: 'Family Duplex',
    location: 'Gwarinpa, Abuja',
    price: '₦4,200,000/yr',
    rooms: '4 Rooms',
    baths: '3 Baths',
    parking: '2 Parking',
    rating: '4.8',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=75&auto=format&fit=crop'
    ]
  },
  {
    title: 'Executive Flat',
    location: 'Asokoro, Abuja',
    price: '₦5,500,000/yr',
    rooms: '3 Rooms',
    baths: '2 Baths',
    parking: '2 Parking',
    rating: '5.0',
    gallery: [
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80&auto=format&fit=crop'
    ]
  }
];

const ROOMMATES = [
  { name: 'Amaka Obi', age: 26, occupation: 'UX Designer', lifestyle: ['Non-smoker', 'Early riser', 'Quiet'], compatibility: 94, online: true, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=75&auto=format&fit=crop' },
  { name: 'Tunde Bello', age: 29, occupation: 'Software Engineer', lifestyle: ['Remote worker', 'Tidy', 'Has a cat'], compatibility: 88, online: false, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=75&auto=format&fit=crop' },
  { name: 'Chiamaka Eze', age: 24, occupation: 'Medical Resident', lifestyle: ['Night shifts', 'Non-drinker', 'Social'], compatibility: 91, online: true, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=75&auto=format&fit=crop' },
  { name: 'Emeka Nwosu', age: 31, occupation: 'Civil Engineer', lifestyle: ['Fitness focused', 'Early riser', 'Neat'], compatibility: 86, online: false, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=75&auto=format&fit=crop' }
];

const NEIGHBORHOODS = [
  { name: 'Maitama', description: 'Diplomatic zone, upscale living', count: '210', startingPrice: '₦3.2M/yr', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=75&auto=format&fit=crop' },
  { name: 'Asokoro', description: 'Quiet, prestigious neighborhood', count: '164', startingPrice: '₦4.5M/yr', image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=75&auto=format&fit=crop' },
  { name: 'Wuse', description: 'Central, vibrant, well connected', count: '388', startingPrice: '₦1.8M/yr', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=75&auto=format&fit=crop' },
  { name: 'Gwarinpa', description: 'Family-friendly, spacious homes', count: '452', startingPrice: '₦2.1M/yr', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=75&auto=format&fit=crop' },
  { name: 'Jabi', description: 'Lakeside views, modern towers', count: '176', startingPrice: '₦2.6M/yr', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=75&auto=format&fit=crop' },
  { name: 'Garki', description: 'Business district convenience', count: '241', startingPrice: '₦2.3M/yr', image: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=600&q=75&auto=format&fit=crop' },
  { name: 'Katampe', description: 'New developments, hilltop views', count: '98', startingPrice: '₦2.9M/yr', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&q=75&auto=format&fit=crop' },
  { name: 'Life Camp', description: 'Popular with young professionals', count: '203', startingPrice: '₦1.7M/yr', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=75&auto=format&fit=crop' },
  { name: 'Lokogoma', description: 'Affordable, fast-growing area', count: '187', startingPrice: '₦1.3M/yr', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=75&auto=format&fit=crop' },
  { name: 'Lugbe', description: 'Close to the airport, great value', count: '265', startingPrice: '₦1.1M/yr', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=75&auto=format&fit=crop' },
  { name: 'Kubwa', description: "Abuja's largest satellite town", count: '340', startingPrice: '₦900K/yr', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=75&auto=format&fit=crop' }
];

const FEATURES = [
  { icon: 'shield-check', title: 'Verified Users', description: 'Every profile is ID-checked before it goes live.', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80&auto=format&fit=crop' },
  { icon: 'home', title: 'Verified Landlords', description: 'Property ownership confirmed before listings publish.', image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?w=800&q=80&auto=format&fit=crop' },
  { icon: 'message', title: 'Secure Messaging', description: 'Chat safely without sharing personal contact details.', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80&auto=format&fit=crop' },
  { icon: 'sparkles', title: 'AI Matching', description: 'Lifestyle-based compatibility scoring for roommates.', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=80&auto=format&fit=crop' },
  { icon: 'users', title: 'Trusted Community', description: 'Reviews and ratings from real MyRoomie members.', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80&auto=format&fit=crop' },
  { icon: 'search', title: 'Easy Apartment Search', description: 'Filter by budget, area, and move-in date in seconds.', image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80&auto=format&fit=crop' }
] as const;

const TESTIMONIALS = [
  { quote: 'I found a roommate I actually get along with in under a week. The compatibility matching genuinely worked.', name: 'Ifeoma A.', role: 'Wuse, Abuja' },
  { quote: 'Booking an inspection took two taps. My landlord was verified before I even messaged him.', name: 'David O.', role: 'Gwarinpa, Abuja' },
  { quote: 'As a landlord, listing my property and managing requests has never been this straightforward.', name: 'Blessing N.', role: 'Landlord, Maitama' }
];

const COMING_SOON_CITIES = ['Lagos', 'Port Harcourt', 'Kano', 'Enugu', 'Ibadan', 'Benin', 'Kaduna', 'Jos', 'Uyo', 'Owerri'];

export default function HomePageMarketing() {
  return (
    <main className="bg-background">
      <MarketingNav />
      <Hero />
      <GlassSearchBar />

      {/* Featured Apartments */}
      <section id="apartments" className="mx-auto max-w-7xl px-6 pt-24 md:px-10">
        <MarketingSectionTitle eyebrow="Verified listings" title="Featured Apartments" subtitle="Beautiful, verified homes across Abuja, ready to view this week." />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {APARTMENTS.map((apartment) => (
            <PropertyCard key={apartment.title} {...apartment} saveable />
          ))}
        </div>
      </section>

      {/* Featured Roommates */}
      <section id="roommates" className="mx-auto max-w-7xl px-6 pt-24 md:px-10">
        <MarketingSectionTitle eyebrow="Meet your match" title="Featured Roommates" subtitle="Real profiles, matched by lifestyle compatibility, not luck." />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {ROOMMATES.map((roommate) => (
            <RoommateCard key={roommate.name} {...roommate} />
          ))}
        </div>
      </section>

      {/* Explore Abuja */}
      <section id="explore" className="mx-auto max-w-7xl px-6 pt-24 md:px-10">
        <MarketingSectionTitle eyebrow="Abuja, block by block" title="Explore Abuja" subtitle="Every launch neighborhood, with live listing counts and starting prices." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {NEIGHBORHOODS.map((n, i) => (
            <NeighborhoodCard key={n.name} {...n} index={i} />
          ))}
        </div>
      </section>

      {/* Why choose MyRoomie */}
      <section className="mx-auto max-w-7xl px-6 pt-24 md:px-10">
        <MarketingSectionTitle eyebrow="Built for trust" title="Why Choose MyRoomie" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} {...f} index={i} />
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="mt-24 bg-gradient-to-br from-primary to-primary-dark py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 md:grid-cols-4 md:px-10">
          <StatCounter value={12400} suffix="+" label="Verified Users" />
          <StatCounter value={850} suffix="+" label="Landlords" />
          <StatCounter value={3200} suffix="+" label="Apartments Listed" />
          <StatCounter value={6700} suffix="+" label="Successful Matches" />
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-6 pt-24 md:px-10">
        <MarketingSectionTitle eyebrow="From our members" title="Testimonials" />
        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} {...t} index={i} />
          ))}
        </div>
      </section>

      {/* Coming soon cities */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <MarketingSectionTitle eyebrow="What's next" title="Coming Soon" subtitle="MyRoomie is launching in Abuja first. Join the waitlist for your city." />
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {COMING_SOON_CITIES.map((city, i) => (
            <ComingSoonCard key={city} city={city} index={i} />
          ))}
        </div>
      </section>

      <MarketingFooter />
    </main>
  );
}
