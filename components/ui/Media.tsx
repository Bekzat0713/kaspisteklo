import Image from "next/image";
import type { MediaImage } from "@/config/media";
import { cn } from "@/lib/cn";
import { ReededGlass } from "./ReededGlass";

type Props = {
  image: MediaImage;
  sizes: string;
  /** Sizing/aspect of the frame — the image always covers it. */
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  /** Reeded-glass reveal + hover lens (the brand's fluted glass). Default on. */
  reeded?: boolean;
};

/**
 * Photograph in a fixed frame: `object-fit: cover`, optional focal point,
 * stone background while loading (no layout shift — the frame sets the size).
 * Pair with a `group` ancestor for the hover zoom.
 */
export function Media({ image, sizes, className, imageClassName, priority, reeded = true }: Props) {
  return (
    <div className={cn("relative overflow-hidden bg-stone", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={80}
        style={image.position ? { objectPosition: image.position } : undefined}
        className={cn(
          "object-cover transition-transform duration-[1.6s] ease-architect group-hover:scale-[1.04] motion-reduce:transition-none",
          imageClassName,
        )}
      />
      {reeded && <ReededGlass />}
    </div>
  );
}
