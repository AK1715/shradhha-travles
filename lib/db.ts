import { neon } from "@neondatabase/serverless";

export type Ride = {
  id: number; pickup: string; destination: string; ride_date: string; ride_time: string | null;
  vehicle: string; seats: number; price_inr: number | null; notes: string | null;
  status: "ongoing" | "upcoming" | "completed";
};
export type Review = { id: number; name: string; rating: number; comment: string; date: string };

let ready: Promise<void> | null = null;

/** Returns a Neon SQL client. Creates the tables on first use. */
export async function db() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  const sql = neon(url);
  if (!ready) {
    ready = (async () => {
      await sql`CREATE TABLE IF NOT EXISTS rides (
        id SERIAL PRIMARY KEY, pickup TEXT NOT NULL, destination TEXT NOT NULL,
        ride_date DATE NOT NULL, ride_time TEXT, vehicle TEXT NOT NULL DEFAULT 'Maruti Suzuki Ertiga Tour M',
        seats INT NOT NULL DEFAULT 6, price_inr INT, notes TEXT,
        status TEXT NOT NULL DEFAULT 'upcoming' CHECK (status IN ('ongoing','upcoming','completed')),
        created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
      await sql`CREATE TABLE IF NOT EXISTS reviews (
        id SERIAL PRIMARY KEY, name TEXT NOT NULL,
        rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5), comment TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
    })().catch((e) => { ready = null; throw e; });
  }
  await ready;
  return sql;
}
