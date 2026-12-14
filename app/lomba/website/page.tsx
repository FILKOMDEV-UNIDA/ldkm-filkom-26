import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Backpack,
  BookOpen,
  ChevronRight,
  ListChecks,
  ScrollText,
  Target,
} from "lucide-react";
import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "Lomba Website — LDKM FILKOM 2026",
  description:
    "Arena 01 LDKM FILKOM 2026: satu halaman web, tiga orang, 180 menit. Ketentuan, timeline, hadiah, dan kontak panitia.",
};

const meta = [
  { key: "TIM", value: "3 ORANG" },
  { key: "DURASI", value: "180 MENIT" },
  { key: "WAKTU", value: "HARI 2" },
];

const ketentuanUmum = [
  "Peserta aktif LDKM FILKOM 2026 dan terdaftar di salah satu dari 10 kelompok.",
  "Maksimal 1 tim per kelompok, masing-masing 3 orang.",
  "Wajib hadir 15 menit sebelum sesi untuk briefing dan undian tema.",
  "Laptop, charger, dan perangkat kerja dibawa sendiri.",
  "Karya harus orisinal: template dan aset gratis boleh, karya full AI tidak.",
  "Dilarang berkomunikasi dengan pihak luar selama 180 menit.",
];

const ketentuanKhusus = [
  "Tema diundi di awal sesi dan tidak bisa ditukar.",
  "Halaman wajib punya hero, minimal tiga section, dan satu interaksi.",
  "Wajib rapi di lebar 375px dan 1440px.",
  "Submit berupa link GitHub repo dan URL live lewat form panitia.",
  "Ukuran repo maksimum 50 MB, tanpa node_modules.",
  "Gambar dan font harus bebas lisensi atau buatan sendiri.",
];

const kriteria = [
  { name: "Desain & UX", value: "30%", filled: 6 },
  { name: "Kesesuaian tema", value: "25%", filled: 5 },
  { name: "Fungsionalitas", value: "25%", filled: 5 },
  { name: "Kerapian kode", value: "20%", filled: 4 },
];

const persiapan = [
  "Laptop + charger",
  "Aset dan font yang sudah disiapkan",
  "Akun GitHub & hosting",
  "Air minum (serius, penting)",
];

const timeline = [
  { time: "08.30", label: "Briefing & undian tema" },
  { time: "09.00", label: "Waktu pengerjaan" },
  { time: "12.00", label: "Submit link, laptop tutup" },
  { time: "13.30", label: "Presentasi 5 menit" },
  { time: "15.00", label: "Pengumuman juara" },
];

const hadiah = [
  { rank: "JUARA 1", value: "Rp1.500.000", highlight: true },
  { rank: "JUARA 2", value: "Rp1.000.000", highlight: false },
  { rank: "JUARA 3", value: "Rp500.000", highlight: false },
  { rank: "BEST UI", value: "Rp250.000", highlight: false },
];

const cp = {
  name: "Kak Rafi",
  initials: "RA",
  number: "0812-1111-2026",
  wa: "6281211112026",
};

const waMessage = encodeURIComponent(
  "Halo Kak Rafi, saya mau tanya soal Lomba Website LDKM FILKOM 2026.",
);

