import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Bot,
  CalendarClock,
  ChevronRight,
  Code2,
  ExternalLink,
  GitBranch,
  Info,
  LayoutTemplate,
  ListChecks,
  Presentation,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "Lomba Website & Presentasi — LDKM FILKOM 2026",
  description:
    "Ketentuan lengkap Lomba Website & Presentasi Website LDKM FILKOM 2026: tujuan, waktu, teknologi, ketentuan umum, penggunaan AI, teknis pengerjaan, presentasi, dan aspek penilaian.",
};

const GITHUB_ORG_URL = "https://github.com/FILKOMDEV-UNIDA";
const GITHUB_EXAMPLE_URL = "https://github.com/FILKOMDEV-UNIDA/nexus-26.git";
const WINNER_URL = "https://nalar.netlify.app/";

const meta = [
  { key: "DURASI", value: "± 30 HARI" },
  { key: "PRESENTASI", value: "10 + 5 MENIT" },
  { key: "TIM", value: "PER KELOMPOK" },
];

const tujuan = [
  "Melatih kreativitas, kemampuan berpikir kritis, dan keterampilan dasar pengembangan website peserta LDKM.",
  "Mendorong kerja sama dan pembagian tugas antara anggota kelompok dalam menyelesaikan proyek.",
  "Mengenalkan proses pengembangan website menggunakan teknologi dan tools yang relevan.",
  "Menjadi wadah bagi setiap kelompok untuk menunjukkan hasil karya melalui presentasi website pada kegiatan LDKM.",
];

const waktuPraLdkm = [
  "Pembagian ketentuan teknis dan arahan pengerjaan website.",
  "Pengerjaan dan pengembangan website oleh masing-masing kelompok.",
  "Durasi pengerjaan website: ± 30 hari.",
];

const waktuHariH = [
  "Presentasi hasil website oleh setiap kelompok.",
  "Demonstrasi website di hadapan dewan juri.",
  "Penilaian langsung oleh dewan juri.",
];

const ketentuanUmum = [
  "Website dikerjakan selama masa pra-LDKM dengan durasi ± 1 (satu) bulan.",
  "Tema website bebas dan ditentukan oleh masing-masing kelompok.",
  "Website wajib mengangkat satu topik, gagasan, solusi, atau informasi yang dianggap penting dan bermanfaat.",
  "Website wajib berbentuk landing page dengan minimal 1 (satu) halaman.",
  "Setiap kelompok wajib mengembangkan website secara mandiri dan tidak diperbolehkan melakukan plagiarisme.",
  "Penggunaan template, komponen, maupun referensi dari sumber lain diperbolehkan selama dilakukan penyesuaian dan pengembangan lebih lanjut.",
  "Seluruh konten website harus bersifat informatif, sopan, dan tidak mengandung unsur SARA maupun konten yang melanggar norma.",
  "Website harus dapat diakses dan berjalan dengan baik saat dipresentasikan.",
  "Seluruh anggota kelompok wajib berkontribusi dalam proses pengerjaan website.",
  "Setiap anggota kelompok wajib mencantumkan foto dirinya pada bagian profil anggota kelompok di dalam website.",
];

const ketentuanAi = [
  "Penggunaan Artificial Intelligence (AI) selama proses pengembangan website diperbolehkan sebagai alat bantu.",
  "Setiap penggunaan AI, baik untuk penulisan kode, desain, pembuatan konten, maupun debugging, harus dapat dipertanggungjawabkan oleh kelompok.",
  "Anggota kelompok wajib memahami kode, fitur, dan komponen website yang dibuat dengan bantuan AI.",
  "Penggunaan AI tidak boleh dilakukan secara mentah tanpa proses penyesuaian, evaluasi, dan pengembangan lebih lanjut.",
  "Hasil website tidak boleh sekadar menampilkan desain generik atau konten buatan AI tanpa identitas, kreativitas, dan kontribusi nyata dari kelompok (AI Slop).",
  "Dewan juri berhak memberikan pertanyaan terkait proses pengembangan dan penggunaan AI selama pengerjaan website.",
];

const repositoryItems = [
  "Seluruh repository kelompok telah disediakan melalui organisasi GitHub FILKOMDEV UNIDA.",
  "Setiap kelompok akan mendapatkan repository masing-masing untuk menyimpan dan mengembangkan proyek website.",
  "Perwakilan kelompok wajib mengumpulkan username GitHub seluruh anggota kepada panitia untuk ditambahkan sebagai kolaborator pada repository kelompok.",
  "Seluruh proses pengerjaan dan pembaruan kode wajib dilakukan melalui repository GitHub yang telah disediakan.",
  "Setiap anggota kelompok diharapkan berkontribusi melalui aktivitas pengembangan dan commit pada repository.",
  "Repository menjadi salah satu bahan pertimbangan dalam penilaian kontribusi dan proses pengerjaan website.",
];

