import type { GalleryImage } from "@/components/gallery/GalleryClient";

// Static gallery content (Sanity CMS is paused - see paused-sanity/README.md).
// Add images to /public and list them here.
export const galleryImages: GalleryImage[] = [
  {
    _id: "pic",
    title: "Snowy peak",
    heading: "Snowy peak",
    description: "A snow-covered peak under a clear winter sky.",
    src: "/pic.webp",
    alt: "Snow-covered mountain peak under a clear blue sky",
    order: 1,
    featured: false,
  },
  {
    _id: "picb",
    title: "Highland scene",
    heading: "Highland scene",
    description: "Cioch outdoor clothing is made for days like this.",
    src: "/picb.webp",
    alt: "Highland mountain scene",
    order: 2,
    featured: false,
  },
  {
    _id: "picc",
    title: "Winter ridge walking",
    heading: "Winter ridge walking",
    description: "Making our way along a narrow snowy ridge in the Highlands.",
    src: "/picc.webp",
    alt: "Walker in a red hat on a snowy mountain ridge",
    order: 3,
    featured: false,
  },
  {
    _id: "picd",
    title: "Snowy summits",
    heading: "Snowy summits",
    description: "Snow-dusted summits rising above the clouds.",
    src: "/picd.webp",
    alt: "Snowy mountain summits with cloud and blue sky",
    order: 4,
    featured: false,
  },
];
