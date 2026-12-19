"use client";

import { useCallback, useState, type KeyboardEvent, type ReactNode } from "react";
import Image from "next/image";
import Carousel from "./Carousel";

type GridPhotosProps = {
  photos: string[];
};

// `sizes` décrit la largeur réellement occupée par la photo, pas celle de la
// vignette : avec object-cover, une photo paysage dans une vignette carrée est
// affichée plus large que la vignette (4:3 -> x1,33 ; 16:9 -> x1,78).
// Uniquement des px (pas de vw), sinon Next retire les petites largeurs.
const SIZES_SQUARE_305 = "540px"; // 305x305 (md et +)
const SIZES_WIDE_300 = "300px"; // 300x145 et 300x150
const SIZES_SQUARE_145 = "256px"; // 145x145
const SIZES_SINGLE = "(min-width: 768px) 620px, 540px"; // 620x305 / 305x305
const SIZES_PAIR = "(min-width: 768px) 540px, 300px"; // 305x305 / 300x145-150

// Ouvre la galerie au clic, ou au clavier avec Entrée ou Espace.
function Tile({
  className,
  label,
  onOpen,
  children,
}: {
  className: string;
  label?: string;
  onOpen: () => void;
  children: ReactNode;
}) {
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen();
    }
  };

  return (
    <div
      className={className}
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={onOpen}
      onKeyDown={onKeyDown}
    >
      {children}
    </div>
  );
}

// « +N » visible, complété pour les lecteurs d'écran.
function More({ count }: { count: number }) {
  return (
    <>
      +{count}
      <span className="sr-only">
        {count > 1 ? " autres photos" : " autre photo"}
      </span>
    </>
  );
}

function Photo({ src, index, sizes }: { src: string; index: number; sizes: string }) {
  return (
    <Image
      src={src}
      alt={`Photo ${index + 1}`}
      fill
      sizes={sizes}
      className="object-cover object-center"
      draggable={false}
    />
  );
}

export default function GridPhotos({ photos }: GridPhotosProps) {
  const [showCarousel, setShowCarousel] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openCarousel = (index: number) => {
    setCurrentIndex(index);
    setShowCarousel(true);
  };

  const closeCarousel = useCallback(() => setShowCarousel(false), []);

  const open = (index: number) => () => openCarousel(index);
  const label = (index: number) => `Agrandir la photo ${index + 1}`;

  const carousel = showCarousel && (
    <Carousel
      photos={photos}
      currentIndex={currentIndex}
      closeCarousel={closeCarousel}
    />
  );

  if (photos.length === 1) {
    return (
      <>
        <Tile
          className="relative w-[305px] max-[359px]:w-[300px] md:w-[620px] h-[305px] cursor-pointer"
          label={label(0)}
          onOpen={open(0)}
        >
          <Photo src={photos[0]} index={0} sizes={SIZES_SINGLE} />
        </Tile>
        {carousel}
      </>
    );
  }

  if (photos.length === 2) {
    return (
      <>
        <div className="grid max-md:grid-rows-2 md:grid-cols-2 gap-[10px] w-[300px] md:w-[620px]">
          {photos.map((photoUrl, index) => (
            <Tile
              key={index}
              className="relative w-[300px] h-[145px] max-md:first:h-[150px] md:w-[305px] md:h-[305px] cursor-pointer"
              label={label(index)}
              onOpen={open(index)}
            >
              <Photo src={photoUrl} index={index} sizes={SIZES_PAIR} />
            </Tile>
          ))}
        </div>
        {carousel}
      </>
    );
  }

  if (photos.length === 3) {
    return (
      <>
        <div className="grid grid-cols-2 gap-[10px] w-[300px] md:w-[620px] max-md:grid-cols-1">
          <Tile
            className="relative max-md:hidden w-[305px] h-[305px] cursor-pointer"
            label={label(0)}
            onOpen={open(0)}
          >
            <Photo src={photos[0]} index={0} sizes={SIZES_SQUARE_305} />
          </Tile>
          <div className="grid grid-rows-2 gap-[10px] max-md:hidden">
            <Tile
              className="relative w-[300px] h-[145px] cursor-pointer"
              label={label(1)}
              onOpen={open(1)}
            >
              <Photo src={photos[1]} index={1} sizes={SIZES_WIDE_300} />
            </Tile>
            <Tile
              className="relative w-[300px] h-[150px] cursor-pointer"
              label={label(2)}
              onOpen={open(2)}
            >
              <Photo src={photos[2]} index={2} sizes={SIZES_WIDE_300} />
            </Tile>
          </div>
          <div className="grid grid-rows-2 gap-[10px] md:hidden">
            <Tile
              className="relative w-[300px] h-[145px] cursor-pointer"
              label={label(1)}
              onOpen={open(1)}
            >
              <Photo src={photos[1]} index={1} sizes={SIZES_WIDE_300} />
            </Tile>
            <div className="grid grid-cols-2 gap-[10px] w-[300px]">
              <Tile
                className="relative w-[145px] h-[145px] cursor-pointer"
                label={label(2)}
                onOpen={open(2)}
              >
                <Photo src={photos[2]} index={2} sizes={SIZES_SQUARE_145} />
              </Tile>
              <Tile
                className="w-[145px] h-[145px] flex items-center justify-center bg-[#243662] text-[#FFFFFF] text-[38px] font-medium cursor-pointer"
                onOpen={open(2)}
              >
                <More count={photos.length - 2} />
              </Tile>
            </div>
          </div>
        </div>
        {carousel}
      </>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-[10px] w-[300px] md:w-[620px]">
        <Tile
          className="relative max-md:hidden w-[305px] h-[305px] cursor-pointer"
          label={label(0)}
          onOpen={open(0)}
        >
          <Photo src={photos[0]} index={0} sizes={SIZES_SQUARE_305} />
        </Tile>
        <div className="grid grid-rows-2 gap-[10px]">
          <Tile
            className="relative w-[300px] h-[145px] cursor-pointer"
            label={label(1)}
            onOpen={open(1)}
          >
            <Photo src={photos[1]} index={1} sizes={SIZES_WIDE_300} />
          </Tile>
          <div className="grid grid-cols-2 gap-[10px] w-[300px]">
            <Tile
              className="relative w-[145px] h-[145px] cursor-pointer"
              label={label(2)}
              onOpen={open(2)}
            >
              <Photo src={photos[2]} index={2} sizes={SIZES_SQUARE_145} />
            </Tile>
            <Tile
              className="w-[145px] h-[145px] flex items-center justify-center bg-[#243662] text-[#FFFFFF] text-[38px] font-medium cursor-pointer"
              onOpen={open(3)}
            >
              <span className="md:hidden">
                <More count={photos.length - 2} />
              </span>
              <span className="max-md:hidden">
                <More count={photos.length - 3} />
              </span>
            </Tile>
          </div>
        </div>
      </div>
      {carousel}
    </>
  );
}
