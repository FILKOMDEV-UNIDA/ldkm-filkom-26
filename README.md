# LDKM FILKOM 2026

Website LDKM FILKOM 2026 — *Beyond Hesitation, Into Action.*

Implementasi dimulai dari layar **Beranda** sesuai desain pada dokumen Pencil
`ldkm-filkom-2026.pen`.

## Tech stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Lucide React
- Font: Pixelify Sans, Silkscreen, Plus Jakarta Sans

## Menjalankan

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Struktur

```
app/
  layout.tsx        # font & metadata
  page.tsx          # Beranda
  globals.css
components/
  site-nav.tsx
  hero.tsx
  stats-strip.tsx
  theme-section.tsx
  lomba-teaser.tsx
  kelompok-teaser.tsx
  info-section.tsx
  walker-band.tsx
  site-footer.tsx
public/
  diorama.svg       # ilustrasi pixel camp
  walker-band.webp  # background Walker Band
  walker-strip.svg  # strip pejalan kaki di footer
```

## Catatan

- Layar Beranda sudah diimplementasikan penuh (nav, hero, stats, tema, lomba,
  pencarian kelompok, info, walker band, footer).
- Halaman Kelompok untuk sementara berupa placeholder agar CTA pencarian tidak
  menuju 404.
- Halaman lain (Lomba, Kegiatan, Notice Board, Help Center) belum
  diimplementasikan; tautan navigasi sudah disiapkan untuk tahap berikutnya.
