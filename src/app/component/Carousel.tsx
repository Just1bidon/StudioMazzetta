"use client";

import { useState, useEffect, useCallback, useRef } from "react";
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
  const dialogRef = useRef<HTMLDivElement>(null);

  const goToNext = useCallback(() => {
    setIndex((prevIndex) => Math.min(prevIndex + 1, lastIndex));
  }, [lastIndex]);

  const goToPrev = useCallback(() => {
    setIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  }, []);

  // À l'ouverture, le focus passe dans la galerie ; à la fermeture, il revient
  // sur la vignette qui l'a ouverte.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    return () => previouslyFocused?.focus({ preventScroll: true });
  }, []);

  // Si la flèche qui avait le focus disparaît (première ou dernière photo),
  // le focus revient sur la galerie au lieu de partir sur la page.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.contains(document.activeElement)) {
      dialog.focus({ preventScroll: true });
    }
  }, [index]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        goToNext();
      } else if (event.key === "ArrowLeft") {
        goToPrev();
      } else if (event.key === "Escape") {
        closeCarousel();
      } else if (event.key === "Tab" && dialogRef.current) {
        // Garde la tabulation à l'intérieur de la galerie.
        const buttons = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>("button")
        );
        if (buttons.length === 0) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        const active = document.activeElement;
        const outside =
          !active ||
          active === dialogRef.current ||
          !dialogRef.current.contains(active);
        if (event.shiftKey && (active === first || outside)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (active === last || outside)) {
          event.preventDefault();
          first.focus();
        }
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
      ref={dialogRef}
      tabIndex={-1}
      className="fixed inset-0 bg-white bg-opacity-80 backdrop-blur-md flex justify-center items-center z-50 outline-none"
      role="dialog"
      aria-modal="true"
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
            sizes="(min-width: 1280px) 1024px, 80vw"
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
