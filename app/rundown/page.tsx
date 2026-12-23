import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ListOrdered } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { ComingSoon } from "@/components/coming-soon";

// Tampilkan halaman coming soon dulu; ubah ke false untuk mengaktifkan konten lengkap.
const COMING_SOON = true;

export const metadata: Metadata = {
  title: "Rundown — LDKM FILKOM 2026",
  description:
    "Susunan acara LDKM FILKOM 2026 dua hari satu malam",
};

type RundownItem = {
  time: string;
  end: string;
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
    date: "Senin, 01 Februari 2027",
    items: [
      {
        time: "05.30",
        end: "07.00",
        agenda: "Persiapan Keberangkatan",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Depan Gedung FILKOM",
      },
      {
        time: "07.00",
        end: "09.00",
        agenda: "Keberangkatan",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Perjalanan",
      },
      {
        time: "09.00",
        end: "09.10",
        agenda: "Pembukaan",
        pelaksana: "MC",
        lokasi: "Aula",
      },
      {
        time: "09.10",
        end: "09.20",
        agenda: "Pembacaan Doa dan Ayat Suci Al-Qur'an",
        pelaksana: "Petugas",
        lokasi: "Aula",
      },
      {
        time: "09.20",
        end: "09.25",
        agenda: "Sambutan Ketua Pelaksana",
        pelaksana: "Irman Prasetya",
        lokasi: "Aula",
      },
      {
        time: "09.25",
        end: "09.30",
        agenda: "Sambutan Ketua BEM FILKOM",
        pelaksana: "Arinda Setyo Rini",
        lokasi: "Aula",
      },
      {
        time: "09.30",
        end: "09.35",
        agenda: "Sambutan Ketua Program Studi",
        pelaksana: "Ketua Program Studi Ilmu Komputer",
        lokasi: "Aula",
      },
      {
        time: "09.35",
        end: "09.40",
        agenda: "Sambutan Wakil Dekan II",
        pelaksana: "Aisah Rini Susanti, S.T., M.Kom.",
        lokasi: "Aula",
      },
      {
        time: "09.40",
        end: "09.45",
        agenda: "Sambutan Wakil Dekan I",
        pelaksana: "Muhammad Encep, S.Kom., M.T.I., MTA.",
        lokasi: "Aula",
      },
      {
        time: "09.45",
        end: "09.50",
        agenda: "Sambutan Dekan FILKOM",
        pelaksana: "Dr. Ir. H. Himmatul Miftah, M.Si., MPM.",
        lokasi: "Aula",
      },
      {
        time: "09.50",
        end: "10.00",
        agenda: "Penutupan Pembukaan dan Dokumentasi",
        pelaksana: "MC & Panitia",
        lokasi: "Aula",
      },
      {
        time: "10.00",
        end: "10.15",
        agenda: "Pengarahan Teknis Perlombaan",
        pelaksana: "Panitia",
        lokasi: "Aula",
      },
      {
        time: "10.15",
        end: "10.20",
        agenda: "Persiapan Presentasi Website",
        pelaksana: "Peserta",
        lokasi: "Aula",
      },
      {
        time: "10.20",
        end: "12.00",
        agenda: "Presentasi Website (Sesi 1)",
        pelaksana: "Peserta",
        lokasi: "Aula",
      },
      {
        time: "12.00",
        end: "13.00",
        agenda: "ISHOMA",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Aula",
      },
      {
        time: "13.00",
        end: "13.50",
        agenda: "Presentasi Website (Sesi 2)",
        pelaksana: "Peserta",
        lokasi: "Aula",
      },
      {
        time: "13.50",
        end: "13.55",
        agenda: "Persiapan Lomba Debat",
        pelaksana: "Peserta",
        lokasi: "Aula",
      },
      {
        time: "13.55",
        end: "15.00",
        agenda: "Lomba Debat (Sesi 1)",
        pelaksana: "Peserta",
        lokasi: "Aula",
      },
      {
        time: "15.00",
        end: "15.30",
        agenda: "Sholat Ashar",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Aula",
      },
      {
        time: "15.30",
        end: "17.45",
        agenda: "Lomba Debat (Sesi 2)",
        pelaksana: "Peserta",
        lokasi: "Aula",
      },
      {
        time: "17.45",
        end: "18.20",
        agenda: "Sholat Maghrib",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Aula",
      },
      {
        time: "18.20",
        end: "19.00",
        agenda: "Makan Malam",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Aula",
      },
      {
        time: "19.00",
        end: "19.30",
        agenda: "Sholat Isya",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Aula",
      },
      {
        time: "19.30",
        end: "20.00",
        agenda: "Pengenalan Ormawa",
        pelaksana: "BEM & DPM FILKOM",
        lokasi: "Aula",
      },
      {
        time: "20.00",
        end: "20.30",
        agenda: "Persiapan Pentas Seni",
        pelaksana: "Peserta",
        lokasi: "Aula",
      },
      {
        time: "20.30",
        end: "22.00",
        agenda: "Pentas Seni",
        pelaksana: "Peserta",
        lokasi: "Lapangan",
      },
      {
        time: "22.00",
        end: "23.00",
        agenda: "Problem Solving",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Lapangan",
      },
      {
        time: "23.00",
        end: "04.30",
        agenda: "Istirahat",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Tenda",
      },
    ],
  },
  {
    day: "Hari ke-2",
    date: "Selasa, 02 Februari 2027",
    items: [
      {
        time: "04.30",
        end: "05.30",
        agenda: "Sholat Subuh dan Mengaji",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Aula",
      },
      {
        time: "05.30",
        end: "06.30",
        agenda: "Persiapan dan Olahraga Pagi",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Lapangan",
      },
      {
        time: "06.30",
        end: "07.00",
        agenda: "Sarapan",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Aula",
      },
      {
        time: "07.00",
        end: "09.30",
        agenda: "Outbound dan Games",
        pelaksana: "Peserta",
        lokasi: "Lapangan",
      },
      {
        time: "09.30",
        end: "10.30",
        agenda: "Bersih-bersih dan Persiapan Penutupan",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Area Camp",
      },
      {
        time: "10.30",
        end: "11.00",
        agenda: "Pengumuman Pemenang Lomba",
        pelaksana: "Panitia",
        lokasi: "Aula",
      },
      {
        time: "11.00",
        end: "11.30",
        agenda: "Penutupan Acara",
        pelaksana: "MC",
        lokasi: "Aula",
      },
      {
        time: "11.30",
        end: "12.00",
        agenda: "Makan Bersama",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Aula",
      },
      {
        time: "12.00",
        end: "Selesai",
        agenda: "Kembali ke Kampus",
        pelaksana: "Seluruh Peserta & Panitia",
        lokasi: "Perjalanan",
      },
    ],
  },
];

