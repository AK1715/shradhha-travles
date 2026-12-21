import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
export function Stars({ value, className }: { value: number; className?: string }) {
  const full = Math.round(value);
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden className={cn("h-4 w-4", n <= full ? "fill-saffron text-saffron" : "text-ink/25", className)} />
      ))}
    </span>
  );
}
