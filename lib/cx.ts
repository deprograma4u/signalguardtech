/**
 * Tiny class joiner for CLIENT components. `cn` (lib/utils) runs
 * tailwind-merge, which adds ~10 KB to the browser bundle and builds its
 * config during hydration. Client components never pass conflicting classes,
 * so plain joining is enough. Server components can keep using `cn`.
 */
export function cx(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
