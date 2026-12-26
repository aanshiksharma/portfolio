import { TempLogo } from "@/components/ui/temp-logo";
import { ContactCard } from "./contact-card";

import { contacts, content } from "./footer.congif";

export function Footer() {
  return (
    <footer className="flex flex-col gap-20 sm:gap-40 bg-background overflow-hidden pt-16 px-4">
      <div className="flex max-[1200px]:grid gap-16 items-end justify-between">
        <h2 className="w-fit ">
          {content.heading.split("\n").map((heading, index) => (
            <div
              key={index}
              className="last:text-right last:text-primary whitespace-nowrap text-[min(14vw,110px)]"
            >
              {heading}
            </div>
          ))}
        </h2>

        <div className="max-w-92.5 text-muted">{content.description}</div>
      </div>

      <div className="grid sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-12">
        {contacts.map((contact) => (
          <ContactCard
            key={contact.id}
            contact={contact}
            className={
              contact.id === 3
                ? "sm:col-span-3 md:col-span-5 lg:col-span-7"
                : "sm:col-span-2 md:col-span-3 lg:col-span-5"
            }
          />
        ))}
      </div>

      <TempLogo />
    </footer>
  );
}
