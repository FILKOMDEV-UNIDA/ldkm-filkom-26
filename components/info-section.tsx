import { ArrowUpRight, MapPin } from "lucide-react";

const mapsLink = "https://maps.app.goo.gl/hD23YiUXBwBBu8Qo7";
const mapsEmbed =
  "https://maps.google.com/maps?q=Camping+Gayatri+Mountain+Adventure&ll=-6.7014238,106.9359827&z=15&output=embed";

export function InfoSection() {
  return (
    <section
      id="info"
      className="w-full scroll-mt-16 bg-bg px-5 py-14 sm:px-10 sm:py-16 lg:px-20 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex flex-col items-start gap-[14px]">
            <span className="rounded-[2px] bg-chip px-[10px] py-[6px] font-label text-[9px] text-forest">
              LOKASI CAMP
            </span>
            <h2 className="font-display text-[28px] font-semibold leading-[1.15] text-ink sm:text-[34px] lg:whitespace-nowrap lg:text-[38px]">
              Gayatri Mountain Adventure.
            </h2>
            <p className="flex max-w-[560px] items-start gap-2 font-body text-[15px] leading-[26px] text-muted">
              <MapPin
                aria-hidden="true"
                className="mt-[5px] h-4 w-4 shrink-0 text-forest"
              />
              <span>
                Citeko, Cisarua, Kabupaten Bogor, Jawa Barat.
              </span>
            </p>
          </div>

          <a
            href={mapsLink}
            target="_blank"
            rel="noreferrer noopener"
            className="flex w-full items-center justify-center gap-2 rounded-[2px] bg-ink px-4 py-[13px] font-body text-[14px] font-bold text-lime transition-colors hover:bg-dark sm:w-fit sm:shrink-0"
          >
            Buka di Google Maps
            <ArrowUpRight aria-hidden="true" className="h-[15px] w-[15px]" />
          </a>
        </div>

        <div className="overflow-hidden rounded-[4px] bg-surface shadow-card outline outline-2 outline-line [outline-offset:-1px]">
          <iframe
            title="Peta lokasi Camping Gayatri Mountain Adventure"
            src={mapsEmbed}
            className="h-[260px] w-full border-0 sm:h-[420px] lg:h-[500px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
