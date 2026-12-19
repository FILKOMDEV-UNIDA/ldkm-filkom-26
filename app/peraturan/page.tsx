import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ScrollText, ShieldAlert } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Peraturan — LDKM FILKOM 2026",
  description:
    "Peraturan selama LDKM FILKOM 2026: barang bawaan dan penampilan, kedisiplinan dan sikap, kebersihan dan tanggung jawab, serta kesehatan dan keselamatan.",
};

const peraturan = [
  {
    huruf: "A",
    title: "Barang Bawaan dan Penampilan",
    items: [
      "Dilarang membawa atau menggunakan rokok, vape, alkohol, narkoba, serta zat berbahaya lainnya.",
      "Dilarang membawa senjata tajam, korek api, atau benda lain yang berpotensi membahayakan.",
      "Dilarang membawa laptop, tablet, konsol permainan (game console), speaker, headset berukuran besar, atau kamera profesional.",
      "Penggunaan make-up dibatasi hanya pada bedak dan lip tint.",
      "Dilarang mengenakan perhiasan atau aksesori yang tidak diperlukan selama kegiatan.",
    ],
  },
  {
    huruf: "B",
    title: "Kedisiplinan dan Sikap",
    items: [
      "Wajib mengikuti seluruh rangkaian kegiatan dari awal hingga akhir.",
      "Wajib hadir tepat waktu sesuai jadwal yang telah ditentukan.",
      "Dilarang menggunakan ponsel selama kegiatan berlangsung tanpa izin panitia.",
      "Wajib mengikuti arahan dan instruksi panitia selama kegiatan.",
      "Dilarang meninggalkan lokasi kegiatan atau kelompok tanpa izin panitia.",
      "Dilarang membuat keributan, mengganggu peserta lain, atau menunjukkan perilaku tidak sopan.",
      "Dilarang melakukan perundungan (bullying), intimidasi, diskriminasi, maupun kekerasan fisik dan verbal.",
      "Wajib menjaga sikap, tutur kata, dan menghormati seluruh peserta maupun panitia.",
    ],
  },
  {
    huruf: "C",
    title: "Kebersihan dan Tanggung Jawab",
    items: [
      "Wajib menjaga kebersihan lingkungan dan membuang sampah pada tempatnya.",
      "Dilarang merusak, menyalahgunakan, atau menggunakan fasilitas tanpa izin.",
      "Wajib menjaga barang pribadi dan bertanggung jawab atas barang bawaan masing-masing.",
      "Wajib menjaga fasilitas dan perlengkapan yang disediakan selama kegiatan.",
    ],
  },
  {
    huruf: "D",
    title: "Kesehatan dan Keselamatan",
    items: [
      "Wajib menjaga kondisi kesehatan dan segera melaporkan kepada panitia apabila mengalami gangguan kesehatan atau keadaan darurat.",
      "Dilarang melakukan aktivitas di luar agenda yang telah ditentukan tanpa sepengetahuan panitia.",
    ],
  },
];

const totalPeraturan = peraturan.reduce(
  (total, section) => total + section.items.length,
  0,
);

const penutup =
  "Setiap peserta wajib menaati seluruh peraturan yang telah ditetapkan. Pelanggaran terhadap peraturan dapat dikenakan sanksi sesuai dengan ketentuan panitia.";

export default function PeraturanPage() {
  let runningNo = 0;

  return (
    <div className="flex min-h-screen w-full flex-col bg-bg">
      <SiteNav activeLabel="Peraturan" />

      <main className="flex-1">
        <section className="px-5 pb-10 pt-14 sm:px-10 lg:px-20">
          <div className="mx-auto flex w-full max-w-[960px] flex-col items-start gap-4">
            <span className="rounded-[2px] bg-chip px-[10px] py-[6px] font-label text-[9px] text-forest">
              PERATURAN
            </span>
            <h1 className="max-w-[720px] font-display text-[38px] font-semibold leading-[1.15] text-ink sm:text-[46px] sm:leading-[53px]">
              Peraturan selama LDKM.
            </h1>
            <p className="max-w-[640px] font-body text-[15px] leading-[26px] text-muted">
              Seluruh peserta LDKM FILKOM 2026 wajib mematuhi peraturan berikut
              demi menjaga keamanan, ketertiban, kedisiplinan, dan kelancaran
              kegiatan.
            </p>
            <div className="flex items-center gap-2 font-body text-[13px] font-semibold text-forest">
              <ScrollText aria-hidden="true" className="h-[15px] w-[15px]" />
              {totalPeraturan} peraturan &middot; 4 bagian &middot; berlaku
              untuk semua peserta
            </div>
          </div>
        </section>

        <section className="px-5 pb-6 pt-2 sm:px-10 lg:px-20">
          <div className="mx-auto grid w-full max-w-[960px] gap-[18px] lg:grid-cols-2">
            {peraturan.map(({ huruf, title, items }) => (
              <article
                key={huruf}
                className="flex flex-col gap-4 rounded-[4px] bg-surface p-6 shadow-card outline outline-2 outline-line [outline-offset:-1px]"
              >
                <div className="flex items-center gap-3 border-b border-line pb-4">
                  <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[3px] bg-dark font-label text-[12px] text-lime">
                    {huruf}
                  </span>
                  <h2 className="font-display text-[22px] font-semibold text-ink">
                    {title}
                  </h2>
                </div>
                <ol className="flex flex-col gap-[10px]">
                  {items.map((item) => {
                    runningNo += 1;
                    return (
                      <li
                        key={item}
                        className="flex items-start gap-3 font-body text-[13px] leading-[21px] text-muted"
                      >
                        <span className="w-6 shrink-0 font-label text-[10px] leading-[21px] text-forest">
                          {runningNo}.
                        </span>
                        <span className="min-w-0 flex-1">{item}</span>
                      </li>
                    );
                  })}
                </ol>
              </article>
            ))}

            <article className="flex items-start gap-4 rounded-[4px] bg-dark p-6 sm:p-7 lg:col-span-2">
              <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[3px] bg-card-dark">
                <ShieldAlert
                  aria-hidden="true"
                  className="h-[17px] w-[17px] text-lime"
                />
              </span>
              <div className="flex min-w-0 flex-col gap-2">
                <h2 className="font-label text-[9px] text-lime">SANKSI</h2>
                <p className="font-body text-[15px] font-bold leading-[26px] text-on-dark sm:text-[16px] sm:leading-[27px]">
                  {penutup}
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="px-5 pb-20 pt-4 sm:px-10 lg:px-20">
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
