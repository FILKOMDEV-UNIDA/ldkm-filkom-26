import Image from "next/image";

const logos = [
  { name: "FILKOM", src: "/assets/logo/filkom.webp" },
  { name: "LDKM FILKOM", src: "/assets/logo/ldkm.webp" },
  { name: "KPU FILKOM", src: "/assets/logo/kpu.webp" },
  { name: "Absendulu", src: "/assets/logo/absendulu.webp" },
  { name: "Akademika", src: "/assets/logo/akademika.webp" },
  { name: "Menfess FILKOM", src: "/assets/logo/menfess&songfess.webp" },
];

const repeatedLogos = Array.from({ length: 3 }).flatMap((_, repeat) =>
  logos.map((logo) => ({ ...logo, key: `${logo.name}-${repeat}` })),
);

function LogoSet({ hidden = false }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {repeatedLogos.map((logo) => (
        <div key={logo.key} className="flex items-center">
          <div className="flex items-center gap-2 px-3 sm:gap-4 sm:px-8">
            <div className="relative h-8 w-8 shrink-0 sm:h-14 sm:w-14">
              <Image
                src={logo.src}
                alt={hidden ? "" : logo.name}
                fill
                sizes="(max-width: 639px) 32px, 56px"
                className="object-contain"
              />
            </div>
            <span className="whitespace-nowrap font-label text-[8px] text-forest sm:text-[12px]">
              {logo.name}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function StatsStrip() {
  return (
    <section className="relative w-full overflow-hidden bg-chip py-5 sm:py-[26px]">
      <div className="w-full overflow-hidden">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          <LogoSet />
          <LogoSet hidden />
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-[max(105px,(100%-1280px)/2)] z-[5] w-14 bg-chip/20 [backdrop-filter:blur(6px)] [mask-image:linear-gradient(to_right,black,transparent)] sm:left-[max(215px,(100%-1280px)/2)] sm:w-28"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-[max(105px,(100%-1280px)/2)] z-[6] w-10 bg-[linear-gradient(to_right,#E4EDD8,transparent)] sm:left-[max(215px,(100%-1280px)/2)] sm:w-16"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-[5] w-14 bg-chip/20 [backdrop-filter:blur(6px)] [mask-image:linear-gradient(to_left,black,transparent)] sm:w-28"
      />

      <div className="absolute inset-y-0 left-0 z-10 flex w-[max(105px,(100%-1280px)/2)] items-center justify-center bg-chip px-2 sm:w-[max(215px,(100%-1280px)/2)]">
        <span className="whitespace-nowrap font-display text-[13px] font-semibold text-forest sm:text-[32px]">
          Support by:
        </span>
      </div>
    </section>
  );
}
