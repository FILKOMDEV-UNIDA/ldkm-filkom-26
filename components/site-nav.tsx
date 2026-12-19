import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { PANITIA_WHATSAPP_URL } from "@/lib/panitia";

const navItems = [
  { label: "Beranda", href: "/" },
  { label: "Kelompok", href: "/kelompok" },
  { label: "Rundown", href: "/rundown" },
  { label: "Lomba", href: "/#lomba" },
  { label: "Barang Bawaan", href: "/barang-bawaan" },
  { label: "Peraturan", href: "/peraturan" },
];

export function SiteNav({ activeLabel = "Beranda" }: { activeLabel?: string }) {
  return (
    <header className="sticky top-0 z-50 bg-dark">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-16 w-full items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
          <Image
            src="/ldkm.webp"
            alt="LDKM FILKOM 2026"
            width={48}
            height={48}
            className="h-10 w-auto object-contain sm:h-12"
          />
          <span className="hidden font-label text-[14px] text-on-dark sm:inline">
            LDKM FILKOM 2026
          </span>
        </Link>

        <div className="hidden items-center gap-[26px] lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={
                item.label === activeLabel
                  ? "font-body text-[13px] font-medium text-lime"
                  : "font-body text-[13px] font-medium text-on-dark-muted transition-colors hover:text-on-dark"
              }
            >
              {item.label}
            </Link>
          ))}
        </div>

        <a
          href={PANITIA_WHATSAPP_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="flex shrink-0 items-center gap-[6px] whitespace-nowrap rounded-[3px] bg-lime px-3 py-2 font-body text-[11px] font-bold text-ink shadow-pixel-sm transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:px-4 sm:py-[9px] sm:text-[13px]"
        >
          <MessageCircle aria-hidden="true" className="h-[14px] w-[14px] sm:h-4 sm:w-4" />
          Hubungi Panitia
        </a>
      </nav>
    </header>
  );
}
