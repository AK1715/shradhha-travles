"use client";
import { useActionState, useState } from "react";
import { Star } from "lucide-react";
import { addReview, type FormState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

function StarInput() {
  const [value, setValue] = useState(0);
  const [hover, setHover] = useState(0);
  return (
    <div role="radiogroup" aria-label="Your rating" className="flex gap-1" onMouseLeave={() => setHover(0)}>
      <input type="hidden" name="rating" value={value} />
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" role="radio" aria-checked={value === n} aria-label={`${n} star${n > 1 ? "s" : ""}`}
          onClick={() => setValue(n)} onMouseEnter={() => setHover(n)}
          className="rounded p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Star className={cn("h-9 w-9 transition-colors", n <= (hover || value) ? "fill-saffron text-saffron" : "text-ink/30")} />
        </button>
      ))}
    </div>
  );
}

export function ReviewForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(addReview, { ok: false, message: "" });
  if (state.ok) return <p role="status" className="border-2 border-ink bg-white p-5 font-medium">{state.message}</p>;
  return (
    <form action={action} className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="name" className="text-sm font-semibold">Your name</label>
        <Input id="name" name="name" maxLength={60} autoComplete="name" required />
      </div>
      <div className="space-y-1.5">
        <span className="text-sm font-semibold">Your rating</span>
        <StarInput />
      </div>
      <div className="space-y-1.5">
        <label htmlFor="comment" className="text-sm font-semibold">How was your trip?</label>
        <Textarea id="comment" name="comment" maxLength={500} required />
      </div>
      {state.message && <p role="alert" className="text-sm font-medium text-signal">{state.message}</p>}
      <Button type="submit" disabled={pending}>{pending ? "Posting review" : "Post review"}</Button>
    </form>
  );
}