function Card({
  icon: Icon,
  iconBg,
  title,
  children,
}: {
  icon: typeof BookOpen;
  iconBg: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-[14px] rounded-[4px] bg-surface p-5 shadow-card outline outline-2 outline-line [outline-offset:-1px] sm:p-6">
      <div className="flex items-center gap-[10px]">
        <span
          className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[2px] ${iconBg}`}
        >
          <Icon aria-hidden="true" className="h-[15px] w-[15px] text-ink" />
        </span>
        <h2 className="font-display text-[22px] font-semibold leading-tight text-ink sm:text-[24px]">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="flex flex-col gap-[10px]">
      {items.map((item, index) => (
        <li key={item} className="flex gap-[10px]">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-[#EEF3E7] font-label text-[8px] text-forest">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="font-body text-[14px] leading-[1.6] text-ink">{item}</p>
        </li>
      ))}
    </ol>
  );
}

export default function LombaWebsitePage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-bg">
      <SiteNav activeLabel="Lomba" />

      <main className="flex-1">
        <section className="bg-dark">
          <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 px-5 pb-12 pt-6 sm:px-10 lg:px-20 lg:pb-[52px] lg:pt-[10px]">
            <div className="flex items-center gap-2">
              <Link
                href="/#lomba"
                className="font-label text-[9px] text-on-dark-muted transition-colors hover:text-on-dark"
              >
                LOMBA
              </Link>
              <ChevronRight aria-hidden="true" className="h-3 w-3 text-[#4E7059]" />
              <span className="font-label text-[9px] text-lime">ARENA 01</span>
            </div>

            <h1 className="font-display text-[40px] font-semibold leading-[1.05] text-on-dark sm:text-[50px] lg:text-[62px]">
              Lomba Website.
            </h1>

            <p className="max-w-[600px] font-body text-[15px] leading-[1.7] text-on-dark-muted sm:text-[16px]">
              Satu halaman web, tiga orang, 180 menit. Bikin sesuatu yang bikin
              orang berhenti scroll.
            </p>

            <div className="flex flex-wrap items-center gap-[10px]">
              {meta.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center gap-2 rounded-[2px] bg-card-dark px-3 py-2"
                >
                  <span className="font-label text-[8px] text-[#7E9A83]">
                    {item.key}
                  </span>
                  <span className="font-label text-[8px] text-lime">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-bg">
          <div className="mx-auto grid w-full max-w-[1280px] gap-6 px-5 pb-16 pt-11 sm:px-10 lg:grid-cols-[minmax(0,1fr)_396px] lg:px-20">
            <div className="flex flex-col gap-[18px]">
              <Card icon={BookOpen} iconBg="bg-sun" title="Gambaran singkat">
                <p className="font-body text-[15px] leading-[1.75] text-muted">
                  Tiap kelompok mengirim satu tim berisi tiga orang untuk
                  membangun satu halaman dari tema yang diundi di awal sesi.
                  Bebas pakai HTML/CSS/JS murni atau framework apa pun, asal bisa
                  dibuka di browser tanpa instalasi tambahan.
                </p>
              </Card>

              <Card
                icon={ScrollText}
                iconBg="bg-lime"
                title="Ketentuan umum"
              >
                <NumberedList items={ketentuanUmum} />
              </Card>

              <Card
                icon={ListChecks}
                iconBg="bg-coral"
                title="Ketentuan khusus"
              >
                <NumberedList items={ketentuanKhusus} />
              </Card>

              <Card icon={Target} iconBg="bg-[#9AD1B0]" title="Kriteria penilaian">
                <div className="flex flex-col gap-3">
                  {kriteria.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-4"
                    >
                      <p className="min-w-0 flex-1 font-body text-[14px] font-semibold text-ink sm:w-[260px] sm:flex-none">
                        {item.name}
                      </p>
                      <div
                        aria-hidden="true"
                        className="hidden shrink-0 items-center justify-end gap-[3px] sm:flex"
                      >
                        {Array.from({ length: 20 }).map((_, block) => (
                          <span
                            key={block}
                            className={`h-[9px] w-[9px] ${
                              block < item.filled ? "bg-forest" : "bg-[#E4EADD]"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="w-[34px] shrink-0 text-right font-label text-[9px] text-muted">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card
                icon={Backpack}
                iconBg="bg-sun"
                title="Yang perlu disiapkan"
              >
                <div className="grid gap-3 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6">
                  {persiapan.map((item) => (
                    <div key={item} className="flex items-center gap-[9px]">
                      <span
                        aria-hidden="true"
                        className="h-[13px] w-[13px] shrink-0 rounded-[1px] border-2 border-forest bg-white"
                      />
                      <p className="font-body text-[13.5px] text-ink">{item}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <aside className="flex flex-col gap-[18px]">
              <section className="flex flex-col gap-3 rounded-[4px] bg-dark p-[22px]">
                <h2 className="font-label text-[9px] text-lime">TIMELINE</h2>
                {timeline.map((item) => (
                  <div
                    key={item.time}
                    className="flex items-center gap-3 border-b border-[#2B4433] py-[7px]"
                  >
                    <span className="w-11 shrink-0 font-label text-[9px] text-lime">
                      {item.time}
                    </span>
                    <span className="font-body text-[13px] text-on-dark">
                      {item.label}
                    </span>
                  </div>
                ))}
              </section>

              <section className="flex flex-col gap-[10px] rounded-[4px] bg-surface p-[22px] shadow-card outline outline-2 outline-line [outline-offset:-1px]">
                <h2 className="font-label text-[9px] text-muted">HADIAH</h2>
                {hadiah.map((item) => (
                  <div
                    key={item.rank}
                    className={`flex items-center justify-between gap-3 rounded-[2px] px-[10px] py-[9px] ${
                      item.highlight ? "bg-lime" : "bg-[#F4F7EE]"
                    }`}
                  >
                    <span className="font-label text-[9px] text-ink">
                      {item.rank}
                    </span>
                    <span className="font-display text-[18px] font-semibold text-ink">
                      {item.value}
                    </span>
                  </div>
                ))}
              </section>

              <section className="flex flex-col gap-[10px] rounded-[4px] bg-chip-soft p-[22px]">
                <h2 className="font-label text-[9px] text-forest">
                  BUTUH INFO CEPAT?
                </h2>
                <div className="flex items-center gap-[10px]">
                  <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[2px] bg-forest font-label text-[10px] text-lime">
                    {cp.initials}
                  </span>
                  <div className="flex flex-col gap-[2px]">
                    <p className="font-body text-[13.5px] font-bold text-ink">
                      {cp.name}
                    </p>
                    <a
                      href={`https://wa.me/${cp.wa}?text=${waMessage}`}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="font-body text-[12.5px] text-forest transition-colors hover:text-ink"
                    >
                      {cp.number}
                    </a>
                  </div>
                </div>
                <p className="font-body text-[12.5px] leading-[1.6] text-[#4E7059]">
                  Balas paling lambat 2 jam. Kalau darurat, telepon aja.
                </p>
              </section>
            </aside>
          </div>
        </section>
      </main>

      <footer className="bg-dark">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-20">
          <div className="flex flex-wrap items-center gap-[10px] sm:gap-[18px]">
            <span className="font-label text-[9px] text-[#7E9A83]">
              LOMBA LAIN:
            </span>
            <Link
              href="/#lomba"
              className="flex items-center gap-2 rounded-[3px] px-[14px] py-[10px] font-body text-[13px] font-semibold text-on-dark outline outline-2 outline-line-dark [outline-offset:-1px] transition-colors hover:bg-card-dark"
            >
              Lomba Debat
              <ArrowUpRight aria-hidden="true" className="h-[13px] w-[13px]" />
            </Link>
            <Link
              href="/#lomba"
              className="flex items-center gap-2 rounded-[3px] px-[14px] py-[10px] font-body text-[13px] font-semibold text-on-dark outline outline-2 outline-line-dark [outline-offset:-1px] transition-colors hover:bg-card-dark"
            >
              Pentas Seni
              <ArrowUpRight aria-hidden="true" className="h-[13px] w-[13px]" />
            </Link>
          </div>

          <a
            href={`https://wa.me/${cp.wa}?text=${encodeURIComponent(
              "Halo Kak Rafi, saya mau daftar tim Lomba Website LDKM FILKOM 2026.",
            )}`}
            target="_blank"
            rel="noreferrer noopener"
            className="flex w-fit items-center gap-2 rounded-[3px] bg-lime px-4 py-[11px] font-body text-[13px] font-bold text-ink shadow-pixel-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Daftarkan tim
            <ArrowRight aria-hidden="true" className="h-[14px] w-[14px]" />
          </a>
        </div>
      </footer>
    </div>
  );
}
