import Link from "next/link";
import {
  ArrowLeft,
  Backpack,
  CalendarDays,
  Check,
  ListOrdered,
} from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

const tanggal = [
  { label: "HARI", value: "Sabtu — Minggu" },
  { label: "TANGGAL", value: "01 — 02 Februari 2026" },
  { label: "KUMPUL", value: "06.00 WIB, Gedung F" },
  { label: "BERANGKAT", value: "06.30 WIB bareng" },
];

const rundown = [
  {
    day: "HARI 1",
    date: "Sabtu, 01 Februari 2026",
    items: [
      { time: "06.00", agenda: "Kumpul di Gedung F & presensi" },
      { time: "06.30", agenda: "Berangkat bersama menuju camp" },
      {
        time: "09.30",
        agenda: "Tiba di Camping Gayatri Mountain Adventure & registrasi",
      },
      { time: "10.00", agenda: "Pembukaan dan sambutan" },
      { time: "11.00", agenda: "Sesi 1 — Beyond Hesitation" },
      { time: "12.00", agenda: "ISHOMA" },
      { time: "13.00", agenda: "Sesi 2 — Dasar-dasar kepemimpinan" },
      { time: "15.00", agenda: "Games & team building" },
      { time: "17.00", agenda: "ISHOMA" },
      { time: "19.00", agenda: "Api unggun & refleksi malam" },
      { time: "21.00", agenda: "Istirahat" },
    ],
  },
  {
    day: "HARI 2",
    date: "Minggu, 02 Februari 2026",
    items: [
      { time: "05.00", agenda: "Ibadah & senam pagi" },
      { time: "06.30", agenda: "Sarapan bersama" },
      { time: "07.30", agenda: "Sesi 3 — Into Action" },
      { time: "09.00", agenda: "Lomba antar kelompok" },
      { time: "11.30", agenda: "Penutupan & pengumuman" },
      { time: "12.30", agenda: "Bersih-bersih lokasi" },
      { time: "13.30", agenda: "Kembali ke kampus" },
    ],
  },
];

const barangBawaan = [
  "Pakaian ganti 2 set",
  "Jaket / pakaian hangat",
  "Alas kaki trekking",
  "Jas hujan",
  "Alat mandi",
  "Obat pribadi",
  "Botol minum",
  "Senter / headlamp",
  "Power bank",
  "Alat tulis",
  "Nametag & atribut kelompok",
  "Sleeping bag / matras",
];

function SectionHeading({
  icon: Icon,
  children,
}: {
  icon: typeof CalendarDays;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[3px] bg-dark">
        <Icon aria-hidden="true" className="h-[17px] w-[17px] text-lime" />
      </span>
      <h2 className="font-display text-[26px] font-semibold text-ink sm:text-[30px]">
        {children}
      </h2>
    </div>
  );
}

export default function RundownPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-bg">
      <SiteNav />
      <main className="flex-1">
        <section className="px-5 pb-10 pt-14 sm:px-10 lg:px-20">
          <div className="mx-auto flex w-full max-w-[960px] flex-col items-start gap-4">
            <span className="rounded-[2px] bg-chip px-[10px] py-[6px] font-label text-[9px] text-forest">
              RUNDOWN
            </span>
            <h1 className="max-w-[720px] font-display text-[38px] font-semibold leading-[1.15] text-ink sm:text-[46px] sm:leading-[53px]">
              Rencana lengkap dua hari.
            </h1>
            <p className="max-w-[640px] font-body text-[15px] leading-[26px] text-muted">
              Semua yang perlu kamu tahu sebelum berangkat: tanggal dan titik
              kumpul, susunan acara tiap hari, sampai daftar barang bawaan.
            </p>
          </div>
        </section>

        <section
          id="tanggal"
          className="scroll-mt-[96px] px-5 py-6 sm:px-10 lg:px-20"
        >
          <div className="mx-auto flex w-full max-w-[960px] flex-col gap-5">
            <SectionHeading icon={CalendarDays}>Tanggal & titik kumpul</SectionHeading>
            <div className="grid gap-[18px] rounded-[4px] bg-dark p-[22px] sm:grid-cols-2 lg:grid-cols-4">
              {tanggal.map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-[6px]">
                  <span className="font-label text-[9px] text-on-dark-muted">
                    {label}
                  </span>
                  <span className="font-body text-[15px] font-semibold leading-6 text-on-dark">
                    {value}
                  </span>
                </div>
              ))}
            </div>
            <p className="font-body text-[13px] leading-[21px] text-muted">
              Lokasi kegiatan: Camping Gayatri Mountain Adventure, Citeko,
              Cisarua, Kabupaten Bogor. Perjalanan ± 3 jam dari kampus.
            </p>
          </div>
        </section>

        <section
          id="rundown"
          className="scroll-mt-[96px] px-5 py-6 sm:px-10 lg:px-20"
        >
          <div className="mx-auto flex w-full max-w-[960px] flex-col gap-5">
            <SectionHeading icon={ListOrdered}>Susunan acara</SectionHeading>
            <div className="grid gap-[18px] lg:grid-cols-2">
              {rundown.map(({ day, date, items }) => (
                <article
                  key={day}
                  className="flex flex-col gap-4 rounded-[4px] bg-surface p-6 shadow-card outline outline-2 outline-line [outline-offset:-1px]"
                >
                  <div className="flex flex-col gap-1 border-b border-line pb-4">
                    <span className="font-label text-[9px] text-forest">
                      {day}
                    </span>
                    <h3 className="font-display text-[22px] font-semibold text-ink">
                      {date}
                    </h3>
                  </div>
                  <ul className="flex flex-col">
                    {items.map(({ time, agenda }) => (
                      <li
                        key={`${time}-${agenda}`}
                        className="flex items-start gap-4 border-b border-line py-[10px] last:border-b-0 last:pb-0"
                      >
                        <span className="w-12 shrink-0 font-label text-[10px] text-forest">
                          {time}
                        </span>
                        <span className="font-body text-[13px] leading-[21px] text-muted">
                          {agenda}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="barang-bawaan"
          className="scroll-mt-[96px] px-5 py-6 sm:px-10 lg:px-20"
        >
          <div className="mx-auto flex w-full max-w-[960px] flex-col gap-5">
            <SectionHeading icon={Backpack}>Barang bawaan</SectionHeading>
            <div className="rounded-[4px] bg-surface p-6 shadow-card outline outline-2 outline-line [outline-offset:-1px]">
              <ul className="grid gap-x-8 gap-y-[10px] sm:grid-cols-2">
                {barangBawaan.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-chip">
                      <Check
                        aria-hidden="true"
                        className="h-[13px] w-[13px] text-forest"
                      />
                    </span>
                    <span className="font-body text-[14px] text-ink">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line pt-4 font-body text-[13px] leading-[21px] text-muted">
                Bawa semuanya dalam satu tas yang mudah dijangkau. Barang
                berharga sebaiknya dititipkan dan jangan bawa barang berlebihan.
              </p>
            </div>
          </div>
        </section>

        <section className="px-5 pb-20 pt-10 sm:px-10 lg:px-20">
          <div className="mx-auto w-full max-w-[960px]">
            <Link
              href="/"
              className="flex w-fit items-center gap-2 rounded-[3px] bg-lime px-[22px] py-[14px] font-body text-[14px] font-bold text-ink shadow-pixel transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <ArrowLeft aria-hidden="true" className="h-[15px] w-[15px]" />
              Kembali ke Beranda
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
