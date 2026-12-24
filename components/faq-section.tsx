import { ChevronDown } from "lucide-react";
import { PANITIA_WHATSAPP_URL } from "@/lib/panitia";

// Tampilkan info tanggal dan lokasi coming soon dulu; ubah ke false untuk mengaktifkan konten lengkap.
const COMING_SOON = true;

const faqs = 
[
  {
    question: "Kapan dan di mana LDKM FILKOM 2026 dilaksanakan?",
    answer: COMING_SOON
      ? "COMING SOON — Informasi tanggal, lokasi, dan titik kumpul akan segera diumumkan oleh panitia. Pantau terus website dan media sosial LDKM FILKOM 2026, ya!"
      : "01—02 Februari 2026 di Camping Gayatri Mountain Adventure, Citeko, Cisarua, Kabupaten Bogor. Titik kumpul pukul 06.00 WIB di depan gedung FILKOM.",
  },
  {
    question: "Apakah peserta wajib mengikuti seluruh rangkaian kegiatan?",
    answer:
      "Ya. Seluruh peserta diwajibkan mengikuti rangkaian kegiatan LDKM dari awal hingga akhir sesuai jadwal yang telah ditentukan panitia.",
  },
  {
    question: "Bagaimana cara mengetahui kelompok saya?",
    answer:
      "Buka halaman Kelompok, lalu cari namamu atau nama kelompok. Di sana tertera daftar anggota dan mentor pendamping setiap kelompok.",
  },
  {
  question: "Apakah peserta diperbolehkan membawa HP dan alat elektronik lainnya?",
  answer:
    "Peserta hanya diperbolehkan membawa HP. Seluruh HP akan dikumpulkan oleh panitia setibanya di lokasi dan dikembalikan setelah seluruh rangkaian LDKM selesai. Peserta tidak diperkenankan membawa laptop, tablet, atau alat elektronik lainnya.",
  },
  {
    question: "Bolehkah membawa kendaraan pribadi?",
    answer:
      "Peserta berangkat bersama menggunakan transportasi yang disiapkan panitia. Peserta tidak diperkenankan membawa kendaraan pribadi demi kelancaran dan koordinasi keberangkatan seluruh peserta.",
  },
  {
    question: "Bagaimana jika saya sakit atau punya kondisi khusus?",
    answer:
      "Informasikan kondisi kesehatan tertentu kepada mentor atau panitia sebelum kegiatan dan bawa obat-obatan pribadi yang diperlukan. Pastikan kondisi kesehatan tetap terjaga selama kegiatan berlangsung.",
  },
]

export function FaqSection() {
  return (
    <section
      id="faq"
      className="w-full scroll-mt-16 bg-dark px-5 py-14 sm:px-10 sm:py-16 lg:px-20 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-[1280px] gap-8 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:items-start lg:gap-14">
        <div className="flex flex-col items-start gap-[14px]">
          <span className="rounded-[2px] bg-card-dark px-[10px] py-[6px] font-label text-[9px] text-lime">
            FAQ
          </span>
          <h2 className="max-w-[420px] font-display text-[32px] font-semibold leading-[1.15] text-on-dark sm:text-[46px] sm:leading-[53px]">
            Masih ada yang ingin kamu tanyakan?
          </h2>
          <p className="max-w-[420px] font-body text-[15px] leading-[26px] text-on-dark-muted">
            Temukan jawaban atas pertanyaan seputar persiapan dan pelaksanaan LDKM sebelum berangkat ke camp.
          </p>
          <a
            href="https://wa.me/6281292452787"
            target="_blank"
            rel="noreferrer noopener"
            className="mt-1 font-body text-[13px] font-semibold text-lime transition-colors hover:text-white"
          >
            Masih belum terjawab? Hubungi panitia
          </a>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map(({ question, answer }) => (
            <details
              key={question}
              className="group rounded-[4px] bg-dark-2 outline outline-2 outline-line-dark-2 transition-[transform,background-color,outline-color] duration-200 [outline-offset:-1px] hover:-translate-y-0.5 hover:bg-card-dark hover:outline-lime"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 [&::-webkit-details-marker]:hidden sm:gap-4 sm:p-[18px]">
                <span className="font-body text-[14px] font-semibold leading-6 text-on-dark transition-colors duration-200 group-hover:text-lime sm:text-[15px]">
                  {question}
                </span>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[2px] bg-card-dark transition-colors duration-200 group-hover:bg-lime">
                  <ChevronDown
                    aria-hidden="true"
                    className="h-4 w-4 text-lime transition-transform duration-200 group-hover:text-ink group-open:rotate-180"
                  />
                </span>
              </summary>
              <p className="px-4 pb-4 font-body text-[13px] leading-[21px] text-on-dark-muted sm:px-[18px] sm:pb-[18px]">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
