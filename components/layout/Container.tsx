import { cn } from "@/lib/utils";

/** Horizontal page gutter + max width. Matches the Navbar/Footer width. */
export function Container({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "narrow" }) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        size === "default" ? "max-w-7xl" : "max-w-3xl",
        className,
      )}
      {...props}
    />
  );
}
