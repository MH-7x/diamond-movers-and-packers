import Image from "next/image";
import { imageExists } from "@/lib/images";

type Props = {
  /** File name inside public/images, exactly as in _images-master-list.md. */
  src: string;
  alt: string;
  /** "3/2" | "4/3" | "1.91/1" | "3/1" */
  ratio: string;
  /** Hero images only. */
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** Fill a positioned parent behind hero text instead of reserving the ratio. */
  backdrop?: boolean;
};

export function SiteImage({
  src,
  alt,
  ratio,
  priority = false,
  sizes = "(min-width: 64rem) 52rem, 100vw",
  className = "",
  backdrop = false,
}: Props) {
  const frame = backdrop ? "absolute inset-0" : "relative w-full";
  const style = backdrop ? undefined : { aspectRatio: ratio };

  if (!imageExists(src)) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={style}
        className={`${frame} flex overflow-hidden rounded-card border border-dashed border-line bg-soft text-[13px] text-muted ${
          backdrop ? "items-start justify-end p-1 text-right" : "items-center justify-center p-3 text-center"
        } ${className}`}
      >
        <span className="break-all">
          {src}
          <br />
          {ratio}
        </span>
      </div>
    );
  }

  return (
    <div style={style} className={`${frame} overflow-hidden rounded-card ${className}`}>
      <Image
        src={`/images/${src}`}
        alt={alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        className="object-cover"
      />
    </div>
  );
}
