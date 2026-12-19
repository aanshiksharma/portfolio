import Link from "next/link";

import { navigationLinks } from "@/features/navigation";
import { PublicProfile } from "@/types";
import { ArrowRight } from "lucide-react";

type Props = { profile: PublicProfile };

export function MobileNavigation({ profile }: Props) {
  return (
    <nav className="md:hidden flex flex-col justify-between h-full">
      <ul className="flex flex-col gap-8 px-4 pt-2 pb-8">
        {navigationLinks.map((link) => (
          <li key={link.id}>
            <Link
              href={link.url}
              className="font-heading leading-none uppercase transition ease-out duration-300 text-5xl"
            >
              {link.label}
            </Link>
          </li>
        ))}

        <li>
          <a
            href={profile.resumeLink}
            target="_blank"
            className="font-heading leading-none uppercase transition ease-out duration-300 text-5xl"
          >
            Resume
          </a>
        </li>
      </ul>

      <div className="flex flex-col gap-8 py-10 px-4 w-full">
        <h6 className="text-xl font-display">Socials</h6>

        <ul className="flex flex-col gap-6">
          {profile.socialMediaLinks.map((link) => (
            <li key={link.link}>
              <a
                href={link.link}
                target="_blank"
                className="text-muted text-2xl leading-none font-light hover:text-foreground group flex items-center justify-between max-w-4/5 border-b pb-2"
              >
                <span>{link.platform}</span>

                <ArrowRight
                  size={20}
                  className="text-muted group-hover:translate-x-2 group-hover:text-foreground transition ease-out duration-300"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
