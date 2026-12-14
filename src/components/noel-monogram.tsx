import { cn } from "@/lib/utils";

type MarkProps = {
  className?: string;
  /** Accessible name; omit or set decorative for purely ornamental uses */
  title?: string;
  decorative?: boolean;
};

/** Single Noel N monogram mark (not the full crest). */
export function NoelMonogramMark({
  className,
  title = "Noel monogram",
  decorative = false,
}: MarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("text-apple-black", className)}
      role={decorative ? "presentation" : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : title}
    >
      {!decorative ? <title>{title}</title> : null}
      <path
        fill="currentColor"
        d="M14.5 10.2c1.1-.9 2.7-.7 3.5.5l18.2 27.1V12.8c0-1.4 1.1-2.5 2.5-2.5s2.5 1.1 2.5 2.5v38.4c0 1.1-.7 2.1-1.8 2.4-.3.1-.7.1-1 0-1-.3-1.6-1.2-1.6-2.2V27.2L19.5 53.8c-.6 1-1.8 1.4-2.9 1-.4-.2-.8-.5-1-.9-.5-.9-.3-2 .5-2.6l18-26.2H18.2c-1.4 0-2.5-1.1-2.5-2.5V12.7c0-.9.4-1.8 1.2-2.3l-.4-.2z"
      />
      <circle cx="33.5" cy="30.5" r="1.4" fill="currentColor" />
      <circle cx="36.2" cy="27.2" r="1.05" fill="currentColor" opacity="0.85" />
      <circle cx="30.8" cy="33.8" r="1.05" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

/** Soft LV-style repeating N monogram field for section backgrounds. */
export function NoelMonogramField({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url(/monogram-pattern.svg)",
          backgroundRepeat: "repeat",
          backgroundSize: "152px 152px",
        }}
      />
      {/* Keep pattern as a soft watermark — Apple-clean, not loud canvas */}
      <div className="absolute inset-0 bg-gradient-to-b from-apple-gray/70 via-transparent to-apple-gray/85" />
    </div>
  );
}
