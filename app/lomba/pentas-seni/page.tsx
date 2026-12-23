import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Ban,
  ChevronRight,
  Clock,
  Gavel,
  Info,
  ListChecks,
  Music,
  Trophy,
  Volume2,
} from "lucide-react";
import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "Gelar Karya Malam LDKM — LDKM FILKOM 2026",
  description:
    "Ketentuan lengkap Gelar Karya Malam LDKM FILKOM 2026: durasi, ketentuan penampilan, larangan, audio dan perlengkapan, kriteria penilaian, serta ketentuan penilaian.",
};

const meta = [
  { key: "DURASI", value: "MAKS. 5–12 MENIT" },
  { key: "PENAMPILAN", value: "PER KELOMPOK" },
  { key: "PENILAIAN", value: "4 ASPEK" },
];

const durasi = [
  {
    jenis: "Solo / Puisi",
    durasi: "Maksimal 5 menit",
  },
  {
    jenis: "Band / Musik / Tari",
    durasi: "Maksimal 7–8 menit",
  },
  {
    jenis: "Drama / Teater",
    durasi: "Maksimal 10–12 menit",
  },
  {
    jenis: "Transisi dan Persiapan Panggung",
    durasi: "Maksimal 3–5 menit",
  },
];

const ketentuanPenampilan = [
  "Setiap kelompok mempersiapkan penampilan secara mandiri.",
  "Jenis dan konsep penampilan dibebaskan sesuai kreativitas masing-masing kelompok.",
  "Seluruh materi penampilan harus sopan dan tidak mengandung unsur SARA, perundungan, maupun kata-kata kasar.",
  "Penampilan tidak diperbolehkan mengandung sindiran atau tindakan yang merendahkan pihak lain.",
  "Properti dan perlengkapan yang digunakan harus sederhana serta aman.",
  "Setiap kelompok wajib mengikuti urutan penampilan yang telah ditentukan panitia.",
  "Kelompok berikutnya wajib bersiap di area tunggu sebelum giliran tampil.",
];

const larangan = [
  "Menggunakan api, kembang api, maupun bahan yang menghasilkan asap.",
  "Membawa benda tajam atau properti berbahaya.",
  "Menggunakan cairan licin seperti air atau minyak di area panggung.",
  "Melakukan tindakan yang dapat merusak fasilitas atau lokasi kegiatan.",
  "Menempelkan benda menggunakan paku atau perekat yang dapat merusak permukaan fasilitas.",
  "Menggunakan materi yang mengandung unsur SARA, perundungan, dan kata-kata kasar.",
];

const ketentuanAudio = [
  "Kelompok yang menggunakan musik atau audio wajib menyerahkan file dalam format MP3 kepada panitia sebelum acara.",
  "Penggunaan audio harus melalui perangkat yang disediakan atau dikoordinasikan oleh panitia.",
  "Setiap kelompok bertanggung jawab atas properti dan perlengkapan penampilannya.",
  "Persiapan dan penataan properti harus memperhatikan batas waktu transisi yang telah ditentukan.",
];

const kriteriaPenilaian = [
  {
    aspek: "Eksekusi dan Penampilan",
    bobot: "35%",
    penjelasan:
      "Kualitas penampilan, penguasaan panggung, kepercayaan diri, serta kemampuan menyampaikan pertunjukan.",
  },
  {
    aspek: "Kreativitas dan Kekompakan",
    bobot: "30%",
    penjelasan:
      "Keunikan konsep, pemanfaatan properti, kostum, serta kerja sama antaranggota kelompok.",
  },
  {
    aspek: "Antusiasme Penonton",
    bobot: "25%",
    penjelasan:
      "Kemampuan membangun suasana, menarik perhatian, dan berinteraksi dengan penonton.",
  },
  {
    aspek: "Ketepatan Waktu dan Kepatuhan Aturan",
    bobot: "10%",
    penjelasan:
      "Kesesuaian durasi penampilan serta kepatuhan terhadap seluruh ketentuan yang berlaku.",
  },
];

const ketentuanPenilaian = [
  "Penilaian dilakukan oleh maksimal tiga orang juri.",
  "Setiap aspek penilaian menggunakan skala nilai 1–100.",
  "Nilai akhir merupakan rata-rata dari seluruh nilai juri setelah memperhitungkan bobot masing-masing aspek.",
  "Keputusan juri bersifat final dan tidak dapat diganggu gugat.",
];

