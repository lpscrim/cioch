"use client";

import React, { useState } from "react";
import Image from "next/image";
import ImageViewer from "@/components/gallery/ImageViewer";

export interface GalleryImage {
  _id: string;
  title: string;
  heading: string;
  description: string;
  src: string;
  alt: string;
  order: number;
  featured: boolean;
}

export default function GalleryClient({ images }: { images: GalleryImage[] }) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage>(images[0]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleOnClicked = (image: GalleryImage, index: number) => {
    setSelectedImage(image);
    setCurrentImageIndex(index);
  };

  const handleNextImage = () => {
    const nextIndex =
      currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1;
    setSelectedImage(images[nextIndex]);
    setCurrentImageIndex(nextIndex);
  };

  const handlePreviousImage = () => {
    const prevIndex =
      currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1;
    setSelectedImage(images[prevIndex]);
    setCurrentImageIndex(prevIndex);
  };

  return (
    <>
      <ImageViewer
        selectedImage={selectedImage.src}
        onNext={handleNextImage}
        onPrev={handlePreviousImage}
        heading={selectedImage.heading}
        blog={selectedImage.description}
      />

      <div className="flex flex-row flex-wrap gap-3 justify-center px-2 md:px-0">
        {images.map((image, index) => (
          <button
            key={image._id}
            onClick={() => handleOnClicked(image, index)}
            className="border-1 border-solid border-secondary w-40 cursor-pointer hover:border-accent transition-colors rounded-md overflow-hidden p-0 bg-transparent"
            aria-label={image.alt}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={200}
              height={150}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </>
  );
}
