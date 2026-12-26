import { ReactNode } from "react";
import { Instrument_Serif, Outfit } from "next/font/google";
import localFont from "next/font/local";
import "@/styles/globals.css";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Sidebar } from "@/components/layout/sidebar";
import { Cursor } from "@/components/ui/cursor";

import { faviconConfig } from "@/config/favicon";
import { getProfile } from "@/lib/queries/profile";
import { PublicProfile } from "@/types";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

// const outfit = Outfit({
//   subsets: ["latin"],
//   display: "swap",
//   weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
// });

const instrumentSerif = Instrument_Serif({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
});

const helveticaNeue = localFont({
  src: [
    {
      path: "../public/fonts/HelveticaNeueBlack.otf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../public/fonts/HelveticaNeueRoman.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/HelveticaNeueThin.otf",
      weight: "100",
      style: "normal",
    },
  ],
  variable: "--font-helvetica-neue",
});

export const metadata = {
  title: "Aanshik - Full Stack Developer",
  description: "Portfolio website of Aanshik Sharma, Full Stack Developer",
  verification: {
    google: "iPBfqR1EI-t3Uzh3k_NoVX8b2mHPeZcaENYOjKdPpoA",
  },

  icons: {
    icon: [
      {
        url: faviconConfig.light.icon16,
        sizes: "16x16",
        type: "image/png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: faviconConfig.light.icon32,
        sizes: "32x32",
        type: "image/png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: faviconConfig.light.icon48,
        sizes: "48x48",
        type: "image/png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: faviconConfig.light.ico,
        media: "(prefers-color-scheme: light)",
      },

      {
        url: faviconConfig.dark.icon16,
        sizes: "16x16",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: faviconConfig.dark.icon32,
        sizes: "32x32",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: faviconConfig.dark.icon48,
        sizes: "48x48",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: faviconConfig.dark.ico,
        media: "(prefers-color-scheme: dark)",
      },
    ],

    apple: faviconConfig.apple,
  },
};

export const revalidate = 120;

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const profile: PublicProfile | null = await getProfile();

  if (!profile) throw new Error("Public profile not found");

  return (
    <html lang="en">
      <body
        className={`${helveticaNeue.className} ${instrumentSerif.variable} antialiased overflow-x-hidden`}
      >
        <SmoothScroll />
        <Cursor />
        <Header profile={profile} />
        <Sidebar profile={profile} />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}
