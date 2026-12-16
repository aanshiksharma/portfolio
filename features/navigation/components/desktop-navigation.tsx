import Link from "next/link";

import { navigationLinks } from "@/features/navigation";
import { PublicProfile } from "@/types";

type Props = { profile: PublicProfile };

export function DesktopNavigation({ profile }: Props) {
  return (
    <nav className="hidden md:flex items-center gap-24 text-muted">
      <ul className="flex items-center gap-8">
        {navigationLinks.map((link) => (
          <li key={link.id}>
            <Link
              href={link.url}
              className="hover:text-foreground uppercase transition ease-out duration-300"
            >
              {link.label}
            </Link>
          </li>
        ))}

        <li>
          <a
            href={profile.resumeLink}
            target="_blank"
            className="hover:text-dark-foreground uppercase transition ease-out duration-300"
          >
            Resume
          </a>
        </li>
      </ul>
    </nav>
  );
}
