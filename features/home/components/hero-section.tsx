import Image from "next/image";

const content = {
  headline: `Websites are more than \n just appearances`,
  subheading: `Every website deserves more than a polished \n exterior. It needs a foundation built to last. \n That's where I come in. Hi, I'm Aanshik!`,
};

export function HeroSection() {
  return (
    <section id="hero" className="relative h-svh">
      <div className="absolute inset-0 overflow-hidden">
        <Image
          data-scroll
          data-scroll-speed="-0.2"
          src="/hero-image.png"
          alt="hero-image"
          width={1512}
          height={832}
          className="w-full h-full object-cover max-md:object-[66%] pointer-events-none is-inview"
        />
      </div>

      <div className="relative h-svh px-6 py-34 lg:px-16 lg:py-40 flex flex-col md:justify-between gap-16">
        <h1 className="text-[52px] sm:text-7xl lg:text-8xl leading-none md:whitespace-pre-line">
          {content.headline}
        </h1>

        <p className="text-sm sm:text-xl leading-normal text-muted whitespace-pre-line">
          {content.subheading}
        </p>
      </div>
    </section>
  );
}
