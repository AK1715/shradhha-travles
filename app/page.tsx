import { Phone, MessageCircle, ArrowRight, Users, Car, MapPin } from "lucide-react";
import { db, type Ride, type Review } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Stars } from "@/components/stars";
import { ReviewForm } from "@/components/review-form";
import { HeroSlider } from "@/components/hero-slider";

export const dynamic = "force-dynamic";

const PHONES = ["8898189884", "8668435663"];
const wa = (msg: string) => `https://wa.me/91${PHONES[0]}?text=${encodeURIComponent(msg)}`;
const fmtDate = (d: string) =>
  new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
const fmtTime = (t: string | null) => {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};

async function load() {
  try {
    const sql = await db();
    const [rides, reviews, stats] = await Promise.all([
      sql`SELECT id, pickup, destination, to_char(ride_date, 'YYYY-MM-DD') AS ride_date, ride_time, vehicle, seats, price_inr, notes, status
          FROM rides WHERE status IN ('ongoing', 'upcoming')
          ORDER BY (status = 'ongoing') DESC, ride_date ASC, ride_time ASC NULLS LAST`,
      sql`SELECT id, name, rating, comment, to_char(created_at, 'DD Mon YYYY') AS date FROM reviews ORDER BY created_at DESC LIMIT 50`,
      sql`SELECT COALESCE(ROUND(AVG(rating)::numeric, 1), 0)::float AS avg, COUNT(*)::int AS count FROM reviews`,
    ]);
    return { rides: rides as unknown as Ride[], reviews: reviews as unknown as Review[], stats: stats[0] as unknown as { avg: number; count: number }, error: false };
  } catch (e) {
    console.error(e);
    return { rides: [] as Ride[], reviews: [] as Review[], stats: { avg: 0, count: 0 }, error: true };
  }
}

