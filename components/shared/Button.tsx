import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export default function Button({
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-medium",
        "bg-[var(--brand)] text-ink-900 hover:opacity-90 transition-shadow shadow-soft",
        "focus:outline-none focus:ring-2 focus:ring-[var(--brand)]/40",
        className
      )}
      {...props}
    />
  );
}