function Card({
  no,
  icon: Icon,
  iconBg,
  title,
  children,
}: {
  no: string;
  icon: typeof Music;
  iconBg: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-[18px] rounded-[4px] bg-surface p-5 shadow-card outline outline-2 outline-line [outline-offset:-1px] sm:p-7">
      <div className="flex items-center gap-3 border-b border-line pb-4">
        <span
          className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[3px] ${iconBg}`}
        >
          <Icon aria-hidden="true" className="h-[17px] w-[17px] text-ink" />
        </span>
        <div className="flex min-w-0 flex-col gap-[2px]">
          <span className="font-label text-[8px] text-muted">
            BAGIAN {no}
          </span>
          <h2 className="font-display text-[20px] font-semibold leading-tight text-ink sm:text-[25px]">
            {title}
          </h2>
        </div>
      </div>
      {children}
    </section>
  );
}

function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="flex flex-col gap-[10px]">
      {items.map((item, index) => (
        <li key={item} className="flex gap-3">
          <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[2px] bg-chip font-label text-[8px] text-forest">
            {index + 1}
          </span>
          <p className="font-body text-[14px] leading-[1.65] text-ink">
            {item}
          </p>
        </li>
      ))}
    </ol>
  );
}

export default function PentasSeniPage() {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-bg">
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
              <ChevronRight
                aria-hidden="true"
                className="h-3 w-3 text-[#4E7059]"
              />
              <span className="font-label text-[9px] text-lime">
                PENTAS SENI
              </span>
            </div>

            <h1 className="max-w-[720px] font-display text-[34px] font-semibold leading-[1.08] text-on-dark sm:text-[50px] sm:leading-[1.05] lg:text-[62px]">
              Gelar Karya Malam LDKM.
            </h1>

            <p className="max-w-[640px] font-body text-[15px] leading-[1.7] text-on-dark-muted sm:text-[16px]">
              Gelar Karya Malam menjadi wadah bagi setiap kelompok untuk
              menampilkan kreativitas, bakat, dan kekompakan melalui berbagai
              bentuk pertunjukan.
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
          <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-5 px-5 pb-20 pt-11 sm:px-10 lg:px-20">
            {/* 1. Ketentuan Durasi */}
            <Card
              no="01"
              icon={Clock}
              iconBg="bg-lime"
              title="Ketentuan Durasi"
            >
              <p className="font-body text-[14px] leading-[1.7] text-ink">
                Durasi penampilan disesuaikan dengan jenis pertunjukan:
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {durasi.map((item) => (
                  <div
                    key={item.jenis}
                    className="flex flex-col gap-3 rounded-[3px] bg-chip-soft p-4"
                  >
                    <span className="font-body text-[13.5px] font-bold text-ink">
                      {item.jenis}
                    </span>
                    <span className="w-fit rounded-[2px] bg-forest px-2 py-[5px] font-label text-[8px] text-lime">
                      {item.durasi.toUpperCase()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-3 rounded-[3px] bg-chip p-4">
                <Info
                  aria-hidden="true"
                  className="mt-[2px] h-[15px] w-[15px] shrink-0 text-forest"
                />
                <p className="font-body text-[13px] leading-[1.65] text-ink">
                  Setiap kelompok wajib memperhatikan durasi yang telah
                  ditentukan. Penampilan yang melebihi batas waktu akan
                  dikenakan pengurangan nilai. Panitia berhak menghentikan
                  audio atau mikrofon apabila waktu penampilan telah melewati
                  batas toleransi.
                </p>
              </div>
            </Card>

            {/* 2. Ketentuan Penampilan */}
            <Card
              no="02"
              icon={Music}
              iconBg="bg-sun"
              title="Ketentuan Penampilan"
            >
              <NumberedList items={ketentuanPenampilan} />
            </Card>

            {/* 3. Larangan Selama Gelar Karya */}
            <Card
              no="03"
              icon={Ban}
              iconBg="bg-coral"
              title="Larangan Selama Gelar Karya"
            >
              <p className="font-body text-[14px] leading-[1.7] text-ink">
                Demi menjaga keamanan dan kelancaran kegiatan, peserta
                dilarang:
              </p>
              <NumberedList items={larangan} />
            </Card>

            {/* 4. Ketentuan Audio dan Perlengkapan */}
            <Card
              no="04"
              icon={Volume2}
              iconBg="bg-[#9AD1B0]"
              title="Ketentuan Audio dan Perlengkapan"
            >
              <NumberedList items={ketentuanAudio} />
            </Card>

            {/* 5. Kriteria Penilaian */}
            <Card
              no="05"
              icon={Trophy}
              iconBg="bg-lime"
              title="Kriteria Penilaian"
            >
              <p className="font-body text-[14px] leading-[1.7] text-ink">
                Penampilan akan dinilai berdasarkan empat aspek berikut:
              </p>

              <div className="hidden overflow-x-auto rounded-[3px] outline outline-1 outline-line sm:block">
                <table className="w-full border-collapse text-left">
                  <thead className="bg-dark">
                    <tr>
                      <th className="px-3 py-3 font-label text-[8px] text-lime sm:px-4">
                        ASPEK PENILAIAN
                      </th>
                      <th className="w-[110px] px-3 py-3 text-right font-label text-[8px] text-lime sm:px-4">
                        BOBOT
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {kriteriaPenilaian.map((row, index) => (
                      <tr
                        key={row.aspek}
                        className={`border-t border-[#EDF1E7] ${
                          index % 2 === 1 ? "bg-[#FBFDF8]" : "bg-surface"
                        }`}
                      >
                        <td className="px-3 py-3 font-body text-[13.5px] font-semibold text-ink sm:px-4">
                          {row.aspek}
                        </td>
                        <td className="px-3 py-3 text-right font-display text-[16px] font-semibold text-forest sm:px-4">
                          {row.bobot}
                        </td>
                      </tr>
                    ))}
                    <tr className="border-t border-line bg-chip-soft">
                      <td className="px-3 py-3 font-body text-[13.5px] font-bold text-ink sm:px-4">
                        Total
                      </td>
                      <td className="px-3 py-3 text-right font-display text-[16px] font-semibold text-forest sm:px-4">
                        100%
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <ul className="flex flex-col gap-2 sm:hidden">
                {kriteriaPenilaian.map((row) => (
                  <li
                    key={row.aspek}
                    className="flex flex-col gap-2 rounded-[3px] bg-chip-soft p-3.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-body text-[13.5px] font-semibold text-ink">
                        {row.aspek}
                      </span>
                      <span className="shrink-0 font-display text-[16px] font-semibold text-forest">
                        {row.bobot}
                      </span>
                    </div>
                  </li>
                ))}
                <li className="flex items-center justify-between rounded-[3px] bg-chip p-3.5">
                  <span className="font-body text-[13.5px] font-bold text-ink">
                    Total
                  </span>
                  <span className="font-display text-[16px] font-semibold text-forest">
                    100%
                  </span>
                </li>
              </ul>

              <div className="flex flex-col gap-3 border-t border-line pt-5">
                <h3 className="font-label text-[10px] text-forest">
                  PENJELASAN ASPEK PENILAIAN
                </h3>
                <ol className="flex flex-col gap-3">
                  {kriteriaPenilaian.map((row) => (
                    <li key={row.aspek} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-[6px] w-[6px] shrink-0 bg-forest"
                      />
                      <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                        <p className="font-body text-[13.5px] font-bold text-ink">
                          {row.aspek}:
                        </p>
                        <p className="font-body text-[13px] leading-[1.6] text-muted">
                          {row.penjelasan}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Card>

            {/* 6. Ketentuan Penilaian */}
            <Card
              no="06"
              icon={Gavel}
              iconBg="bg-[#9AD1B0]"
              title="Ketentuan Penilaian"
            >
              <NumberedList items={ketentuanPenilaian} />
            </Card>

            <div className="flex items-start gap-3 rounded-[4px] bg-dark p-5">
              <Info
                aria-hidden="true"
                className="mt-[2px] h-[16px] w-[16px] shrink-0 text-lime"
              />
              <p className="font-body text-[13.5px] leading-[1.65] text-on-dark-muted">
                <span className="font-bold text-on-dark">Catatan:</span>{" "}
                Seluruh kelompok diharapkan mempersiapkan penampilannya dengan
                baik, menjaga sportivitas, dan mengutamakan keamanan selama
                kegiatan berlangsung.
              </p>
            </div>

            <div className="flex pt-2">
              <Link
                href="/"
                className="flex w-full items-center justify-center gap-2 rounded-[3px] bg-lime px-[22px] py-[14px] font-body text-[14px] font-bold text-ink shadow-pixel transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:w-fit"
              >
                <ArrowLeft aria-hidden="true" className="h-[15px] w-[15px]" />
                Kembali ke Beranda
              </Link>
            </div>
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
              href="/lomba/website"
              className="flex items-center gap-2 rounded-[3px] px-[14px] py-[10px] font-body text-[13px] font-semibold text-on-dark outline outline-2 outline-line-dark [outline-offset:-1px] transition-colors hover:bg-card-dark"
            >
              Lomba Website
              <ArrowUpRight aria-hidden="true" className="h-[13px] w-[13px]" />
            </Link>
            <Link
              href="/lomba/debat"
              className="flex items-center gap-2 rounded-[3px] px-[14px] py-[10px] font-body text-[13px] font-semibold text-on-dark outline outline-2 outline-line-dark [outline-offset:-1px] transition-colors hover:bg-card-dark"
            >
              Lomba Debat
              <ArrowUpRight aria-hidden="true" className="h-[13px] w-[13px]" />
            </Link>
          </div>

          <Link
            href="/#lomba"
            className="flex w-fit items-center gap-2 rounded-[3px] bg-lime px-4 py-[11px] font-body text-[13px] font-bold text-ink shadow-pixel-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Lihat Semua Lomba
            <ArrowUpRight aria-hidden="true" className="h-[14px] w-[14px]" />
          </Link>
        </div>
      </footer>
    </div>
  );
}
