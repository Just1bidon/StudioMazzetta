"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

type CarouselProps = {
  photos: string[];
  currentIndex: number;
  closeCarousel: () => void;
};

export default function Carousel({
  photos,
  currentIndex,
  closeCarousel,
}: CarouselProps) {
  const [index, setIndex] = useState(currentIndex);
  const lastIndex = photos.length - 1;

  const goToNext = useCallback(() => {
    setIndex((prevIndex) => Math.min(prevIndex + 1, lastIndex));
  }, [lastIndex]);

  const goToPrev = useCallback(() => {
    setIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        goToNext();
      } else if (event.key === "ArrowLeft") {
        goToPrev();
      } else if (event.key === "Escape") {
        closeCarousel();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeCarousel, goToNext, goToPrev]);

  if (!photos || photos.length === 0) {
    return <div>Aucune image disponible.</div>;
  }

  return (
    <div
      className="fixed inset-0 bg-white bg-opacity-80 backdrop-blur-md flex justify-center items-center z-50"
      role="dialog"
      aria-label="Galerie de photos"
    >
      {/* Croix pour fermer */}
      <button
        className="absolute top-4 left-4 text-2xl text-black hover:bg-blue-900 hover:text-white p-3 rounded-full transition-all duration-200"
        onClick={closeCarousel}
        aria-label="Fermer la galerie"
      >
        &times;
      </button>

      {/* Image actuelle avec utilisation de la balise Image de Next.js */}
      <div className="relative w-4/5 h-[70vh] max-w-5xl flex justify-center items-center">
        <div className="relative w-full h-full">
          <Image
            src={photos[index]}
            alt={`Photo ${index + 1}`}
            fill
            sizes="100vw"
            style={{ objectFit: "contain" }}
            className="rounded-lg"
          />
        </div>
      </div>

      {/* Flèche gauche - visible seulement si on n'est pas à la première image */}
      {index > 0 && (
        <button
          className="absolute left-20 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-4 rounded-full hover:bg-blue-900 transition-colors duration-200"
          onClick={goToPrev}
          aria-label="Photo précédente"
        >
          &#8592;
        </button>
      )}

      {/* Flèche droite - visible seulement si on n'est pas à la dernière image */}
      {index < photos.length - 1 && (
        <button
          className="absolute right-20 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-4 rounded-full hover:bg-blue-900 transition-colors duration-200"
          onClick={goToNext}
          aria-label="Photo suivante"
        >
          &#8594;
        </button>
      )}
    </div>
  );
}
