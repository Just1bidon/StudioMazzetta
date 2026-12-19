import type { Metadata } from "next";
import { amita } from "@/app/fonts";
import Button from "./component/Button";

export const metadata: Metadata = {
  title: "Page introuvable",
  description: "La page que vous cherchez n’existe pas ou a été déplacée.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 px-6 py-32 sm:py-44 text-center">
      <p
        className={`${amita.className} text-[72px] sm:text-[110px] leading-none text-[#243662]`}
      >
        404
      </p>
      <h1 className={`${amita.className} text-[26px] sm:text-[32px] text-black`}>
        - Page introuvable -
      </h1>
      <p className="max-w-md text-black">
        La page que vous cherchez n’existe pas ou a été déplacée.
      </p>
      <div className="w-[80px] h-[4px] bg-[#243662]"></div>
      {/* whitespace-nowrap : le bouton est en w-min, sans cela le libellé passerait sur 3 lignes */}
      <div className="whitespace-nowrap">
        <Button label="Retour à l’accueil" url="/" />
      </div>
    </div>
  );
}
