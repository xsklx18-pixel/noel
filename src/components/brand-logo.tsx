import Image from "next/image";
import { cn } from "@/lib/utils";

const ALT = "Noel International Language School";

type BrandLogoProps = {
  className?: string;
  /** CSS pixel size (square) */
  size?: number;
  priority?: boolean;
};

export function BrandLogo({ className, size = 40, priority = false }: BrandLogoProps) {
  return (
    <Image
      src="/logo.png"
      alt={ALT}
      width={512}
      height={512}
      priority={priority}
      sizes={`${size}px`}
      className={cn("object-contain", className)}
      style={{ width: size, height: size }}
    />
  );
}
