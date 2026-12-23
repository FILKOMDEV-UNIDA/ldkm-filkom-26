import { ArrowUpRight, Hourglass, MapPin } from "lucide-react";

// Tampilkan info lokasi coming soon dulu; ubah ke false untuk mengaktifkan konten lengkap.
const COMING_SOON = true;

const mapsLink = "https://maps.app.goo.gl/hD23YiUXBwBBu8Qo7";
const mapsEmbed =
  "https://maps.google.com/maps?q=Camping+Gayatri+Mountain+Adventure&ll=-6.7014238,106.9359827&z=15&output=embed";

export function InfoSection() {
  if (COMING_SOON) {
    return (
      <section
        id="info"
        className="w-full scroll-mt-16 bg-bg px-5 py-14 sm:px-10 sm:py-16 lg:px-20 lg:py-20"
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8">
          <div className="flex flex-col items-start gap-[14px]">
            <span className="rounded-[2px] bg-chip px-[10px] py-[6px] font-label text-[9px] text-forest">
              LOKASI CAMP
            </span>
          </div>

          <div className="mx-auto flex w-full max-w-[720px] flex-col items-center gap-6 rounded-[4px] bg-surface p-7 text-center shadow-card outline outline-2 outline-line [outline-offset:-1px] sm:p-12">
            <span className="flex h-[52px] w-[52px] items-center justify-center rounded-[3px] bg-lime">
              <Hourglass aria-hidden="true" className="h-[24px] w-[24px] text-ink" />
            </span>

            <span className="rounded-[2px] bg-chip px-[10px] py-[6px] font-label text-[9px] text-forest">
              COMING SOON
            </span>

            <h2 className="max-w-[560px] font-display text-[28px] font-semibold leading-[1.15] text-ink sm:text-[38px]">
              Lokasi Camp Segera Hadir
            </h2>

            <p className="max-w-[480px] font-body text-[14px] leading-[1.7] text-muted sm:text-[15px]">
              Informasi lokasi kegiatan LDKM FILKOM 2026 sedang disiapkan oleh
              panitia. Nantikan detail lokasinya di sini.
            </p>

            <div className="flex items-start gap-3 rounded-[3px] bg-chip-soft p-4 text-left">
              <span
                aria-hidden="true"
                className="mt-[7px] h-[6px] w-[6px] shrink-0 bg-forest"
              />
              <p className="font-body text-[13px] leading-[1.65] text-ink">
                Informasi lengkap akan segera diumumkan oleh panitia. Pantau
                terus website dan media sosial LDKM FILKOM 2026, ya!
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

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
