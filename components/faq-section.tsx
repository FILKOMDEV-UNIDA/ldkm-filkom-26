import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Kapan dan di mana LDKM FILKOM 2026 dilaksanakan?",
    answer:
      "01—02 Februari 2026 di Camping Gayatri Mountain Adventure, Citeko, Cisarua, Kabupaten Bogor. Titik kumpul pukul 06.00 WIB di Gedung F, lalu berangkat bersama pukul 06.30 WIB.",
  },
  {
    question: "Apa saja yang wajib dibawa?",
    answer:
      "Pakaian ganti 2 set, jaket, alas kaki trekking, jas hujan, alat mandi, obat pribadi, botol minum, senter, power bank, alat tulis, nametag, dan sleeping bag. Checklist lengkap ada di halaman rundown.",
  },
  {
    question: "Bagaimana cara mengetahui kelompok saya?",
    answer:
      "Buka halaman Kelompok, lalu cari namamu atau nama kelompok. Di sana tertera daftar anggota dan mentor pendamping setiap kelompok.",
  },
  {
    question: "Apakah surat izin wajib dikumpulkan?",
    answer:
      "Wajib. Unduh surat izin lewat tombol \"Unduh Surat Izin\" di beranda, minta tanda tangan orang tua atau wali, lalu setorkan ke ketua kelompok sebelum hari-H.",
  },
  {
    question: "Bolehkah membawa kendaraan pribadi?",
    answer:
      "Peserta berangkat bersama menggunakan transportasi yang disiapkan panitia. Kendaraan pribadi tidak disarankan karena lokasi camp berada di jalan menanjak dan area parkir terbatas.",
  },
  {
    question: "Bagaimana jika saya sakit atau punya kondisi khusus?",
    answer:
      "Informasikan sejak awal ke mentor atau panitia agar penanganan bisa disiapkan. Tetap bawa obat pribadi dan hubungi panitia di nomor darurat bila kondisi memburuk.",
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      className="w-full scroll-mt-[38px] bg-bg px-5 py-16 sm:px-10 lg:px-20 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-[1280px] gap-8 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:items-start lg:gap-14">
        <div className="flex flex-col items-start gap-[14px]">
          <span className="rounded-[2px] bg-chip px-[10px] py-[6px] font-label text-[9px] text-forest">
            FAQ
          </span>
          <h2 className="max-w-[420px] font-display text-[38px] font-semibold leading-[1.15] text-ink sm:text-[46px] sm:leading-[53px]">
            Masih ada yang bikin ragu?
          </h2>
          <p className="max-w-[420px] font-body text-[15px] leading-[26px] text-muted">
            Jawaban singkat untuk pertanyaan yang paling sering muncul sebelum
            berangkat ke camp.
          </p>
          <a
            href="https://wa.me/6285771845907"
            target="_blank"
            rel="noreferrer noopener"
            className="mt-1 font-body text-[13px] font-semibold text-forest transition-colors hover:text-ink"
          >
            Masih belum terjawab? Chat panitia
          </a>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map(({ question, answer }) => (
            <details
              key={question}
              className="group rounded-[4px] bg-surface shadow-card outline outline-2 outline-line transition-[transform,box-shadow,outline-color] duration-200 [outline-offset:-1px] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#C9D8C0] hover:outline-forest/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-[18px] [&::-webkit-details-marker]:hidden">
                <span className="font-body text-[15px] font-semibold leading-6 text-ink transition-colors duration-200 group-hover:text-forest">
                  {question}
                </span>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[2px] bg-chip transition-colors duration-200 group-hover:bg-lime">
                  <ChevronDown
                    aria-hidden="true"
                    className="h-4 w-4 text-forest transition-transform duration-200 group-open:rotate-180"
                  />
                </span>
              </summary>
              <p className="px-[18px] pb-[18px] font-body text-[13px] leading-[21px] text-muted">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
