/**
 * Approved photos from our own installations (public/images/projects).
 * Used by the home "Recent work" gallery until content/projects.ts has
 * consented, captioned projects. Generic captions only: no client names
 * or locations (Security Promise #2).
 */
export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  /** Intrinsic size of the file, to reserve space and avoid layout shift */
  width: number;
  height: number;
  /** Optional crop focus, e.g. "50% 70%" */
  focus?: string;
};

export const gallery: GalleryImage[] = [
  {
    src: "/images/projects/cctv-16-camera-site.jpg",
    alt: "Recorder screen showing 16 live camera views from a multi-building site we installed",
    caption: "16-camera CCTV system",
    width: 1080,
    height: 810,
  },
  {
    src: "/images/projects/cctv-office-reception.jpg",
    alt: "CCTV camera view covering an office reception desk",
    caption: "CCTV · Office reception",
    width: 1080,
    height: 810,
  },
  {
    src: "/images/projects/cctv-residence-kitchen.jpg",
    alt: "CCTV camera view covering a residential kitchen",
    caption: "CCTV · Residence",
    width: 1080,
    height: 810,
  },
  {
    src: "/images/projects/starlink-tower-mount.jpg",
    alt: "Two Starlink dishes mounted on a red and white steel mast",
    caption: "Starlink · Mast mount",
    width: 607,
    height: 1080,
    focus: "50% 40%",
  },
  {
    src: "/images/projects/starlink-router-setup.jpg",
    alt: "Starlink router and power supply set up with tidy cabling",
    caption: "Starlink · Router setup",
    width: 607,
    height: 1080,
    focus: "50% 75%",
  },
];
