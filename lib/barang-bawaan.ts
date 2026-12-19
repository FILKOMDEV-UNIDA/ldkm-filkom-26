export type BarangBawaanItem = {
  id: string;
  label: string;
  note?: string;
};

export type BarangBawaanGroup = {
  id: string;
  title: string;
  status: "Wajib" | "Optional";
  items: BarangBawaanItem[];
};

export const barangBawaanGroups: BarangBawaanGroup[] = [
  {
    id: "individu-wajib",
    title: "PERLENGKAPAN INDIVIDU",
    status: "Wajib",
    items: [
      { id: "kemeja-putih", label: "Kemeja putih" },
      { id: "celana-rok-bahan-hitam", label: "Celana/rok bahan hitam" },
      {
        id: "baju-pkkmb",
        label: "Baju PKKMB",
        note: "Untuk senam dan games",
      },
      { id: "celana-training", label: "Celana training" },
      { id: "jaket-hoodie", label: "Jaket/hoodie" },
      { id: "pakaian-ganti", label: "Pakaian ganti secukupnya" },
      { id: "sandal", label: "Sandal" },
      { id: "jas-hujan-ponco", label: "Jas hujan/ponco" },
      { id: "alat-mandi", label: "Alat mandi" },
      { id: "alat-salat", label: "Alat salat" },
      {
        id: "obat-pribadi",
        label: "Obat-obatan pribadi",
        note: "Jika diperlukan",
      },
      {
        id: "bekal-hari-pertama",
        label: "Bekal makan siang untuk hari pertama",
      },
      { id: "tempat-minum", label: "Tempat minum" },
      { id: "alat-tulis-catatan", label: "Alat tulis dan buku catatan" },
      { id: "senter", label: "Senter" },
      { id: "kayu-bakar", label: "Kayu bakar" },
    ],
  },
  {
    id: "individu-optional",
    title: "PERLENGKAPAN INDIVIDU",
    status: "Optional",
    items: [
      {
        id: "perlengkapan-tidur",
        label: "Perlengkapan tidur",
        note: "Selimut tipis / sleeping bag",
      },
      { id: "deodorant", label: "Deodorant" },
      { id: "camilan-snack", label: "Camilan/snack" },
    ],
  },
  {
    id: "kelompok-wajib",
    title: "PERLENGKAPAN KELOMPOK",
    status: "Wajib",
    items: [
      {
        id: "yel-yel-jargon",
        label: "Yel-yel dan jargon kelompok",
        note: "Harus semangat dan relevan",
      },
      {
        id: "name-tag-a5",
        label: "Name tag ukuran A5",
        note: "Berisi logo UNIDA, FILKOM, BEM, DPM, LDKM, nama kelompok, nama peserta, NIM, dan foto. Dilaminating serta menggunakan tali sesuai warna kelompok.",
      },
      {
        id: "peralatan-pentas-seni",
        label: "Peralatan pentas seni",
        note: "Disesuaikan dengan kebutuhan penampilan kelompok",
      },
      {
        id: "alas-duduk-tikar",
        label: "Alas duduk (tikar)",
        note: "Disesuaikan dengan kebutuhan kelompok",
      },
    ],
  },
];

export const barangBawaanIds = barangBawaanGroups.flatMap((group) =>
  group.items.map((item) => item.id),
);

export const totalBarangBawaan = barangBawaanIds.length;

export const totalBarangWajib = barangBawaanGroups
  .filter((group) => group.status === "Wajib")
  .reduce((total, group) => total + group.items.length, 0);

export const tipsBarangBawaan = [
  "Bekal makan siang untuk hari pertama siapkan terpisah supaya mudah diambil saat tiba di lokasi.",
  "Name tag A5 dilaminating dan talinya disesuaikan warna kelompok masing-masing.",
  "Checklist di halaman ini tersimpan otomatis di perangkatmu, jadi bisa dilanjutkan kapan saja sebelum berangkat.",
];
