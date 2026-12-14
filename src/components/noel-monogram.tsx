import Image from "next/image";
import { cn } from "@/lib/utils";

type MarkProps = {
  className?: string;
  /** CSS pixel size for the crest mark */
  size?: number;
  decorative?: boolean;
};

/**
 * Real Noel crest mark cropped from public/logo.png (not a generic N).
 * Use for monogram accents in How it works.
 */
export function NoelMonogramMark({
  className,
  size = 40,
  decorative = false,
}: MarkProps) {
  return (
    <Image
      src="/monogram-crest.png"
      alt={decorative ? "" : "Noel International Language School"}
      width={256}
      height={256}
      aria-hidden={decorative || undefined}
      className={cn("object-contain", className)}
      style={{ width: size, height: size }}
    />
  );
}

/**
 * LV-style repeating field built from the real Noel crest
 * (public/monogram-pattern.png tiles upright + rotated logo crests).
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
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: "url(/monogram-pattern.png)",
          backgroundRepeat: "repeat",
          backgroundSize: "220px 220px",
        }}
      />
      {/* Soft vignette — watermark, not loud LV canvas */}
      <div className="absolute inset-0 bg-gradient-to-b from-apple-gray/75 via-apple-gray/35 to-apple-gray/90" />
    </div>
  );
}