const totalItems = rundown.reduce((total, day) => total + day.items.length, 0);

function timeRange(item: RundownItem) {
  return `${item.time} — ${item.end}`;
}

export default function RundownPage() {
  if (COMING_SOON) {
    return (
      <ComingSoon
        activeLabel="Rundown"
        title="Rundown Segera Hadir"
        description="Susunan acara lengkap LDKM FILKOM 2026 sedang disiapkan oleh panitia. Nantikan informasi jadwalnya di sini."
      />
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-bg">
      <SiteNav activeLabel="Rundown" />

      <main className="flex-1">
        <section className="px-5 pb-10 pt-14 sm:px-10 lg:px-20">
          <div className="mx-auto flex w-full max-w-[1080px] flex-col items-start gap-4">
            <span className="rounded-[2px] bg-chip px-[10px] py-[6px] font-label text-[9px] text-forest">
              RUNDOWN
            </span>
            <h1 className="max-w-[720px] font-display text-[32px] font-semibold leading-[1.15] text-ink sm:text-[46px] sm:leading-[53px]">
              Rencana lengkap dua hari.
            </h1>
            <p className="max-w-[640px] font-body text-[15px] leading-[26px] text-muted">
              Susunan acara LDKM FILKOM 2026 per hari — lengkap dengan waktu,
              pelaksana, dan lokasi tiap kegiatan.
            </p>
            <div className="flex flex-wrap items-center gap-2 font-body text-[13px] font-semibold text-forest">
              <ListOrdered aria-hidden="true" className="h-[15px] w-[15px] shrink-0" />
              <span>{totalItems} kegiatan &middot; 2 hari &middot; 01—02 Februari 2027</span>
            </div>
          </div>
        </section>

        <section
          id="rundown"
          className="scroll-mt-[96px] px-5 pb-6 pt-2 sm:px-10 lg:px-20"
        >
          <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-8">
            {rundown.map(({ day, date, items }, dayIndex) => {
              const startNo =
                rundown
                  .slice(0, dayIndex)
                  .reduce((total, item) => total + item.items.length, 0) + 1;

              return (
                <article key={day}>
                  <div className="mb-4 flex flex-col gap-1">
                    <span className="font-label text-[9px] text-forest">
                      {day.toUpperCase()}
                    </span>
                    <h2 className="font-display text-[20px] font-semibold text-ink sm:text-[26px]">
                      {date}
                    </h2>
                  </div>

                  <div className="flex flex-col gap-3 lg:hidden">
                    {items.map((item, index) => (
                      <article
                        key={`${item.time}-${item.agenda}`}
                        className="flex flex-col gap-3 rounded-[4px] bg-surface p-4 shadow-card outline outline-2 outline-line [outline-offset:-1px]"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="rounded-[2px] bg-chip px-2 py-[5px] font-label text-[9px] text-forest">
                            {timeRange(item)}
                          </span>
                          <span className="font-label text-[8px] text-muted">
                            #{startNo + index}
                          </span>
                        </div>
                        <h3 className="font-body text-[14px] font-semibold leading-[1.5] text-ink">
                          {item.agenda}
                        </h3>
                        <dl className="flex flex-col gap-1.5 border-t border-line pt-3 font-body text-[12.5px] leading-[1.6]">
                          <div className="flex gap-2">
                            <dt className="w-[76px] shrink-0 pt-[2px] font-label text-[8px] text-muted">
                              PELAKSANA
                            </dt>
                            <dd className="min-w-0 flex-1 text-muted">
                              {item.pelaksana}
                            </dd>
                          </div>
                          <div className="flex gap-2">
                            <dt className="w-[76px] shrink-0 pt-[2px] font-label text-[8px] text-muted">
                              LOKASI
                            </dt>
                            <dd className="min-w-0 flex-1 text-muted">
                              {item.lokasi}
                            </dd>
                          </div>
                        </dl>
                      </article>
                    ))}
                  </div>

                  <div className="hidden overflow-x-auto rounded-[4px] bg-surface shadow-card outline outline-2 outline-line [outline-offset:-1px] lg:block">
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
                        {items.map((item, index) => (
                          <tr
                            key={`${item.time}-${item.agenda}`}
                            className={`border-t border-line align-top ${
                              index % 2 === 1 ? "bg-[#FBFDF8]" : ""
                            }`}
                          >
                            <td className="px-4 py-3 font-label text-[10px] text-muted">
                              {startNo + index}
                            </td>
                            <td className="whitespace-nowrap px-4 py-3 font-label text-[10px] leading-relaxed text-forest">
                              {timeRange(item)}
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
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="px-5 pb-20 pt-10 sm:px-10 lg:px-20">
          <div className="mx-auto w-full max-w-[1080px]">
            <Link
              href="/"
              className="flex w-full items-center justify-center gap-2 rounded-[3px] bg-lime px-[22px] py-[14px] font-body text-[14px] font-bold text-ink shadow-pixel transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:w-fit"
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
