/**
 * Approved photos from our own installations (public/images/projects).
 * Used by the home "Recent work" gallery until content/projects.ts has
 * consented, captioned projects. Generic captions only: no client names
 * or locations (Security Promise #2), and never a whole camera layout,
 * signage or identifiable people.
 */
export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  /** Service slug (content/services.ts) this photo shows */
  service: string;
  /** Intrinsic size of the file, to reserve space and avoid layout shift */
  width: number;
  height: number;
  /** Optional crop focus, e.g. "50% 70%" */
  focus?: string;
};

export const gallery: GalleryImage[] = [
  {
    src: "/images/projects/starlink-power-supply.jpg",
    alt: "Starlink power supply and cabling",
    caption: "Starlink · Power and cabling",
    service: "starlink-networking",
    width: 480,
    height: 180,
  },
  {
    src: "/images/projects/starlink-bracket-detail.jpg",
    alt: "Base plate of a Starlink dish bracket bolted to a mast",
    caption: "Starlink · Mount bracket",
    service: "starlink-networking",
    width: 600,
    height: 450,
  },
  {
    src: "/images/projects/starlink-tower-mount.jpg",
    alt: "Two Starlink dishes mounted on a red and white steel mast",
    caption: "Starlink · Mast mount",
    service: "starlink-networking",
    width: 607,
    height: 1080,
    focus: "50% 40%",
  },
  {
    // Cropped copy: the original shows a person reflected in the mirror
    src: "/images/projects/starlink-router-closeup.jpg",
    alt: "Starlink router and power supply set up with tidy cabling",
    caption: "Starlink · Router setup",
    service: "starlink-networking",
    width: 607,
    height: 640,
  },
];
