import { db, type Ride } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { LoginForm, RideForm } from "@/components/admin-forms";
import { Button } from "@/components/ui/button";
import { Stars } from "@/components/stars";
import { deleteReview, deleteRide, logout, setRideStatus } from "@/app/actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin | Shraddha Tours & Travels", robots: { index: false } };

const LABEL: Record<Ride["status"], string> = { ongoing: "On the road now", upcoming: "Upcoming", completed: "Completed" };

export default async function Admin() {
  if (!(await isAdmin())) {
    return (
      <main className="mx-auto max-w-sm px-5 py-20">
        <h1 className="mb-6 font-display text-3xl font-extrabold">Admin sign in</h1>
        <LoginForm />
      </main>
    );
  }
  const sql = await db();
  const rides = (await sql`SELECT id, pickup, destination, to_char(ride_date, 'YYYY-MM-DD') AS ride_date, ride_time, status
    FROM rides ORDER BY ride_date DESC, id DESC LIMIT 100`) as unknown as Ride[];
  const reviews = (await sql`SELECT id, name, rating, comment FROM reviews ORDER BY created_at DESC LIMIT 50`) as unknown as { id: number; name: string; rating: number; comment: string }[];

  return (
    <main className="mx-auto max-w-4xl space-y-12 px-5 py-12">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-extrabold">Manage rides and reviews</h1>
        <form action={logout}><Button variant="outline" size="sm" type="submit">Sign out</Button></form>
      </div>

      <section><h2 className="mb-4 font-display text-xl font-bold">Add a ride</h2><RideForm /></section>

      <section>
        <h2 className="mb-4 font-display text-xl font-bold">All rides</h2>
        {rides.length === 0 ? <p className="text-muted-foreground">No rides yet. Add your first ride above.</p> : (
          <ul className="divide-y-2 divide-muted">
            {rides.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div><p className="font-semibold">{r.pickup} to {r.destination}</p><p className="text-sm text-muted-foreground">{r.ride_date} · {LABEL[r.status]}</p></div>
                <div className="flex flex-wrap gap-2">
                  {(["ongoing", "upcoming", "completed"] as const).filter((s) => s !== r.status).map((s) => (
                    <form key={s} action={setRideStatus}><input type="hidden" name="id" value={r.id} /><input type="hidden" name="status" value={s} /><Button size="sm" variant="outline" type="submit">Mark {LABEL[s].toLowerCase()}</Button></form>
                  ))}
                  <form action={deleteRide}><input type="hidden" name="id" value={r.id} /><Button size="sm" variant="destructive" type="submit">Delete</Button></form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="mb-4 font-display text-xl font-bold">Reviews</h2>
        {reviews.length === 0 ? <p className="text-muted-foreground">No reviews yet.</p> : (
          <ul className="divide-y-2 divide-muted">
            {reviews.map((r) => (
              <li key={r.id} className="flex items-start justify-between gap-4 py-4">
                <div><p className="flex items-center gap-3 font-semibold">{r.name}<Stars value={r.rating} /></p><p className="mt-1 text-sm">{r.comment}</p></div>
                <form action={deleteReview}><input type="hidden" name="id" value={r.id} /><Button size="sm" variant="destructive" type="submit">Delete</Button></form>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
