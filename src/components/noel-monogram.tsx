import { cn } from "@/lib/utils";

/**
 * Dense LV-bag-style all-over canvas printed from the real Noel crest
 * (public/monogram-pattern.png — small upright/rotated crests in a brick grid).
 * Subtle watermark; no lined-up logo row.
 */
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
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage: "url(/monogram-pattern.png)",
          backgroundRepeat: "repeat",
          /* Small tile size = dense bag-print scale */
          backgroundSize: "148px 148px",
        }}
      />
      {/* Light wash so type stays Apple-clean on top */}
      <div className="absolute inset-0 bg-apple-gray/55" />
    </div>
  );
}
