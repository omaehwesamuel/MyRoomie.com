import Link from 'next/link';
import { Camera, Home, Users, User, Sparkles } from 'lucide-react';

const options = [
  {
    icon: Home,
    title: 'Looking For Room',
    description: 'Find your perfect place with trusted listings.'
  },
  {
    icon: Users,
    title: 'Looking For Roommate',
    description: 'Discover compatible roommates in your area.'
  },
  {
    icon: User,
    title: 'Landlord',
    description: 'Manage your rentals and tenant requests.'
  },
  {
    icon: Camera,
    title: 'Property Agent',
    description: 'Share listings and grow your agent network.'
  }
];

export default function OnboardingPage() {
  return (
    <main className="min-h-screen bg-background px-6 py-8 md:px-10">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 rounded-[24px] bg-[#0D0D18] p-8 shadow-glass md:p-12">
        <div className="flex flex-col items-center justify-center gap-6 text-center text-white">
          <div className="flex h-24 w-24 items-center justify-center rounded-[20px] bg-white/10 border border-white/10 text-2xl font-bold">MR</div>
          <p className="text-sm uppercase tracking-[0.36em] text-[#E9E9F4]/80">MyRoomie</p>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight">Find your perfect home, roommate, or rental business with MyRoomie.</h1>
          <p className="max-w-xl text-base text-[#E9E9F4]/80">A beautifully designed onboarding experience that guides users through their home search journey while preserving the exact brand styling.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link href="/home" className="rounded-button bg-gradient-to-r from-primary to-primary-dark px-6 py-4 text-center text-sm font-medium text-white shadow-soft transition hover:opacity-95">
            Get Started
          </Link>
          <Link href="/home" className="rounded-button border border-border bg-white px-6 py-4 text-center text-sm font-medium text-text transition hover:bg-purple-light">
            Login
          </Link>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-6xl">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {options.map((option) => {
            const Icon = option.icon;
            return (
              <div key={option.title} className="rounded-card border border-border bg-white p-6 shadow-soft">
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-[20px] bg-purple-light text-primary">
                  <Icon size={24} />
                </div>
                <p className="text-lg font-semibold text-text">{option.title}</p>
                <p className="mt-3 text-sm leading-6 text-text-secondary">{option.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
