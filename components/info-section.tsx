import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Backpack,
  CalendarDays,
  ListOrdered,
  MapPin,
} from "lucide-react";

const mapsLink = "https://maps.app.goo.gl/hD23YiUXBwBBu8Qo7";
const mapsEmbed =
  "https://maps.google.com/maps?q=Camping+Gayatri+Mountain+Adventure&ll=-6.7014238,106.9359827&z=15&output=embed";

const info = [
  {
    label: "TANGGAL",
    value: "01 — 02 Februari 2026",
    description: "Kumpul 06.00 di Gedung F, berangkat bareng 06.30.",
    icon: CalendarDays,
    href: "/rundown#tanggal",
  },
  {
    label: "RUNDOWN",
    value: "Susunan acara 2 hari",
    description: "Dari pembukaan sampai penutupan, lengkap per sesi.",
    icon: ListOrdered,
    href: "/rundown#rundown",
  },
  {
    label: "BAWA APA",
    value: "Checklist 12 item",
    description: "Gear wajib, obat pribadi, dan atribut kelompok.",
    icon: Backpack,
    href: "/rundown#barang-bawaan",
  },
];

export function InfoSection() {
  return (
    <section
      id="info"
      className="w-full scroll-mt-[38px] bg-dark px-5 py-16 sm:px-10 lg:px-20 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8">
        <div className="flex flex-col items-start gap-[14px]">
          <span className="rounded-[2px] bg-card-dark px-[10px] py-[6px] font-label text-[9px] text-lime">
            INFO KEGIATAN
          </span>
          <h2 className="max-w-[700px] font-display text-[38px] font-semibold leading-[1.15] text-on-dark sm:text-[46px] sm:leading-[53px]">
            Sebelum berangkat, cek ini dulu.
          </h2>
          <p className="max-w-[560px] font-body text-[15px] leading-[26px] text-on-dark-muted">
            Tanggal, susunan acara, barang bawaan, dan lokasi camp — semuanya
            ada di satu tempat.
          </p>
        </div>

        <div className="grid gap-[18px] lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:items-stretch">
          <div className="flex flex-col gap-[18px]">
            {info.map(({ label, value, description, icon: Icon, href }) => (
              <Link
                key={label}
                href={href}
                className="group flex flex-1 items-start gap-4 rounded-[4px] bg-dark-2 p-[18px] outline outline-2 outline-line-dark-2 transition-transform hover:-translate-y-0.5 hover:outline-lime [outline-offset:-1px]"
              >
                <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[3px] bg-card-dark">
                  <Icon aria-hidden="true" className="h-[19px] w-[19px] text-lime" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="font-label text-[9px] text-on-dark-muted">
                    {label}
                  </span>
                  <span className="font-display text-[19px] font-semibold leading-[1.2] text-on-dark sm:text-[21px]">
                    {value}
                  </span>
                  <span className="font-body text-[12px] leading-5 text-on-dark-muted">
                    {description}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-on-dark-muted transition-colors group-hover:text-lime"
                />
              </Link>
            ))}
          </div>

          <div className="flex min-w-0 flex-col overflow-hidden rounded-[4px] bg-dark-2 shadow-pixel outline outline-2 outline-line-dark-2 [outline-offset:-1px]">
            <div className="flex flex-wrap items-start justify-between gap-3 p-4">
              <div className="flex min-w-0 items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] bg-card-dark">
                  <MapPin aria-hidden="true" className="h-[18px] w-[18px] text-lime" />
                </span>
                <div className="flex min-w-0 flex-col gap-[2px]">
                  <span className="font-label text-[9px] text-lime">
                    LOKASI CAMP
                  </span>
                  <h3 className="font-display text-[18px] font-semibold leading-[1.2] text-on-dark sm:text-[20px]">
                    Camping Gayatri Mountain Adventure
                  </h3>
                  <p className="font-body text-[12px] leading-5 text-on-dark-muted">
                    Citeko, Cisarua, Kabupaten Bogor, Jawa Barat.
                  </p>
                </div>
              </div>
              <a
                href={mapsLink}
                target="_blank"
                rel="noreferrer noopener"
                className="flex shrink-0 items-center gap-[6px] rounded-[3px] px-[10px] py-2 font-body text-[12px] font-semibold text-on-dark outline outline-2 outline-line-dark [outline-offset:-1px] transition-colors hover:bg-card-dark"
              >
                Buka peta
                <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
              </a>
            </div>
            <iframe
              title="Peta lokasi Camping Gayatri Mountain Adventure"
              src={mapsEmbed}
              className="h-[300px] w-full border-0 sm:h-[340px] lg:h-auto lg:min-h-[320px] lg:flex-1"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Link
            href="/rundown"
            className="flex items-center gap-2 font-body text-[13px] font-semibold text-lime transition-colors hover:text-white"
          >
            Lihat selengkapnya
            <ArrowRight aria-hidden="true" className="h-[14px] w-[14px]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