const kontribusiItems = [
  "Seluruh anggota kelompok wajib mengambil bagian dalam proses pengembangan website.",
  "Setiap anggota wajib mencantumkan foto dirinya masing-masing pada bagian profil anggota kelompok di website.",
  "Setiap anggota diharapkan memiliki kontribusi yang jelas, baik dalam pengembangan kode, desain UI/UX, penyusunan konten, maupun aspek pendukung lainnya.",
  "Setiap anggota harus memahami hasil pekerjaan kelompok dan mampu menjelaskan kontribusinya masing-masing.",
];

const strukturWebsite = [
  {
    no: "1",
    section: "Navbar",
    ketentuan:
      "Memuat navigasi atau menu yang mengarah ke setiap section. Navigasi harus berfungsi dengan baik.",
  },
  {
    no: "2",
    section: "Hero",
    ketentuan:
      "Memuat judul utama, slogan, atau headline yang menggambarkan identitas website. Dapat dilengkapi gambar, ilustrasi, dan tombol CTA.",
  },
  {
    no: "3",
    section: "Content",
    ketentuan:
      "Memuat informasi utama sesuai topik website. Dapat berupa deskripsi, showcase, gallery, layanan, fitur, atau informasi pendukung lainnya.",
  },
  {
    no: "4",
    section: "About Us / Our Team",
    ketentuan:
      "Memuat nama, foto, dan deskripsi singkat seluruh anggota kelompok.",
  },
  {
    no: "5",
    section: "Footer",
    ketentuan:
      "Memuat informasi tambahan seperti kontak, media sosial, credit, atau hak cipta.",
  },
];

const ketentuanPresentasi = [
  "Setiap kelompok wajib mempresentasikan hasil website pada hari pelaksanaan LDKM.",
  "Seluruh anggota kelompok wajib terlibat aktif dan mendapatkan bagian untuk mempresentasikan hasil website.",
  "Presentasi dilakukan secara langsung di hadapan dewan juri.",
  "Kelompok wajib memastikan website dapat diakses dan didemonstrasikan dengan baik.",
  "Setiap anggota wajib memahami konsep, proses pengembangan, dan hasil website yang dipresentasikan.",
];

const sistematikaPresentasi = [
  {
    title: "Pembukaan",
    description: "Perkenalan anggota kelompok.",
  },
  {
    title: "Konsep Website",
    description:
      "Penjelasan ide, tema, tujuan, dan alasan pemilihan konsep.",
  },
  {
    title: "Demonstrasi Website",
    description:
      "Menampilkan hasil website, struktur halaman, fitur, serta teknologi yang digunakan.",
  },
  {
    title: "Proses Pengembangan",
    description:
      "Penjelasan pembagian tugas, kontribusi anggota, dan penggunaan teknologi maupun AI.",
  },
  {
    title: "Penutup",
    description: "Kesimpulan dan penyampaian hasil akhir website.",
  },
];

const aspekPenilaian = [
  {
    no: "1",
    aspect: "Kreativitas dan Ide",
    indicator: "Keunikan gagasan, konsep, dan identitas website.",
  },
  {
    no: "2",
    aspect: "UI/UX Design",
    indicator:
      "Tampilan visual, konsistensi desain, responsivitas, dan kemudahan penggunaan.",
  },
  {
    no: "3",
    aspect: "Fungsionalitas",
    indicator:
      "Fungsi navigasi, fitur, interaksi, dan kelancaran website.",
  },
  {
    no: "4",
    aspect: "Kualitas Pengembangan",
    indicator:
      "Struktur kode, implementasi teknologi, dan kerapian pengerjaan.",
  },
  {
    no: "5",
    aspect: "Kerja Sama Tim",
    indicator: "Pembagian tugas dan kontribusi setiap anggota.",
  },
  {
    no: "6",
    aspect: "Presentasi dan Pemahaman",
    indicator:
      "Kemampuan menjelaskan konsep, demonstrasi, serta menjawab pertanyaan dewan juri.",
  },
];

