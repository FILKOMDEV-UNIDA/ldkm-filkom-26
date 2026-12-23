import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code,
  MessagesSquare,
  Music,
} from "lucide-react";

const lomba = [
  {
    name: "Lomba Website",
    href: "/lomba/website",
    description:
      "Tantang kreativitas dan kemampuan tim dalam merancang serta membangun sebuah website.",
    tags: ["BUILD YOUR IDEA", "NO AI SLOP"],
    icon: Code,
    iconBg: "bg-lime",
  },
  {
    name: "Lomba Debat",
    href: "/lomba/debat",
    description:
      "Asah pola pikir kritis dan kemampuan berargumentasi melalui adu gagasan.",
    tags: ["PRO VS KONTRA", "CRITICAL THINKING"],
    icon: MessagesSquare,
    iconBg: "bg-coral",
  },
  {
    name: "Pentas Seni",
    href: "/lomba/pentas-seni",
    description:
      "Tunjukkan kreativitas dan kekompakan tim melalui penampilan seni yang menarik.",
    tags: ["FREE EXPRESSION", "CREATIVE PERFORMANCE"],
    icon: Music,
    iconBg: "bg-sun",
  },
];

export function LombaTeaser() {
  return (
    <section
      id="lomba"
      className="w-full scroll-mt-16 bg-bg px-5 py-12 sm:px-10 sm:py-14 lg:px-20 lg:py-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-9">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex flex-col items-start gap-[14px]">
            <span className="rounded-[2px] bg-chip px-[10px] py-[6px] font-label text-[9px] text-forest">
              TIGA ARENA
            </span>
            <h2 className="font-display text-[28px] font-semibold leading-[1.15] text-ink sm:text-[34px] lg:whitespace-nowrap lg:text-[38px]">
             Tiga kegiatan, satu pengalaman.
            </h2>
          </div>
        </div>

        <div className="grid items-stretch gap-[18px] lg:grid-cols-3">
          {lomba.map(
            ({ name, href, description, tags, icon: Icon, iconBg }) => (
              <article
                key={name}
                className="group flex flex-col items-start gap-[14px] rounded-[4px] bg-surface p-6 shadow-card outline outline-2 outline-line transition-[transform,box-shadow,outline-color] duration-200 [outline-offset:-1px] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#C9D8C0] hover:outline-forest/40"
              >
                <span
                  className={`flex h-[38px] w-[38px] items-center justify-center rounded-[3px] transition-transform duration-200 group-hover:scale-105 ${iconBg}`}
                >
                  <Icon aria-hidden="true" className="h-[19px] w-[19px] text-ink" />
                </span>
                <h3 className="font-display text-[26px] font-semibold text-ink transition-colors duration-200 group-hover:text-forest">
                  {name}
                </h3>
                <p className="font-body text-[14px] leading-6 text-muted">
                  {description}
                </p>
                <div className="flex flex-wrap items-center gap-[6px]">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[2px] bg-chip-soft px-2 py-[5px] font-label text-[8px] text-forest"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={href}
                  className="mt-auto flex items-center gap-[6px] font-body text-[13px] font-semibold text-forest transition-colors hover:text-ink"
                >
                  Baca ketentuan
                  <ArrowRight aria-hidden="true" className="h-[13px] w-[13px] text-forest transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
