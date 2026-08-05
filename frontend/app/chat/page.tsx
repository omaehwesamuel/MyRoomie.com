import Link from 'next/link';
import { ArrowLeft, Camera, Paperclip, Send, Smile, CalendarDays, Clock3 } from 'lucide-react';
import { BottomNav, StatusChip } from '@/components/ui';

export default function ChatPage() {
  return (
    <main className="min-h-screen bg-background px-6 pb-24 pt-8 md:px-10 md:pb-10 md:pt-24">
      <section className="mx-auto w-full max-w-6xl rounded-dashboard bg-white p-6 shadow-soft border border-border">
        <div className="flex items-center justify-between gap-4">
          <Link href="/home" className="inline-flex items-center gap-2 rounded-[18px] border border-border px-4 py-3 text-sm font-medium text-text-secondary shadow-glass transition hover:text-primary">
            <ArrowLeft size={18} /> Back
          </Link>
          <div className="flex items-center gap-3 rounded-[18px] bg-tint px-4 py-3 text-sm font-semibold text-text">
            <span className="h-3 w-3 rounded-full bg-success" /> Live online
          </div>
        </div>
        <div className="mt-6 space-y-4">
          <div className="rounded-card bg-tint p-4 text-sm text-text-secondary shadow-soft max-w-xl">
            <div className="mb-2 font-serif font-semibold text-text">Landlord</div>
            <p>Hi Sofia, I am available to schedule your inspection this week.</p>
            <span className="mt-3 inline-flex items-center gap-2 text-xs text-text-secondary">2 min ago</span>
          </div>
          <div className="rounded-card bg-gradient-to-br from-primary to-primary-dark p-4 text-sm text-white shadow-soft max-w-xl ml-auto">
            <p>Thanks! I&rsquo;m interested in the 3-bedroom duplex. Can we inspect tomorrow at 2 PM?</p>
            <span className="mt-3 inline-flex items-center gap-2 text-xs text-white/70">1 min ago</span>
          </div>
        </div>
        <div className="mt-6 rounded-dashboard border border-border bg-tint p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="font-serif text-sm font-semibold text-text">Inspection Booking</p>
              <p className="text-sm text-text-secondary">Choose a date and time</p>
            </div>
            <StatusChip label="Confirmed" status="success" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-card bg-white p-4 shadow-soft">
              <p className="text-xs text-text-secondary">Date</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-serif font-semibold text-text">Jun 28, 2026</span>
                <CalendarDays size={20} className="text-gold" />
              </div>
            </div>
            <div className="rounded-card bg-white p-4 shadow-soft">
              <p className="text-xs text-text-secondary">Time</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-serif font-semibold text-text">2:00 PM</span>
                <Clock3 size={20} className="text-gold" />
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 flex items-center gap-3 rounded-[18px] border border-border bg-white p-4 shadow-soft">
          <button className="rounded-[18px] border border-border bg-tint p-3 text-primary transition hover:text-gold">
            <Camera size={20} />
          </button>
          <button className="rounded-[18px] border border-border bg-tint p-3 text-primary transition hover:text-gold">
            <Paperclip size={20} />
          </button>
          <button className="rounded-[18px] border border-border bg-tint p-3 text-primary transition hover:text-gold">
            <Smile size={20} />
          </button>
          <input className="flex-1 bg-transparent text-text outline-none" placeholder="Type a message..." />
          <button className="inline-flex items-center gap-2 rounded-[18px] bg-gradient-to-b from-gold-light to-gold px-5 py-3 text-sm font-semibold text-primary-dark shadow-emboss">
            Send <Send size={16} />
          </button>
        </div>
      </section>

      <BottomNav />
    </main>
  );
}
