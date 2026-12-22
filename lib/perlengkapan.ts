export type PerlengkapanItem = {
  id: string;
  label: string;
  note?: string;
};

export type PerlengkapanGroup = {
  id: string;
  title: string;
  status: "Wajib" | "Optional";
  items: PerlengkapanItem[];
};

export const perlengkapanGroups: PerlengkapanGroup[] = [
  {
    id: "individu-wajib",
    title: "PERLENGKAPAN INDIVIDU",
    status: "Wajib",
    items: [
      { id: "kemeja-putih", label: "Kemeja putih" },
      { id: "celana-rok-bahan-hitam", label: "Celana/rok bahan hitam" },
      { id: "baju-pkkmb", label: "Baju PKKMB" },
      { id: "celana-training", label: "Celana training" },
      { id: "jaket-hoodie", label: "Jaket/hoodie" },
      { id: "pakaian-ganti", label: "Pakaian ganti secukupnya" },
      { id: "sandal", label: "Sandal" },
      { id: "jas-hujan-ponco", label: "Jas hujan/ponco" },
      { id: "alat-mandi", label: "Alat mandi" },
      { id: "alat-salat", label: "Alat salat" },
      { id: "obat-pribadi", label: "Obat-obatan pribadi" },
      { id: "tempat-minum", label: "Tempat minum" },
      { id: "alat-tulis-catatan", label: "Alat tulis dan buku catatan" },
      { id: "senter", label: "Senter" },
      { id: "camilan-snack", label: "Camilan/snack (opsional)" },
      { id: "plastik-baju-kotor", label: "Plastik untuk baju kotor (opsional)" },
    ],
  },
  {
    id: "kelompok-wajib",
    title: "PERLENGKAPAN KELOMPOK",
    status: "Wajib",
    items: [
      {
        id: "name-tag-a4-horizontal",
        label: "Name tag ukuran A4 horizontal",
        note: "Berisi logo UNIDA, FILKOM, BEM, DPM, LDKM, nama kelompok, nama peserta, NIM, dan foto. Dilaminating serta menggunakan tali sesuai warna kelompok.",
      },
      {
        id: "slayer-kelompok",
        label: "Slayer kelompok",
        note: "Menggunakan slayer sesuai dengan warna masing-masing kelompok. Contoh desain akan dilampirkan.",
      },
      {
        id: "yel-yel-jargon",
        label: "Yel-yel dan jargon kelompok",
        note: "Harus semangat dan relevan",
      },
      {
        id: "peralatan-pentas-seni",
        label: "Peralatan pentas seni",
        note: "Disesuaikan dengan kebutuhan penampilan kelompok",
      },
      {
        id: "alas-duduk",
        label: "Alas duduk",
        note: "Disesuaikan dengan kebutuhan kelompok",
      },
    ],
  },
];

export const perlengkapanIds = perlengkapanGroups.flatMap((group) =>
  group.items.map((item) => item.id),
);

export const totalPerlengkapan = perlengkapanIds.length;

export const totalPerlengkapanWajib = perlengkapanGroups
  .filter((group) => group.status === "Wajib")
  .reduce((total, group) => total + group.items.length, 0);

export const tipsPerlengkapan = [
  "Seluruh perlengkapan yang tercantum dalam daftar wajib dibawa selama kegiatan LDKM.",
  "Peserta tidak diperkenankan membawa barang di luar daftar perlengkapan yang telah ditentukan.",
  "Progres checklist tersimpan otomatis di perangkat yang digunakan, sehingga bisa dilanjutkan kapan saja.",
];