function TicketCard({ ride }: { ride: Ride }) {
  const live = ride.status === "ongoing";
  const msg = `Hello Arpan, I want to book the ride from ${ride.pickup} to ${ride.destination} on ${fmtDate(ride.ride_date)}.`;
  return (
    <article className="relative flex flex-col rounded-lg border-2 border-ink bg-white">
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className={live ? "rounded-full bg-signal px-3 py-1 font-semibold text-white" : "rounded-full bg-ink px-3 py-1 font-semibold text-white"}>
            {live ? "On the road now" : "Upcoming"}
          </span>
          <span className="font-medium text-muted-foreground">{fmtDate(ride.ride_date)}{ride.ride_time ? `, ${fmtTime(ride.ride_time)}` : ""}</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-2xl font-bold leading-tight">
          <span>{ride.pickup}</span><ArrowRight aria-label="to" className="h-5 w-5 shrink-0 text-saffron" /><span>{ride.destination}</span>
        </div>
        {ride.notes && <p className="text-sm text-muted-foreground">{ride.notes}</p>}
      </div>
      <div className="relative border-t-2 border-dashed border-ink/40">
        <span aria-hidden className="absolute -left-[13px] -top-[13px] h-6 w-6 rounded-full border-2 border-ink bg-paper [clip-path:inset(0_0_0_50%)]" />
        <span aria-hidden className="absolute -right-[13px] -top-[13px] h-6 w-6 rounded-full border-2 border-ink bg-paper [clip-path:inset(0_50%_0_0)]" />
        <div className="flex flex-wrap items-center justify-between gap-3 p-5">
          <div className="space-y-1 text-sm">
            <p className="flex items-center gap-2"><Car className="h-4 w-4" />{ride.vehicle}</p>
            <p className="flex items-center gap-2"><Users className="h-4 w-4" />{ride.seats} seats</p>
          </div>
          <div className="text-right">
            <p className="font-display text-xl font-bold">{ride.price_inr != null ? `₹${ride.price_inr.toLocaleString("en-IN")}` : "Ask for price"}</p>
            <Button asChild size="sm" className="mt-2"><a href={wa(msg)} target="_blank" rel="noopener noreferrer">Book on WhatsApp</a></Button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default async function Home() {
  const { rides, reviews, stats, error } = await load();
  return (
    <main>
      <section className="bg-ink text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <p className="font-display text-xl font-extrabold">Shraddha <span className="text-saffron">Tours &amp; Travels</span></p>
          <a href={`tel:+91${PHONES[0]}`} className="flex items-center gap-2 text-sm font-semibold hover:text-saffron"><Phone className="h-4 w-4" />{PHONES[0]}</a>
        </div>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-12 md:grid-cols-[1.4fr_1fr] md:pt-20">
          <div>
            <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">Car on rent.<br />Every road in India.</h1>
            <p className="mt-6 max-w-xl text-lg text-white/80">Book a Maruti Suzuki Ertiga Tour M from Nallasopara (East). Our All India Permit means your trip does not stop at the state border.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><a href={wa("Hello Arpan, I want to rent a car.")} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-5 w-5" />Chat with Arpan</a></Button>
              <Button asChild size="lg" variant="light"><a href={`tel:+91${PHONES[0]}`}><Phone className="h-5 w-5" />Call now</a></Button>
            </div>
          </div>
          <HeroSlider />
        </div>
        <div className="road" aria-hidden />
      </section>

      <section className="bg-paper py-16" id="rides">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Rides on the road</h2>
          <p className="mt-2 text-muted-foreground">Current and upcoming trips. Tap Book on WhatsApp to ask about a seat or a date.</p>
          {error && <p role="alert" className="mt-6 border-2 border-signal bg-white p-4 text-sm font-medium text-signal">The database is not connected. Set DATABASE_URL in your environment.</p>}
          {rides.length === 0 && !error ? (
            <p className="mt-8 border-2 border-dashed border-ink/40 bg-white p-8 text-center">No rides are listed right now. <a className="font-semibold underline" href={wa("Hello Arpan, I want to book a ride.")}>Message Arpan</a> to plan your date.</p>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{rides.map((r) => <TicketCard key={r.id} ride={r} />)}</div>
          )}
        </div>
      </section>

      <section className="py-16" id="reviews">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.3fr]">
          <div className="lg:sticky lg:top-8 lg:self-start">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Rate your trip</h2>
            <div className="mb-6 mt-3 flex items-center gap-3">
              {stats.count > 0 ? (<><span className="font-display text-3xl font-extrabold">{stats.avg.toFixed(1)}</span><Stars value={stats.avg} className="h-5 w-5" /><span className="text-sm text-muted-foreground">{stats.count} review{stats.count > 1 ? "s" : ""}</span></>) : <span className="text-muted-foreground">Be the first to review.</span>}
            </div>
            <ReviewForm />
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold">What customers say</h3>
            {reviews.length === 0 ? <p className="mt-4 text-muted-foreground">No reviews yet.</p> : (
              <ul className="mt-4 divide-y-2 divide-muted">
                {reviews.map((r) => (
                  <li key={r.id} className="py-5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1"><span className="font-semibold">{r.name}</span><Stars value={r.rating} /><span className="text-sm text-muted-foreground">{r.date}</span></div>
                    <p className="mt-2 max-w-prose whitespace-pre-line">{r.comment}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <footer className="bg-ink text-white">
        <div className="road" aria-hidden />
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 md:grid-cols-2">
          <div>
            <p className="font-display text-2xl font-extrabold">Shraddha <span className="text-saffron">Tours &amp; Travels</span></p>
            <p className="mt-2 text-white/80">Car available on rent. All India Permit.</p>
          </div>
          <div className="space-y-2 text-sm">
            <p className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />Annadis, Santosh Bhuvan, Nallasopara (East), Dist. Palghar - 401209.</p>
            <p className="font-semibold">Arpan Gupta</p>
            {PHONES.map((p) => (<p key={p}><a className="flex items-center gap-2 hover:text-saffron" href={`https://wa.me/91${p}`} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4 text-saffron" />{p} (WhatsApp)</a></p>))}
          </div>
        </div>
      </footer>
    </main>
  );
}
