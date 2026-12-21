"use client";
import { useActionState } from "react";
import { addRide, login, type FormState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const empty: FormState = { ok: false, message: "" };

export function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(login, empty);
  return (
    <form action={action} className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="password" className="text-sm font-semibold">Admin password</label>
        <Input id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      {state.message && <p role="alert" className="text-sm font-medium text-signal">{state.message}</p>}
      <Button type="submit" disabled={pending}>{pending ? "Signing in" : "Sign in"}</Button>
    </form>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (<div className="space-y-1.5"><label htmlFor={id} className="text-sm font-semibold">{label}</label>{children}</div>);
}

export function RideForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(addRide, empty);
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <Field id="pickup" label="Pickup"><Input id="pickup" name="pickup" defaultValue="Nallasopara (East)" required /></Field>
      <Field id="destination" label="Destination"><Input id="destination" name="destination" required /></Field>
      <Field id="ride_date" label="Date"><Input id="ride_date" name="ride_date" type="date" required /></Field>
      <Field id="ride_time" label="Time (optional)"><Input id="ride_time" name="ride_time" type="time" /></Field>
      <Field id="vehicle" label="Vehicle"><Input id="vehicle" name="vehicle" defaultValue="Maruti Suzuki Ertiga Tour M" /></Field>
      <Field id="seats" label="Seats"><Input id="seats" name="seats" type="number" min={1} max={12} defaultValue={6} /></Field>
      <Field id="price_inr" label="Price in ₹ (optional)"><Input id="price_inr" name="price_inr" type="number" min={0} /></Field>
      <Field id="status" label="Status">
        <select id="status" name="status" defaultValue="upcoming" className="h-11 w-full rounded-md border-2 border-input bg-white px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <option value="upcoming">Upcoming</option>
          <option value="ongoing">On the road now</option>
          <option value="completed">Completed (hidden)</option>
        </select>
      </Field>
      <div className="sm:col-span-2"><Field id="notes" label="Notes (optional)"><Textarea id="notes" name="notes" maxLength={300} /></Field></div>
      <div className="flex items-center gap-4 sm:col-span-2">
        <Button type="submit" disabled={pending}>{pending ? "Adding ride" : "Add ride"}</Button>
        {state.message && <p role={state.ok ? "status" : "alert"} className={state.ok ? "text-sm font-medium" : "text-sm font-medium text-signal"}>{state.message}</p>}
      </div>
    </form>
  );
}
