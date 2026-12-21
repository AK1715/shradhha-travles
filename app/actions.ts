"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { adminToken, isAdmin, passwordMatches } from "@/lib/auth";

export type FormState = { ok: boolean; message: string };
const text = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();

export async function addReview(_: FormState, fd: FormData): Promise<FormState> {
  const name = text(fd, "name"), comment = text(fd, "comment"), rating = Number(fd.get("rating"));
  if (name.length < 2 || name.length > 60) return { ok: false, message: "Enter your name (2 to 60 characters)." };
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return { ok: false, message: "Tap a star to rate your trip." };
  if (comment.length < 5 || comment.length > 500) return { ok: false, message: "Write 5 to 500 characters about your trip." };
  try {
    const sql = await db();
    await sql`INSERT INTO reviews (name, rating, comment) VALUES (${name}, ${rating}, ${comment})`;
  } catch (e) {
    console.error(e);
    return { ok: false, message: "Could not save your review. Please try again." };
  }
  revalidatePath("/");
  return { ok: true, message: "Thank you. Your review is now on the page." };
}

export async function login(_: FormState, fd: FormData): Promise<FormState> {
  if (!process.env.ADMIN_PASSWORD) return { ok: false, message: "ADMIN_PASSWORD is not set on the server." };
  if (!passwordMatches(String(fd.get("password") ?? ""))) return { ok: false, message: "Wrong password." };
  (await cookies()).set("admin", adminToken(), {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/admin", maxAge: 60 * 60 * 24 * 7,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).set("admin", "", { path: "/admin", maxAge: 0 });
  redirect("/admin");
}

export async function addRide(_: FormState, fd: FormData): Promise<FormState> {
  if (!(await isAdmin())) return { ok: false, message: "Please sign in again." };
  const pickup = text(fd, "pickup"), destination = text(fd, "destination"), date = text(fd, "ride_date");
  const time = text(fd, "ride_time") || null, vehicle = text(fd, "vehicle") || "Maruti Suzuki Ertiga Tour M";
  const notes = text(fd, "notes") || null, status = text(fd, "status");
  const seats = Number(fd.get("seats") || 6), priceRaw = text(fd, "price_inr");
  const price = priceRaw === "" ? null : Number(priceRaw);
  if (!pickup || !destination) return { ok: false, message: "Enter both pickup and destination." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return { ok: false, message: "Choose a ride date." };
  if (!["ongoing", "upcoming", "completed"].includes(status)) return { ok: false, message: "Choose a status." };
  if (!Number.isInteger(seats) || seats < 1 || seats > 12) return { ok: false, message: "Seats must be 1 to 12." };
  if (price !== null && (!Number.isInteger(price) || price < 0)) return { ok: false, message: "Price must be a whole number." };
  try {
    const sql = await db();
    await sql`INSERT INTO rides (pickup, destination, ride_date, ride_time, vehicle, seats, price_inr, notes, status)
              VALUES (${pickup}, ${destination}, ${date}, ${time}, ${vehicle}, ${seats}, ${price}, ${notes}, ${status})`;
  } catch (e) {
    console.error(e);
    return { ok: false, message: "Could not save the ride. Check the date and try again." };
  }
  revalidatePath("/"); revalidatePath("/admin");
  return { ok: true, message: "Ride added." };
}

async function guard() { if (!(await isAdmin())) throw new Error("Unauthorized"); }

export async function setRideStatus(fd: FormData): Promise<void> {
  await guard();
  const id = Number(fd.get("id")), status = text(fd, "status");
  if (!Number.isInteger(id) || !["ongoing", "upcoming", "completed"].includes(status)) return;
  const sql = await db();
  await sql`UPDATE rides SET status = ${status} WHERE id = ${id}`;
  revalidatePath("/"); revalidatePath("/admin");
}
export async function deleteRide(fd: FormData): Promise<void> {
  await guard();
  const id = Number(fd.get("id"));
  if (!Number.isInteger(id)) return;
  const sql = await db();
  await sql`DELETE FROM rides WHERE id = ${id}`;
  revalidatePath("/"); revalidatePath("/admin");
}
export async function deleteReview(fd: FormData): Promise<void> {
  await guard();
  const id = Number(fd.get("id"));
  if (!Number.isInteger(id)) return;
  const sql = await db();
  await sql`DELETE FROM reviews WHERE id = ${id}`;
  revalidatePath("/"); revalidatePath("/admin");
}
