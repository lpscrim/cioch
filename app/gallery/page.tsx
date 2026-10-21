import type { Metadata } from "next";
import GalleryClient from "@/components/gallery/GalleryClient";
import { galleryImages as images } from "@/lib/galleryImages";

export const metadata: Metadata = {
  title: "Gallery | Cioch Outdoor Clothing",
  description: "Browse photos of Cioch handmade outdoor clothing in action across the Scottish Highlands and beyond.",
};

export default function GalleryPage() {
  if (images.length === 0) {
    return (
      <div className="min-h-[100vh] flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold text-secondary sm:text-4xl text-center mt-6 mb-6">
          Gallery
        </h2>
        <p className="text-text-secondary">No images found in gallery.</p>
      </div>
    );
  }

  return (
    <div className="min-h-[100vh] flex flex-col">
      <h2 className="text-3xl font-bold text-secondary sm:text-4xl text-center mt-6 mb-8">
        Gallery
      </h2>
      <GalleryClient images={images} />
    </div>
  );
}
