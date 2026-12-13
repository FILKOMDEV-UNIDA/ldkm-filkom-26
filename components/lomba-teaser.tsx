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
    tags: ["BUILD YOUR IDEA", "NO FRAMEWORK"],
    icon: Code,
    iconBg: "bg-lime",
  },
  {
    name: "Lomba Debat",
    href: "#info",
    description:
      "Sampaikan pendapat, susun argumen, dan latih kemampuan berpikir kritis melalui diskusi dan adu gagasan.",
    tags: ["PRO VS KONTRA", "CRITICAL THINKING"],
    icon: MessagesSquare,
    iconBg: "bg-coral",
  },
  {
    name: "Pentas Seni",
    href: "#info",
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
      className="w-full scroll-mt-[38px] bg-dark px-5 py-14 sm:px-10 lg:px-20 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-9">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex flex-col items-start gap-[14px]">
            <span className="rounded-[2px] bg-card-dark px-[10px] py-[6px] font-label text-[9px] text-lime">
              TIGA ARENA
            </span>
            <h2 className="max-w-[660px] font-display text-[38px] font-semibold leading-[1.15] text-on-dark sm:text-[46px] sm:leading-[53px]">
             Tiga kegiatan, satu pengalaman.
            </h2>
          </div>
          <Link
            href="#info"
            className="flex w-fit items-center gap-2 rounded-[3px] px-[18px] py-3 font-body text-[13px] font-semibold text-on-dark outline outline-2 outline-line-dark [outline-offset:-1px] transition-colors hover:bg-card-dark"
          >
            Semua ketentuan
            <ArrowUpRight aria-hidden="true" className="h-[14px] w-[14px]" />
          </Link>
        </div>

        <div className="grid items-stretch gap-[18px] lg:grid-cols-3">
          {lomba.map(
            ({ name, href, description, tags, icon: Icon, iconBg }) => (
              <article
                key={name}
                className="group flex flex-col items-start gap-[14px] rounded-[4px] bg-dark-2 p-6 outline outline-2 outline-line-dark-2 transition-[transform,background-color,outline-color] duration-200 [outline-offset:-1px] hover:-translate-y-0.5 hover:bg-card-dark hover:outline-lime"
              >
                <span
                  className={`flex h-[38px] w-[38px] items-center justify-center rounded-[3px] transition-transform duration-200 group-hover:scale-105 ${iconBg}`}
                >
                  <Icon aria-hidden="true" className="h-[19px] w-[19px] text-ink" />
                </span>
                <h3 className="font-display text-[26px] font-semibold text-on-dark">
                  {name}
                </h3>
                <p className="font-body text-[14px] leading-6 text-on-dark-muted">
                  {description}
                </p>
                <div className="flex flex-wrap items-center gap-[6px]">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[2px] bg-card-dark-2 px-2 py-[5px] font-label text-[8px] text-lime"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={href}
                  className="mt-auto flex items-center gap-[6px] font-body text-[13px] font-semibold text-on-dark transition-colors hover:text-white"
                >
                  Baca ketentuan
                  <ArrowRight aria-hidden="true" className="h-[13px] w-[13px] text-lime transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
