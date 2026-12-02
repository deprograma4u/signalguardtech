import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export type PhotoTile = {
  key: string;
  src: string;
  alt: string;
  caption: string;
  focus?: string;
};

/**
 * 5 tiles: big tile + 4 small fills a 4×2 grid on desktop.
 * Any other count: equal tiles (2 columns on mobile, 4 on desktop).
 */
export function PhotoGrid({ tiles }: { tiles: PhotoTile[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {tiles.map((t, i) => {
        const big = tiles.length === 5 && i === 0;
        return (
          <li key={t.key} className={cn(big && "col-span-2 lg:row-span-2")}>
            <Reveal delay={big ? 0 : 60 * i} className="h-full">
              <figure
                className={cn(
                  "group relative h-full overflow-hidden rounded-[var(--radius-tile)] bg-navy-950 ring-1 ring-navy-900/10",
                  big ? "aspect-[4/3] lg:aspect-auto" : "aspect-[4/3]",
                )}
              >
                <Image
                  src={t.src}
                  alt={t.alt}
                  fill
                  sizes={
                    big
                      ? "(min-width: 1024px) 600px, 100vw"
                      : "(min-width: 1024px) 300px, 50vw"
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                  style={t.focus ? { objectPosition: t.focus } : undefined}
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 to-transparent p-3 pt-10 text-xs font-medium text-white sm:text-sm">
                  {t.caption}
                </figcaption>
              </figure>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
