import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ListOrdered } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Rundown — LDKM FILKOM 2026",
  description:
    "Susunan acara LDKM FILKOM 2026 dua hari: nomor, waktu, kegiatan, pelaksana, dan lokasi tiap sesi.",
};

type RundownItem = {
  time: string;
  end?: string;
  agenda: string;
  pelaksana: string;
  lokasi: string;
};

type RundownDay = {
  day: string;
  date: string;
  items: RundownItem[];
};

const rundown: RundownDay[] = [
  {
    day: "Hari ke-1",
    date: "Sabtu, 01 Februari 2026",
    items: [
      {
        time: "06.00",
        agenda: "Kumpul di Gedung F & presensi",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Depan Gedung FILKOM",
      },
      {
        time: "06.30",
        agenda: "Berangkat bersama menuju camp",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Perjalanan",
      },
      {
        time: "09.30",
        agenda: "Tiba di Camping Gayatri Mountain Adventure & registrasi",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Camping Gayatri Mountain Adventure",
      },
      {
        time: "10.00",
        agenda: "Pembukaan dan sambutan",
        pelaksana: "MC & Panitia",
        lokasi: "Area Camp",
      },
      {
        time: "11.00",
        agenda: "Sesi 1 — Beyond Hesitation",
        pelaksana: "Pemateri",
        lokasi: "Area Camp",
      },
      {
        time: "12.00",
        agenda: "ISHOMA",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Area Camp",
      },
      {
        time: "13.00",
        agenda: "Sesi 2 — Dasar-dasar kepemimpinan",
        pelaksana: "Pemateri",
        lokasi: "Area Camp",
      },
      {
        time: "15.00",
        agenda: "Games & team building",
        pelaksana: "Peserta",
        lokasi: "Lapangan",
      },
      {
        time: "17.00",
        agenda: "ISHOMA",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Area Camp",
      },
      {
        time: "19.00",
        agenda: "Api unggun & refleksi malam",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Lapangan",
      },
      {
        time: "21.00",
        agenda: "Istirahat",
        pelaksana: "Peserta",
        lokasi: "Tenda",
      },
    ],
  },
  {
    day: "Hari ke-2",
    date: "Minggu, 02 Februari 2026",
    items: [
      {
        time: "05.00",
        agenda: "Ibadah & senam pagi",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Area Camp",
      },
      {
        time: "06.30",
        agenda: "Sarapan bersama",
        pelaksana: "Peserta",
        lokasi: "Area Camp",
      },
      {
        time: "07.30",
        agenda: "Sesi 3 — Into Action",
        pelaksana: "Pemateri",
        lokasi: "Area Camp",
      },
      {
        time: "09.00",
        agenda: "Lomba antar kelompok",
        pelaksana: "Peserta",
        lokasi: "Lapangan",
      },
      {
        time: "11.30",
        agenda: "Penutupan & pengumuman",
        pelaksana: "MC & Panitia",
        lokasi: "Area Camp",
      },
      {
        time: "12.30",
        agenda: "Bersih-bersih lokasi",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Camping Gayatri Mountain Adventure",
      },
      {
        time: "13.30",
        end: "selesai",
        agenda: "Kembali ke kampus",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Perjalanan",
      },
    ],
  },
];

const totalItems = rundown.reduce((total, day) => total + day.items.length, 0);

function timeRange(item: RundownItem, next?: RundownItem) {
  if (item.end) return `${item.time} — ${item.end}`;
  return next ? `${item.time} — ${next.time}` : item.time;
}

export default function RundownPage() {
  let runningNo = 0;

  return (
    <div className="flex min-h-screen w-full flex-col bg-bg">
      <SiteNav activeLabel="Rundown" />

      <main className="flex-1">
        <section className="px-5 pb-10 pt-14 sm:px-10 lg:px-20">
          <div className="mx-auto flex w-full max-w-[1080px] flex-col items-start gap-4">
            <span className="rounded-[2px] bg-chip px-[10px] py-[6px] font-label text-[9px] text-forest">
              RUNDOWN
            </span>
            <h1 className="max-w-[720px] font-display text-[38px] font-semibold leading-[1.15] text-ink sm:text-[46px] sm:leading-[53px]">
              Rencana lengkap dua hari.
            </h1>
            <p className="max-w-[640px] font-body text-[15px] leading-[26px] text-muted">
              Susunan acara LDKM FILKOM 2026 per hari — lengkap dengan waktu,
              pelaksana, dan lokasi tiap kegiatan.
            </p>
            <div className="flex items-center gap-2 font-body text-[13px] font-semibold text-forest">
              <ListOrdered aria-hidden="true" className="h-[15px] w-[15px]" />
              {totalItems} kegiatan &middot; 2 hari &middot; 01—02 Februari 2026
            </div>
          </div>
        </section>

        <section
          id="rundown"
          className="scroll-mt-[96px] px-5 pb-6 pt-2 sm:px-10 lg:px-20"
        >
          <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-8">
            {rundown.map(({ day, date, items }) => (
              <article key={day}>
                <div className="mb-4 flex flex-col gap-1">
                  <span className="font-label text-[9px] text-forest">
                    {day.toUpperCase()}
                  </span>
                  <h2 className="font-display text-[22px] font-semibold text-ink sm:text-[26px]">
                    {date}
                  </h2>
                </div>

                <div className="overflow-x-auto rounded-[4px] bg-surface shadow-card outline outline-2 outline-line [outline-offset:-1px]">
                  <table className="w-full min-w-[760px] border-collapse text-left">
                    <thead>
                      <tr className="bg-dark">
                        <th
                          scope="col"
                          className="w-[52px] px-4 py-3 font-label text-[9px] text-[#7E9A83]"
                        >
                          NO
                        </th>
                        <th
                          scope="col"
                          className="w-[150px] px-4 py-3 font-label text-[9px] text-[#7E9A83]"
                        >
                          WAKTU
                        </th>
                        <th
                          scope="col"
                          className="px-4 py-3 font-label text-[9px] text-[#7E9A83]"
                        >
                          KEGIATAN
                        </th>
                        <th
                          scope="col"
                          className="w-[200px] px-4 py-3 font-label text-[9px] text-[#7E9A83]"
                        >
                          PELAKSANA / PENGISI ACARA
                        </th>
                        <th
                          scope="col"
                          className="w-[200px] px-4 py-3 font-label text-[9px] text-[#7E9A83]"
                        >
                          LOKASI
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item, index) => {
                        runningNo += 1;
                        return (
                          <tr
                            key={`${item.time}-${item.agenda}`}
                            className={`border-t border-line align-top ${
                              index % 2 === 1 ? "bg-[#FBFDF8]" : ""
                            }`}
                          >
                            <td className="px-4 py-3 font-label text-[10px] text-muted">
                              {runningNo}
                            </td>
                            <td className="whitespace-nowrap px-4 py-3 font-label text-[10px] leading-relaxed text-forest">
                              {timeRange(item, items[index + 1])}
                            </td>
                            <td className="px-4 py-3 font-body text-[13px] font-semibold leading-[21px] text-ink">
                              {item.agenda}
                            </td>
                            <td className="px-4 py-3 font-body text-[13px] leading-[21px] text-muted">
                              {item.pelaksana}
                            </td>
                            <td className="px-4 py-3 font-body text-[13px] leading-[21px] text-muted">
                              {item.lokasi}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="px-5 pb-20 pt-10 sm:px-10 lg:px-20">
          <div className="mx-auto w-full max-w-[1080px]">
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
