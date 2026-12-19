"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "./Button";
import { AIRBNB_URL } from "../constants";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="bg-white w-full h-[83px] flex justify-between items-center px-4 sm:px-[40px] py-[20px] sticky top-0 z-50">
      <div className="w-[165px] h-[48px]">
        <Link href={"/"}>
          <Image
            src="/Logo/4.png"
            width={165}
            height={48}
            alt="logo de studio mazzetta"
          />
        </Link>
      </div>
      <nav className="hidden md:flex gap-[30px] items-center">
        <Link href={"/"}>Accueil</Link>
        <Link href={"/apartement"}>Appartement</Link>
        <Link href={"/tourism"}>Tourisme</Link>
        <Link href={"/contact"}>Contact</Link>
        <Button label="Réserver" url={AIRBNB_URL} external={true} />
      </nav>
      <div className="md:hidden">
        <button
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {isMenuOpen && (
        <div className="absolute top-[83px] left-0 w-full bg-white shadow-md md:hidden">
          <nav className="flex flex-col items-center py-4">
            <Link href={"/"} className="py-2" onClick={closeMenu}>
              Accueil
            </Link>
            <Link href={"/apartement"} className="py-2" onClick={closeMenu}>
              Appartement
            </Link>
            <Link href={"/tourism"} className="py-2" onClick={closeMenu}>
              Tourisme
            </Link>
            <Link href={"/contact"} className="py-2" onClick={closeMenu}>
              Contact
            </Link>
            <div className="py-2">
              <Button label="Réserver" url={AIRBNB_URL} external={true} />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
