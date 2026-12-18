"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import { useSidebarNavigation } from "@/hooks/useSidebarNavigation";
import { DesktopNavigation, MobileNavigation } from "@/features/navigation";
import { PublicProfile } from "@/types";
import { Menu, X } from "lucide-react";

type Props = { profile: PublicProfile };

export function Header({ profile }: Props) {
  const [mobileNav, setMobileNav] = useState<boolean>(false);
  const { openSidebar } = useSidebarNavigation();

  useGSAP(() => {
    gsap.from("header", {
      opacity: 0,
      yPercent: -100,
      transformOrigin: "top",
      duration: 1.2,
    });
  }, []);

  return (
    <header
      className={`fixed inset-0 md:bottom-auto z-100 p-3 ${mobileNav ? "backdrop-blur-2xl" : "max-md:pointer-events-none"}`}
    >
      <div
        className={`
          max-w-375 mx-auto
          flex flex-col gap-5 h-full
          ${mobileNav ? "bg-background/90 max-h-full" : "bg-background/80 max-h-16"} backdrop-blur-lg rounded-2xl overflow-hidden
          transition-all ease-out duration-300
        `}
      >
        <div className="flex items-center justify-between px-4 md:px-8 py-5">
          <Link href="/">
            <Image
              src="/logo-dark.png"
              alt="aanshik"
              loading="eager"
              width={120}
              height={10}
              className="h-auto"
            />
          </Link>

          <DesktopNavigation profile={profile} />

          <button
            className="inline md:hidden pointer-events-auto cursor-pointer active:scale-80 transition ease-out duration-300"
            onClick={() => {
              setMobileNav((prev) => !prev);
            }}
          >
            {mobileNav ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <MobileNavigation profile={profile} />
      </div>
    </header>
  );
}
