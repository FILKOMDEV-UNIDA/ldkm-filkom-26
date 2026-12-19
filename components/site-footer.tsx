import Image from "next/image";
import { Instagram, Linkedin, MessageCircle } from "lucide-react";
import { WalkerStrip } from "@/components/walker-strip";
import { PANITIA_WHATSAPP_URL } from "@/lib/panitia";

const socials = [
  {
    label: "Instagram",
    value: "@ldkm.filkom",
    href: "https://www.instagram.com/ldkm.filkom?gwpx=Y3FpdTJyZW9uYXRo",
    icon: Instagram,
  },
  {
    label: "LinkedIn",
    value: "LDKM FILKOM",
    href: "https://www.linkedin.com/company/ldkm-filkom-unida/",
    icon: Linkedin,
  },
  {
    label: "WhatsApp",
    value: "Panitia LDKM",
    href: PANITIA_WHATSAPP_URL,
    icon: MessageCircle,
  },
];

export function SiteFooter() {
  return (
    <footer id="footer" className="w-full bg-dark px-5 pb-7 sm:px-10 lg:px-20">
      <div className="mx-auto w-full max-w-[1280px]">
        <WalkerStrip />

        <div className="flex flex-col justify-between gap-10 pb-8 pt-10 lg:flex-row lg:items-end lg:gap-14 lg:pt-0">
          <div className="flex w-full flex-col items-start gap-3 lg:max-w-[420px]">
            <div className="flex items-center gap-[10px]">
              <Image
                src="/ldkm.webp"
                alt="LDKM FILKOM 2026"
                width={48}
                height={48}
                className="h-10 w-auto object-contain sm:h-12"
              />
              <span className="font-label text-[11px] text-on-dark">
                LDKM FILKOM 2026
              </span>
            </div>
            <p className="w-full font-body text-[13px] leading-[22px] text-on-dark-muted">
              Beyond Hesitation, Into Action. Latihan dasar kepemimpinan Fakultas
              Ilmu Komputer, 01—02 Februari 2026 di Camping Gayatri Mountain
              Adventure.
            </p>
          </div>

          <div className="flex w-full flex-col items-start gap-3 lg:w-auto lg:items-end">
            <h2 className="font-label text-[9px] text-lime">HUBUNGI KAMI</h2>
            <div className="flex w-full flex-wrap gap-2 lg:justify-end">
              {socials.map(({ label, value, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center gap-[10px] rounded-[3px] bg-card-dark px-[14px] py-[10px] outline outline-1 outline-line-dark transition-colors [outline-offset:-1px] hover:bg-dark-2 hover:outline-lime"
                >
                  <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[2px] bg-dark">
                    <Icon aria-hidden="true" className="h-[14px] w-[14px] text-lime" />
                  </span>
                  <span className="flex flex-col">
                    <span className="font-label text-[8px] text-on-dark-muted">
                      {label}
                    </span>
                    <span className="font-body text-[12px] font-semibold text-on-dark">
                      {value}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 border-t border-card-dark-2 pt-[18px] text-center">
          <p className="font-body text-[12px] text-footer-muted">
            © 2026 LDKM FILKOM 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
