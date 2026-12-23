import Link from "next/link";
import { ArrowLeft, Hourglass } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

export function ComingSoon({
  activeLabel,
  title,
  description,
}: {
  activeLabel: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-bg">
      <SiteNav activeLabel={activeLabel} />

      <main className="flex flex-1 items-center justify-center px-5 py-14 sm:px-10 lg:px-20 lg:py-20">
        <section className="mx-auto flex w-full max-w-[720px] flex-col items-center gap-6 rounded-[4px] bg-surface p-7 text-center shadow-card outline outline-2 outline-line [outline-offset:-1px] sm:p-12">
          <span className="flex h-[52px] w-[52px] items-center justify-center rounded-[3px] bg-lime">
            <Hourglass aria-hidden="true" className="h-[24px] w-[24px] text-ink" />
          </span>

          <span className="rounded-[2px] bg-chip px-[10px] py-[6px] font-label text-[9px] text-forest">
            COMING SOON
          </span>

          <h1 className="max-w-[560px] font-display text-[32px] font-semibold leading-[1.1] text-ink sm:text-[46px] sm:leading-[1.05]">
            {title}
          </h1>

          <p className="max-w-[480px] font-body text-[14px] leading-[1.7] text-muted sm:text-[15px]">
            {description}
          </p>

          <div className="flex items-start gap-3 rounded-[3px] bg-chip-soft p-4 text-left">
            <span
              aria-hidden="true"
              className="mt-[7px] h-[6px] w-[6px] shrink-0 bg-forest"
            />
            <p className="font-body text-[13px] leading-[1.65] text-ink">
              Informasi lengkap akan segera diumumkan oleh panitia. Pantau
              terus website dan media sosial LDKM FILKOM 2026, ya!
            </p>
          </div>

          <Link
            href="/"
            className="flex w-full items-center justify-center gap-2 rounded-[3px] bg-lime px-[22px] py-[14px] font-body text-[14px] font-bold text-ink shadow-pixel transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:w-fit"
          >
            <ArrowLeft aria-hidden="true" className="h-[15px] w-[15px]" />
            Kembali ke Beranda
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
