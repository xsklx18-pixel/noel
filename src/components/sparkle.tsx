import { cn } from "@/lib/utils";

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn("inline-block h-4 w-4 text-gold-sparkle", className)}
      fill="currentColor"
    >
      <path d="M12 2.5 13.6 9.2 20 12l-6.4 2.8L12 21.5l-1.6-6.7L4 12l6.4-2.8L12 2.5Z" />
    </svg>
  );
}
