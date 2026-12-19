import "@/ui/globals.css";
import NavBar from "./component/Navbar";
import { amiko } from "@/app/fonts";
import Footer from "./component/Footer";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  SITE_NAME,
  SITE_URL,
  openGraphBase,
} from "./seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: HOME_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: openGraphBase,
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={amiko.className}>
      <body className={`min-h-screen flex flex-col ${amiko.className}`}>
        <NavBar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
