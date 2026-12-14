export type BarangBawaanGroup = {
  title: string;
  items: string[];
};

export const barangBawaanGroups: BarangBawaanGroup[] = [
  {
    title: "PAKAIAN & PERLENGKAPAN",
    items: [
      "Pakaian ganti 2 set",
      "Jaket / pakaian hangat",
      "Alas kaki trekking",
      "Jas hujan",
      "Nametag & atribut kelompok",
      "Sleeping bag / matras",
    ],
  },
  {
    title: "ALAT MANDI & KESEHATAN",
    items: ["Alat mandi", "Obat pribadi"],
  },
  {
    title: "PENDUKUNG KEGIATAN",
    items: ["Botol minum", "Senter / headlamp", "Power bank", "Alat tulis"],
  },
];

export const barangBawaan = barangBawaanGroups.flatMap((group) => group.items);

export const tipsBarangBawaan = [
  "Bawa semuanya dalam satu tas yang mudah dijangkau.",
  "Barang berharga sebaiknya dititipkan, jangan bawa barang berlebihan.",
  "Beri label nama pada barang bawaan agar tidak tertukar.",
];
