import Link from "next/link";

const columns = [
  {
    title: "JELAJAHI",
    links: [
      { label: "Beranda", href: "/" },
      { label: "Kelompok", href: "#kelompok" },
      { label: "Kegiatan", href: "#info" },
      { label: "Rundown", href: "/rundown" },
      { label: "Notice Board", href: "#footer" },
    ],
  },
  {
    title: "LOMBA",
    links: [
      { label: "Lomba Website", href: "#lomba" },
      { label: "Lomba Debat", href: "#lomba" },
      { label: "Lomba Pentas Seni", href: "#lomba" },
      { label: "Ketentuan umum", href: "#info" },
    ],
  },
  {
    title: "BUTUH BANTUAN",
    links: [
      { label: "Help Center", href: "#faq" },
      { label: "WhatsApp panitia", href: "https://wa.me/628120000911" },
      { label: "Instagram @ldkmfilkom", href: "https://instagram.com/ldkmfilkom" },
      { label: "emergency: 0812-0000-911", href: "tel:08120000911" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer id="footer" className="w-full bg-dark px-5 pb-7 sm:px-10 lg:px-20">
      <div className="mx-auto w-full max-w-[1280px]">
        <img
          src="/walker-strip.svg"
          alt=""
          aria-hidden="true"
          width={1280}
          height={88}
          className="h-[88px] w-full"
        />

        <div className="flex flex-col justify-between gap-10 pb-8 pt-10 lg:flex-row lg:gap-10 lg:pt-0">
          <div className="flex w-full flex-col items-start gap-3 lg:w-[380px] lg:shrink-0">
            <div className="flex items-center gap-[10px]">
              <span className="flex h-8 w-8 items-center justify-center rounded-[3px] bg-lime font-display text-[15px] font-bold text-ink">
                LD
              </span>
              <span className="font-label text-[11px] text-on-dark">
                LDKM FILKOM 2026
              </span>
            </div>
            <p className="w-full font-body text-[13px] leading-[22px] text-on-dark-muted">
              Beyond Hesitation, Into Action. Latihan dasar kepemimpinan Fakultas
              Ilmu Komputer, 01—02 Februari 2026 di Panorama Pangrango Camp.
            </p>
          </div>

          {columns.map((column) => (
            <div
              key={column.title}
              className="flex w-full flex-col items-start gap-[10px] lg:w-[220px] lg:shrink-0"
            >
              <h2 className="font-label text-[9px] text-lime">{column.title}</h2>
              {column.links.map((link) =>
                link.href.startsWith("http") || link.href.startsWith("tel") ? (
                  <a
                    key={link.label}
                    href={link.href}
                    className="font-body text-[13px] text-on-dark-muted transition-colors hover:text-on-dark"
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noreferrer noopener"
                        : undefined
                    }
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="font-body text-[13px] text-on-dark-muted transition-colors hover:text-on-dark"
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-card-dark-2 pt-[18px] sm:flex-row sm:items-start sm:justify-between">
          <p className="font-body text-[12px] text-footer-muted">
            © 2026 LDKM FILKOM · dibuat sambil nge-camp
          </p>
          <p className="font-label text-[9px] text-footer-muted">
            press start to begin
          </p>
        </div>
      </div>
    </footer>
  );
}
