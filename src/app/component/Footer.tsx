"use client";

import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { AIRBNB_URL } from "../constants";

export default function Footer() {
  const pathname = usePathname();
  const showLogo = pathname !== "/contact";
  const [isAirbnbHovered, setIsAirbnbHovered] = useState(false);

  return (
    <footer className="bg-white w-full h-min flex flex-col items-center px-[10px] py-[30px] gap-[30px] bottom-0 z-10">
      {/* Logo */}
      {showLogo && (
        <div className="w-[250px] h-[60px] sm:w-[300px] sm:h-[77px]">
          <Image
            src="/Logo/4.png"
            width={300}
            height={77}
            alt="Logo du studio mazzetta"
          />
        </div>
      )}
      {/* Social Media */}
      <div className="flex gap-[20px] items-end">
        {/* AirBnb */}
        <a
          href={AIRBNB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-[25px] h-[25px] cursor-pointer"
          onMouseEnter={() => setIsAirbnbHovered(true)}
          onMouseLeave={() => setIsAirbnbHovered(false)}
        >
          <Image
            src={
              isAirbnbHovered
                ? "/icons/Icons_AirBnb_Color.svg"
                : "/icons/Icons_AirBnb.svg"
            }
            width={25}
            height={25}
            alt="Lien vers le Airbnb du Studio Mazzetta"
          />
        </a>
      </div>
      <p className="hidden sm:block">
        Studio Mazzetta - Conception Goncalves Baptiste
      </p>
      <div className="sm:hidden flex flex-col items-center">
        <p className="-mb-2">Studio Mazzetta</p>
        <p className="-mb-2">-</p>
        <p className="-mb-2">Conception Goncalves Baptiste</p>
      </div>
    </footer>
  );
}
