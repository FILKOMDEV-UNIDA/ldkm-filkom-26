"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, MessageCircle, X } from "lucide-react";
import { PANITIA_WHATSAPP_URL } from "@/lib/panitia";

const navItems = [
  { label: "Beranda", href: "/" },
  { label: "Kelompok", href: "/kelompok" },
  { label: "Rundown", href: "/rundown" },
  { label: "Lomba", href: "/#lomba" },
  { label: "Perlengkapan", href: "/perlengkapan" },
  { label: "Peraturan", href: "/peraturan" },
];

export function SiteNav({ activeLabel = "Beranda" }: { activeLabel?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-dark">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-16 w-full items-center justify-between gap-2 px-5 sm:px-8 lg:px-12"
      >
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3"
          onClick={() => setOpen(false)}
        >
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

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={PANITIA_WHATSAPP_URL}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Hubungi Panitia"
            className="flex h-10 w-10 shrink-0 items-center justify-center gap-[6px] rounded-[3px] bg-lime font-body text-[11px] font-bold text-ink shadow-pixel-sm transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:h-auto sm:w-auto sm:px-4 sm:py-[9px] sm:text-[13px]"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            <span className="hidden sm:inline">Hubungi Panitia</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] bg-card-dark text-on-dark outline outline-1 outline-line-dark transition-colors hover:text-lime focus-visible:outline-lime lg:hidden"
          >
            {open ? (
              <X aria-hidden="true" className="h-[18px] w-[18px]" />
            ) : (
              <Menu aria-hidden="true" className="h-[18px] w-[18px]" />
            )}
          </button>
        </div>
      </nav>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-line-dark bg-dark px-5 pb-5 pt-2 sm:px-8 lg:hidden"
        >
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={
                    item.label === activeLabel
                      ? "flex items-center justify-between border-b border-line-dark py-3.5 font-body text-[14px] font-semibold text-lime"
                      : "flex items-center justify-between border-b border-line-dark py-3.5 font-body text-[14px] font-medium text-on-dark-muted transition-colors hover:text-on-dark"
                  }
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
