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
    <div className={cn("mx-auto max-w-[820px] px-2 text-center", className)}>
      <h2 className={cn("headline", light ? "text-white" : "text-apple-black")}>
        {title}
      </h2>
      {subtitle ? (
        <p className={cn("subhead", light && "subhead-on-dark")}>{subtitle}</p>
      ) : null}
    </div>
  );
}
