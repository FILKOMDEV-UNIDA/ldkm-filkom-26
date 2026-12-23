import { Pause, Zap } from "lucide-react";

const cards = [
  {
    no: "01",
    title: "Beyond Hesitation",
    description:
      "Membangun kepercayaan diri, berani menyampaikan pendapat, dan belajar menghadapi hal-hal baru tanpa takut mencoba.",
    icon: Pause,
    iconBg: "bg-coral",
  },
  {
    no: "02",
    title: "Into Action",
    description:
      "Mengubah apa yang sudah dipelajari menjadi tindakan melalui kerja sama, inisiatif, dan tanggung jawab dalam setiap peran.",
    icon: Zap,
    iconBg: "bg-lime",
  },
];

export function ThemeSection() {
  return (
    <section className="w-full bg-bg px-5 pb-16 pt-12 sm:px-10 sm:pb-[88px] sm:pt-14 lg:px-20">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-9">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:gap-14">
          <div className="flex flex-col items-start gap-[14px] lg:flex-1">
            <span className="rounded-[2px] bg-chip px-[10px] py-[6px] font-label text-[9px] text-forest">
              TENTANG LDKM
            </span>
            <h2 className="max-w-[700px] font-display text-[32px] font-semibold leading-[1.15] text-ink sm:text-[46px] sm:leading-[53px]">
              Latihan Dasar Kepemimpinan Mahasiswa 2026
            </h2>
          </div>
          <div className="w-full lg:w-[420px] lg:shrink-0">
            <p className="text-justify font-body text-[15px] leading-[26px] text-muted">
              LDKM FILKOM 2026 merupakan kegiatan pengembangan diri mahasiswa 
              untuk membangun karakter, melatih kepemimpinan, dan memahami pentingnya 
              kerja sama sebagai bekal berproses di lingkungan kampus.
            </p>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {cards.map(({ no, title, description, icon: Icon, iconBg }) => (
            <article
              key={no}
              className="group flex flex-col gap-[14px] rounded-[4px] bg-surface p-5 pb-6 shadow-card outline outline-2 outline-line transition-[transform,box-shadow,outline-color] duration-200 [outline-offset:-1px] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#C9D8C0] hover:outline-forest/40 sm:p-[26px] sm:pb-7"
            >
              <div className="flex w-full items-center justify-between">
                <span className="font-label text-[11px] text-muted">{no}</span>
                <span
                  className={`flex h-[34px] w-[34px] items-center justify-center rounded-[2px] transition-transform duration-200 group-hover:scale-105 ${iconBg}`}
                >
                  <Icon aria-hidden="true" className="h-[17px] w-[17px] text-ink" />
                </span>
              </div>
              <h3 className="font-display text-[26px] font-semibold text-ink transition-colors duration-200 group-hover:text-forest sm:text-[30px]">
                {title}
              </h3>
              <p className="font-body text-[15px] leading-[26px] text-muted">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
