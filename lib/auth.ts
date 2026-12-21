import { createHash, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const hash = (v: string) => createHash("sha256").update(`${v}:shraddha-admin`).digest("hex");
export const adminToken = () => hash(process.env.ADMIN_PASSWORD ?? "");
function safeEq(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
export function passwordMatches(input: string) {
  return !!process.env.ADMIN_PASSWORD && safeEq(hash(input), adminToken());
}
export async function isAdmin() {
  if (!process.env.ADMIN_PASSWORD) return false;
  const c = (await cookies()).get("admin")?.value;
  return !!c && safeEq(c, adminToken());
}
