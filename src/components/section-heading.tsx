import { Sparkle } from "@/components/sparkle";
import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  subtitle,
  light = false,
  className,
}: {
  title: string;
  subtitle?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-2xl text-center", className)}>
      <h2
        className={cn(
          "text-3xl font-semibold md:text-4xl",
          light ? "text-cream" : "text-midnight"
        )}
      >
        <Sparkle className="mr-2 -translate-y-1" />
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "mt-3 text-base leading-relaxed md:text-lg",
            light ? "text-cream/80" : "text-midnight/70"
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
