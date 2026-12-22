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

        <div className="flex flex-col gap-6 pb-6 pt-8 sm:gap-8 sm:pb-8 sm:pt-10 lg:flex-row lg:items-start lg:justify-between lg:gap-14 lg:pt-0">
          <div className="flex w-full flex-col items-start gap-3 lg:max-w-[420px]">
            <div className="flex items-center gap-[10px] lg:h-12">
              <Image
                src="/ldkm.webp"
                alt="LDKM FILKOM 2026"
                width={48}
                height={48}
                className="h-10 w-auto object-contain sm:h-12"
              />
              <span className="font-label text-[13px] text-on-dark">
                LDKM FILKOM 2026
              </span>
            </div>
            <p className="w-full text-left font-body text-[13px] leading-[23px] text-on-dark-muted sm:text-justify">
              Latihan dasar kepemimpinan Fakultas Ilmu Komputer,
              <br />
              01—02 Februari 2027 di Camping Gayatri Mountain Adventure.
            </p>
          </div>

          <div className="flex w-full flex-col items-start gap-3 lg:w-auto lg:items-end">
            <h2 className="font-label text-[13px] text-lime lg:flex lg:h-12 lg:items-center">
              HUBUNGI KAMI
            </h2>
            <div className="flex w-full flex-wrap gap-2 lg:justify-end">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  title={label}
                  className="group flex h-[46px] w-[46px] items-center justify-center rounded-[3px] bg-card-dark outline outline-1 outline-line-dark transition-colors [outline-offset:-1px] hover:bg-dark-2 hover:outline-lime"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-[19px] w-[19px] text-lime transition-transform group-hover:-translate-y-0.5"
                  />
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
