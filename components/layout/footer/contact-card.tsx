type ContactProps = {
  contact: {
    id: number | string;
    label: string;
    labelShort: string;
    value: string;
    href: string;
  };
  className?: string;
};

export function ContactCard({ contact, className }: ContactProps) {
  return (
    <a href={contact.href} target="_blank" className={`group ${className}`}>
      <div className="flex flex-col justify-between border min-h-[50svh] rounded-lg rounded-br-4xl py-[1.1em]">
        <div className="flex items-center justify-between text-muted font-heading px-[1.1em]">
          <label>{contact.label}</label>
          <span>{contact.labelShort}</span>
        </div>

        <p className="text-2xl px-[1.1em] group-hover:hidden">
          {contact.value}
        </p>

        <div className="hidden group-hover:flex text-[16vw] whitespace-nowrap overflow-hidden leading-none">
          {contact.value}
        </div>
      </div>
    </a>
  );
}
