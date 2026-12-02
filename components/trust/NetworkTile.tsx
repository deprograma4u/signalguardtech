import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * A photo of network equipment with a status label, e.g. "● NET 01 · Online".
 * Deliberately not styled like a camera: no REC dot, timestamp, scan line or
 * viewfinder. Use CameraFeedTile for real camera photos.
 */
export function NetworkTile({
  src,
  alt,
  id,
  label,
  status,
  imageClassName,
  sizes = "(min-width: 1024px) 280px, 50vw",
  load = "lazy",
  className,
}: {
  src: string;
  alt: string;
  /** e.g. "NET 01" */
  id: string;
  /** Equipment shown, e.g. "Router" */
  label: string;
  /** Status word that is true of this item, e.g. "Online", "Powered", "Installed" */
  status: string;
  imageClassName?: string;
  sizes?: string;
  /** "high": above the fold and a likely LCP element */
  load?: "high" | "lazy";
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "relative aspect-video overflow-hidden rounded-xl bg-ink-950 ring-1 ring-white/10",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading={load === "high" ? "eager" : "lazy"}
        fetchPriority={load === "high" ? "high" : undefined}
        className={cn("object-cover saturate-[0.8]", imageClassName)}
      />
      <div aria-hidden className="absolute inset-0 bg-blue-700/25 mix-blend-soft-light" />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/60"
      />
      <figcaption className="absolute inset-0 flex flex-col items-start justify-between p-2 font-mono text-[10px] leading-tight tracking-normal text-white uppercase sm:text-[11px] sm:tracking-wider">
        <span className="inline-flex max-w-full items-center gap-1.5 rounded bg-black/60 px-1.5 py-1">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-green-500" />
          <span className="min-w-0 truncate">
            <span className="font-semibold">{id}</span> · {status}
          </span>
        </span>
        <span className="text-white/85 drop-shadow">{label}</span>
      </figcaption>
    </figure>
  );
}
