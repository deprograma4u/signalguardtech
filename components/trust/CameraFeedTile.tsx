"use client";

import Image from "next/image";
import { formatDvrTime, useClock } from "@/lib/use-clock";
import { cx } from "@/lib/cx";

/**
 * A real install photo styled as a live camera feed: CAM label, ● REC dot,
 * Ghana-time timestamp (HH:MM, ticks each minute), viewfinder corners and a one-off scan line.
 */
export function CameraFeedTile({
  src,
  alt,
  cam,
  label,
  imageClassName,
  sizes = "(min-width: 1024px) 280px, 50vw",
  load = "lazy",
  scan = true,
  className,
}: {
  src: string;
  alt: string;
  /** e.g. "CAM 01" */
  cam: string;
  /** e.g. "Office · Reception" */
  label: string;
  /** Crop tuning for this photo, e.g. "scale-110 object-[50%_40%]" */
  imageClassName?: string;
  sizes?: string;
  /**
   * "high": above the fold and a likely LCP element (eager + fetchPriority high).
   * "eager": above the fold, normal priority. "lazy": default.
   * (Next 16 deprecated `priority`; docs recommend loading/fetchPriority.)
   */
  load?: "high" | "eager" | "lazy";
  scan?: boolean;
  className?: string;
}) {
  const now = useClock();

  return (
    <figure
      className={cx(
        "relative aspect-video overflow-hidden rounded-xl bg-ink-950 ring-1 ring-white/10",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading={load === "lazy" ? "lazy" : "eager"}
        fetchPriority={load === "high" ? "high" : undefined}
        className={cx("object-cover saturate-[0.8]", imageClassName)}
      />
      {/* Cool blue grade so photos from different jobs feel consistent */}
      <div aria-hidden className="absolute inset-0 bg-blue-700/25 mix-blend-soft-light" />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/60"
      />

      {scan && (
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 hidden h-1/6 bg-gradient-to-b from-transparent via-cyan-400/25 to-transparent motion-safe:block motion-safe:animate-scan"
        />
      )}

      {/* Viewfinder corners */}
      <div aria-hidden className="absolute inset-2">
        <span className="absolute top-0 left-0 size-3 border-t border-l border-white/50" />
        <span className="absolute top-0 right-0 size-3 border-t border-r border-white/50" />
        <span className="absolute bottom-0 left-0 size-3 border-b border-l border-white/50" />
        <span className="absolute right-0 bottom-0 size-3 border-r border-b border-white/50" />
      </div>

      <figcaption className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-2.5 font-mono text-[10px] leading-tight tracking-wider text-white uppercase sm:text-[11px]">
        <span className="min-w-0 truncate drop-shadow">
          <span className="font-semibold">{cam}</span>
          {/* Tiles are ~150px wide on phones: show the label from sm up */}
          <span className="hidden text-white/75 sm:inline"> · {label}</span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 rounded bg-black/40 px-1.5 py-0.5 text-red-300">
          <span aria-hidden className="size-1.5 rounded-full bg-red-500 motion-safe:animate-rec" />
          REC
        </span>
      </figcaption>

      <time
        aria-hidden
        className="absolute bottom-2.5 left-2.5 font-mono text-[10px] tracking-wider text-white/85 tabular-nums drop-shadow sm:text-[11px]"
      >
        {now === null ? "--/--/---- --:--" : formatDvrTime(now)}
      </time>
    </figure>
  );
}