function Card({
  no,
  icon: Icon,
  iconBg,
  title,
  children,
}: {
  no: string;
  icon: typeof Target;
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

function NumberedList({
  items,
  start = 1,
}: {
  items: string[];
  start?: number;
}) {
  return (
    <ol className="flex flex-col gap-[10px]">
      {items.map((item, index) => (
        <li key={item} className="flex gap-3">
          <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[2px] bg-chip font-label text-[8px] text-forest">
            {start + index}
          </span>
          <p className="font-body text-[14px] leading-[1.65] text-ink">
            {item}
          </p>
        </li>
      ))}
    </ol>
  );
}

function SubHeading({
  letter,
  title,
}: {
  letter: string;
  title: string;
}) {
  return (
    <h3 className="flex items-center gap-2 font-label text-[10px] text-forest">
      <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[2px] bg-forest text-[9px] text-lime">
        {letter}
      </span>
      {title.toUpperCase()}
    </h3>
  );
}

export default function LombaWebsitePage() {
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
                LOMBA WEBSITE
              </span>
            </div>

            <h1 className="max-w-[720px] font-display text-[34px] font-semibold leading-[1.08] text-on-dark sm:text-[50px] sm:leading-[1.05] lg:text-[62px]">
              Ketentuan Lomba Website &amp; Presentasi Website.
            </h1>

            <p className="max-w-[640px] font-body text-[15px] leading-[1.7] text-on-dark-muted sm:text-[16px]">
              Rancang, bangun, dan presentasikan website kelompokmu. Dari ide,
              kode, sampai panggung — semua dikerjakan bersama selama ± 30 hari.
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
            {/* 1. Tujuan Kegiatan */}
            <Card
              no="01"
              icon={Target}
              iconBg="bg-lime"
              title="Tujuan Kegiatan"
            >
              <ol className="grid gap-3 sm:grid-cols-2">
                {tujuan.map((item, index) => (
                  <li
                    key={item}
                    className="flex gap-3 rounded-[3px] bg-chip-soft p-4"
                  >
                    <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[2px] bg-forest font-label text-[8px] text-lime">
                      {index + 1}
                    </span>
                    <p className="font-body text-[13.5px] leading-[1.65] text-ink">
                      {item}
                    </p>
                  </li>
                ))}
              </ol>
            </Card>

            {/* 2. Waktu Kegiatan */}
            <Card
              no="02"
              icon={CalendarClock}
              iconBg="bg-sun"
              title="Waktu Kegiatan"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-3 rounded-[3px] bg-chip-soft p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-[2px] bg-forest px-2 py-[5px] font-label text-[8px] text-lime">
                      PRA-LDKM
                    </span>
                    <span className="font-body text-[12px] font-semibold text-forest">
                      ± 1 Bulan Sebelum Acara
                    </span>
                  </div>
                  <ul className="flex flex-col gap-[10px]">
                    {waktuPraLdkm.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[7px] h-[6px] w-[6px] shrink-0 bg-forest"
                        />
                        <p className="font-body text-[14px] leading-[1.6] text-ink">
                          {item}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3 rounded-[3px] bg-chip-soft p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-[2px] bg-forest px-2 py-[5px] font-label text-[8px] text-lime">
                      HARI-H
                    </span>
                    <span className="font-body text-[12px] font-semibold text-forest">
                      Pelaksanaan LDKM
                    </span>
                  </div>
                  <ul className="flex flex-col gap-[10px]">
                    {waktuHariH.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[7px] h-[6px] w-[6px] shrink-0 bg-forest"
                        />
                        <p className="font-body text-[14px] leading-[1.6] text-ink">
                          {item}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>

            {/* 3. Teknologi dan Tools */}
            <Card
              no="03"
              icon={Code2}
              iconBg="bg-[#9AD1B0]"
              title="Teknologi dan Tools"
            >
              <p className="font-body text-[14px] leading-[1.7] text-ink">
                Peserta diberikan kebebasan menggunakan teknologi dan tools
                pengembangan website.
              </p>
              <div className="rounded-[3px] bg-chip p-4 outline outline-1 outline-line">
                <p className="font-body text-[14px] leading-[1.7] text-ink">
                  Tidak ada batasan penggunaan framework maupun library, selama
                  teknologi yang digunakan dapat dipahami dan
                  dipertanggungjawabkan oleh anggota kelompok.
                </p>
              </div>
            </Card>

            {/* 4. Ketentuan Umum */}
            <Card
              no="04"
              icon={ListChecks}
              iconBg="bg-lime"
              title="Ketentuan Umum"
            >
              <NumberedList items={ketentuanUmum} />
            </Card>

            {/* 5. Ketentuan Penggunaan AI */}
            <Card
              no="05"
              icon={Bot}
              iconBg="bg-coral"
              title="Ketentuan Penggunaan AI"
            >
              <NumberedList items={ketentuanAi} />
              <div className="flex items-start gap-3 rounded-[3px] bg-dark p-4">
                <Info
                  aria-hidden="true"
                  className="mt-[2px] h-[15px] w-[15px] shrink-0 text-lime"
                />
                <p className="font-body text-[13px] leading-[1.65] text-on-dark-muted">
                  AI boleh digunakan sebagai alat bantu, tetapi kelompok wajib
                  memahami dan mempertanggungjawabkan setiap bagian yang
                  dihasilkan.
                </p>
              </div>
            </Card>

            {/* 6. Teknis Pengerjaan Website */}
            <Card
              no="06"
              icon={LayoutTemplate}
              iconBg="bg-sun"
              title="Teknis Pengerjaan Website"
            >
              <div className="flex flex-col gap-4">
                <SubHeading letter="A" title="Repository GitHub" />
                <NumberedList items={repositoryItems} />

                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href={GITHUB_ORG_URL}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-3 rounded-[3px] bg-dark p-4 transition-colors hover:bg-dark-2"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[2px] bg-card-dark">
                        <GitBranch
                          aria-hidden="true"
                          className="h-[15px] w-[15px] text-lime"
                        />
                      </span>
                      <div className="flex min-w-0 flex-col gap-[2px]">
                        <span className="font-label text-[8px] text-[#7E9A83]">
                          GITHUB ORGANIZATION
                        </span>
                        <span className="truncate font-body text-[12.5px] font-semibold text-on-dark">
                          FILKOMDEV-UNIDA
                        </span>
                      </div>
                    </div>
                    <ExternalLink
                      aria-hidden="true"
                      className="h-[14px] w-[14px] shrink-0 text-lime transition-transform group-hover:-translate-y-0.5"
                    />
                  </a>

                  <a
                    href={GITHUB_EXAMPLE_URL}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-3 rounded-[3px] bg-chip-soft p-4 outline outline-1 outline-line transition-colors hover:outline-forest/50"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[2px] bg-chip">
                        <GitBranch
                          aria-hidden="true"
                          className="h-[15px] w-[15px] text-forest"
                        />
                      </span>
                      <div className="flex min-w-0 flex-col gap-[2px]">
                        <span className="font-label text-[8px] text-muted">
                          CONTOH REPOSITORY
                        </span>
                        <span className="truncate font-body text-[12.5px] font-semibold text-ink">
                          nexus-26.git
                        </span>
                      </div>
                    </div>
                    <ExternalLink
                      aria-hidden="true"
                      className="h-[14px] w-[14px] shrink-0 text-forest transition-transform group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>

                <div className="mt-2 flex flex-col gap-4 border-t border-line pt-5">
                  <SubHeading letter="B" title="Kontribusi Anggota" />
                  <NumberedList items={kontribusiItems} />
                </div>

                <div className="mt-2 flex flex-col gap-4 border-t border-line pt-5">
                  <SubHeading letter="C" title="Struktur Website" />
                  <p className="font-body text-[14px] leading-[1.7] text-ink">
                    Website wajib memiliki struktur dan section berikut:
                  </p>

                  <div className="hidden overflow-x-auto rounded-[3px] outline outline-1 outline-line sm:block">
                    <table className="w-full border-collapse text-left">
                      <thead className="bg-dark">
                        <tr>
                          <th className="w-[52px] px-3 py-3 font-label text-[8px] text-lime sm:w-[64px] sm:px-4">
                            NO.
                          </th>
                          <th className="w-[150px] px-3 py-3 font-label text-[8px] text-lime sm:w-[200px] sm:px-4">
                            SECTION
                          </th>
                          <th className="px-3 py-3 font-label text-[8px] text-lime sm:px-4">
                            KETENTUAN
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {strukturWebsite.map((row, index) => (
                          <tr
                            key={row.no}
                            className={`border-t border-[#EDF1E7] ${
                              index % 2 === 1 ? "bg-[#FBFDF8]" : "bg-surface"
                            }`}
                          >
                            <td className="px-3 py-3 font-label text-[9px] text-muted sm:px-4">
                              {row.no}
                            </td>
                            <td className="px-3 py-3 font-body text-[13.5px] font-semibold text-ink sm:px-4">
                              {row.section}
                            </td>
                            <td className="px-3 py-3 font-body text-[13px] leading-[1.6] text-muted sm:px-4">
                              {row.ketentuan}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <ul className="flex flex-col gap-2 sm:hidden">
                    {strukturWebsite.map((row) => (
                      <li
                        key={row.no}
                        className="flex flex-col gap-2 rounded-[3px] bg-chip-soft p-3.5"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-[2px] bg-forest font-label text-[8px] text-lime">
                            {row.no}
                          </span>
                          <span className="font-body text-[13.5px] font-semibold text-ink">
                            {row.section}
                          </span>
                        </div>
                        <p className="font-body text-[12.5px] leading-[1.6] text-muted">
                          {row.ketentuan}
                        </p>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-start gap-3 rounded-[3px] bg-chip p-4">
                    <Info
                      aria-hidden="true"
                      className="mt-[2px] h-[15px] w-[15px] shrink-0 text-forest"
                    />
                    <p className="font-body text-[13px] leading-[1.65] text-ink">
                      <span className="font-bold">Catatan:</span> Kelompok
                      diperbolehkan menambahkan section lain sesuai kebutuhan
                      dan konsep website masing-masing, selama seluruh struktur
                      wajib tetap tersedia.
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* 7. Ketentuan Presentasi Website */}
            <Card
              no="07"
              icon={Presentation}
              iconBg="bg-[#9AD1B0]"
              title="Ketentuan Presentasi Website"
            >
              <NumberedList items={ketentuanPresentasi} />

              <div className="grid gap-4 md:grid-cols-[280px_minmax(0,1fr)]">
                <div className="flex flex-col gap-4 rounded-[3px] bg-dark p-5">
                  <h3 className="font-label text-[9px] text-lime">
                    DURASI PRESENTASI
                  </h3>
                  <div className="flex items-end justify-between gap-3 border-b border-[#2B4433] pb-3">
                    <span className="font-body text-[13px] text-on-dark">
                      Presentasi
                    </span>
                    <span className="font-display text-[26px] font-semibold leading-none text-lime">
                      10
                      <span className="ml-1 text-[11px] text-on-dark-muted">
                        menit
                      </span>
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <span className="font-body text-[13px] text-on-dark">
                      Sesi tanya jawab
                    </span>
                    <span className="font-display text-[26px] font-semibold leading-none text-lime">
                      5
                      <span className="ml-1 text-[11px] text-on-dark-muted">
                        menit
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-4 rounded-[3px] bg-chip-soft p-5">
                  <h3 className="font-label text-[9px] text-forest">
                    SISTEMATIKA PRESENTASI
                  </h3>
                  <ol className="flex flex-col gap-3">
                    {sistematikaPresentasi.map((item, index) => (
                      <li key={item.title} className="flex gap-3">
                        <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[2px] bg-forest font-label text-[8px] text-lime">
                          {index + 1}
                        </span>
                        <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                          <p className="font-body text-[13.5px] font-bold text-ink">
                            {item.title}
                          </p>
                          <p className="font-body text-[13px] leading-[1.6] text-muted">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </Card>

            {/* 8. Aspek Penilaian */}
            <Card
              no="08"
              icon={Trophy}
              iconBg="bg-lime"
              title="Aspek Penilaian"
            >
              <p className="font-body text-[14px] leading-[1.7] text-ink">
                Penilaian dilakukan oleh dewan juri berdasarkan beberapa aspek
                berikut:
              </p>

              <div className="hidden overflow-x-auto rounded-[3px] outline outline-1 outline-line sm:block">
                <table className="w-full border-collapse text-left">
                  <thead className="bg-dark">
                    <tr>
                      <th className="w-[52px] px-3 py-3 font-label text-[8px] text-lime sm:w-[64px] sm:px-4">
                        NO.
                      </th>
                      <th className="w-[170px] px-3 py-3 font-label text-[8px] text-lime sm:w-[220px] sm:px-4">
                        ASPEK PENILAIAN
                      </th>
                      <th className="px-3 py-3 font-label text-[8px] text-lime sm:px-4">
                        INDIKATOR
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {aspekPenilaian.map((row, index) => (
                      <tr
                        key={row.no}
                        className={`border-t border-[#EDF1E7] ${
                          index % 2 === 1 ? "bg-[#FBFDF8]" : "bg-surface"
                        }`}
                      >
                        <td className="px-3 py-3 font-label text-[9px] text-muted sm:px-4">
                          {row.no}
                        </td>
                        <td className="px-3 py-3 font-body text-[13.5px] font-semibold text-ink sm:px-4">
                          {row.aspect}
                        </td>
                        <td className="px-3 py-3 font-body text-[13px] leading-[1.6] text-muted sm:px-4">
                          {row.indicator}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <ul className="flex flex-col gap-2 sm:hidden">
                {aspekPenilaian.map((row) => (
                  <li
                    key={row.no}
                    className="flex flex-col gap-2 rounded-[3px] bg-chip-soft p-3.5"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-[2px] bg-forest font-label text-[8px] text-lime">
                        {row.no}
                      </span>
                      <span className="font-body text-[13.5px] font-semibold text-ink">
                        {row.aspect}
                      </span>
                    </div>
                    <p className="font-body text-[12.5px] leading-[1.6] text-muted">
                      {row.indicator}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="flex items-start gap-4 rounded-[4px] bg-dark p-5">
                <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[3px] bg-card-dark">
                  <Users
                    aria-hidden="true"
                    className="h-[16px] w-[16px] text-lime"
                  />
                </span>
                <div className="flex min-w-0 flex-col gap-2">
                  <h3 className="font-label text-[9px] text-lime">
                    KETENTUAN TAMBAHAN
                  </h3>
                  <p className="font-body text-[13.5px] leading-[1.65] text-on-dark-muted">
                    Dewan juri berhak memberikan pertanyaan kepada anggota
                    kelompok untuk memastikan pemahaman terhadap website yang
                    telah dikembangkan, termasuk kode, fitur, teknologi, dan
                    penggunaan AI.
                  </p>
                </div>
              </div>
            </Card>

            <Card
              no="09"
              icon={Trophy}
              iconBg="bg-sun"
              title="Pemenang Lomba Website LDKM 2025"
            >
              <p className="font-body text-[14px] leading-[1.7] text-ink">
                Jadikan referensi tampilan, struktur, dan kualitas pengerjaan
                untuk persiapan website kelompokmu.
              </p>

              <a
                href={WINNER_URL}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Kunjungi website NALAR, pemenang Lomba Website LDKM 2025 (terbuka di tab baru)"
                className="group flex flex-col gap-3 rounded-[3px] bg-chip-soft p-3 outline outline-1 outline-line transition-colors hover:outline-forest/50 focus-visible:outline-2 focus-visible:outline-forest"
              >
                <div className="overflow-hidden rounded-[2px] bg-surface outline outline-1 outline-line">
                  <Image
                    src="/assets/nalar.png"
                    alt="Tampilan website NALAR, pemenang Lomba Website"
                    width={1520}
                    height={830}
                    className="h-auto w-full"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 flex-col gap-[3px]">
                    <span className="w-fit rounded-[2px] bg-lime px-2 py-[5px] font-label text-[8px] text-ink">
                      LDKM 2025
                    </span>
                    <span className="font-body text-[14px] font-bold text-ink">
                      NALAR
                    </span>
                    <span className="truncate font-body text-[12.5px] text-muted">
                      {WINNER_URL}
                    </span>
                  </div>
                  <span className="flex items-center gap-2 rounded-[3px] bg-dark px-4 py-[11px] font-body text-[13px] font-bold text-lime">
                    Kunjungi Website
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-[14px] w-[14px] transition-transform group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </a>
            </Card>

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
              href="/lomba/debat"
              className="flex items-center gap-2 rounded-[3px] px-[14px] py-[10px] font-body text-[13px] font-semibold text-on-dark outline outline-2 outline-line-dark [outline-offset:-1px] transition-colors hover:bg-card-dark"
            >
              Lomba Debat
              <ArrowUpRight aria-hidden="true" className="h-[13px] w-[13px]" />
            </Link>
            <Link
              href="/lomba/pentas-seni"
              className="flex items-center gap-2 rounded-[3px] px-[14px] py-[10px] font-body text-[13px] font-semibold text-on-dark outline outline-2 outline-line-dark [outline-offset:-1px] transition-colors hover:bg-card-dark"
            >
              Pentas Seni
              <ArrowUpRight aria-hidden="true" className="h-[13px] w-[13px]" />
            </Link>
          </div>

          <a
            href={GITHUB_ORG_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="flex w-fit items-center gap-2 rounded-[3px] bg-lime px-4 py-[11px] font-body text-[13px] font-bold text-ink shadow-pixel-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Buka GitHub Organisasi
            <ArrowUpRight aria-hidden="true" className="h-[14px] w-[14px]" />
          </a>
        </div>
      </footer>
    </div>
  );
}
