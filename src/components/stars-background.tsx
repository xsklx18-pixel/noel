import { cn } from "@/lib/utils";

const STARS = [
  { top: "12%", left: "8%", size: 2, delay: "0s" },
  { top: "18%", left: "22%", size: 1.5, delay: "0.4s" },
  { top: "8%", left: "48%", size: 2.5, delay: "1s" },
  { top: "28%", left: "72%", size: 1.5, delay: "0.2s" },
  { top: "14%", left: "88%", size: 2, delay: "1.4s" },
  { top: "42%", left: "12%", size: 1.5, delay: "0.8s" },
  { top: "38%", left: "36%", size: 2, delay: "1.8s" },
  { top: "48%", left: "58%", size: 1.5, delay: "0.6s" },
  { top: "35%", left: "82%", size: 2.5, delay: "1.2s" },
  { top: "58%", left: "18%", size: 1.5, delay: "2s" },
  { top: "62%", left: "44%", size: 2, delay: "0.3s" },
  { top: "68%", left: "76%", size: 1.5, delay: "1.6s" },
  { top: "22%", left: "62%", size: 1, delay: "0.9s" },
  { top: "52%", left: "92%", size: 2, delay: "1.1s" },
];

export function StarsBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {STARS.map((star, index) => (
        <span
          key={index}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  );
}
