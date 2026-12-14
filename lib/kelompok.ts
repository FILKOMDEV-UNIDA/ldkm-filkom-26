export type Kelompok = {
  no: string;
  name: string;
  slug: string;
  mentor: string;
  initials: string;
  wa: string;
  accent: "lime" | "sun";
  members: string[];
};

const data: (Omit<Kelompok, "slug" | "members" | "wa"> & { members: string })[] = [
  {
    no: "01",
    name: "Nexus",
    mentor: "Ikhsan",
    initials: "IK",
    accent: "lime",
    members:
      "Aditya Rahman · Bunga Larasati · Citra Anindya · Dimas Prakoso · Eka Nuraini · Fajar Nugroho · Gita Pertiwi",
  },
  {
    no: "02",
    name: "Packet",
    mentor: "Ken",
    initials: "KE",
    accent: "sun",
    members:
      "Hafiz Ramadhan · Intan Permatasari · Joko Setiawan · Kirana Dewi · Luthfi Hakim · Maura Safitri · Naufal Arif",
  },
  {
    no: "03",
    name: "Router",
    mentor: "Aji",
    initials: "AJ",
    accent: "lime",
    members:
      "Oryza Maharani · Pramudya Yudha · Qonita Azzahra · Rizal Maulana · Salsabila Putri · Tegar Wibowo · Umi Kalsum",
  },
  {
    no: "04",
    name: "Socket",
    mentor: "Jihan",
    initials: "JI",
    accent: "sun",
    members:
      "Vino Saputra · Wulan Anggraini · Yusuf Hidayat · Zahra Nabila · Arga Pratama · Bella Kartika · Candra Wijaya",
  },
  {
    no: "05",
    name: "Proxy",
    mentor: "Elsa",
    initials: "EL",
    accent: "lime",
    members:
      "Dewi Ayu Lestari · Erlangga Putra · Firda Aulia · Gilang Ramadhan · Hana Shafira · Irfan Maulana · Jasmine Kirana",
  },
  {
    no: "06",
    name: "Firewall",
    mentor: "Alfida",
    initials: "AL",
    accent: "sun",
    members:
      "Kevin Sanjaya · Laras Ayuningtyas · Miftahul Huda · Nadia Rahmawati · Oki Setiawan · Prasetyo Adi · Rahma Yuliana",
  },
  {
    no: "07",
    name: "Gateway",
    mentor: "Alza",
    initials: "AL",
    accent: "lime",
    members:
      "Satria Bagaskara · Tiara Ayu · Umar Faruq · Vania Salsabila · Wahyu Kurniawan · Yolanda Putri · Zaki Firmansyah",
  },
  {
    no: "08",
    name: "Protocol",
    mentor: "Nasywa",
    initials: "NA",
    accent: "sun",
    members:
      "Adelia Safira · Bagas Prasetya · Chelsea Anjani · Daffa Alfarizi · Elvira Maharani · Fikri Haikal · Gracia Simbolon",
  },
  {
    no: "09",
    name: "Ethernet",
    mentor: "Faiz",
    initials: "FA",
    accent: "lime",
    members:
      "Haris Munandar · Indira Putri · Jefri Kurniawan · Kartika Sari · Lukman Hakim · Melati Ayu · Nico Pratama",
  },
  {
    no: "10",
    name: "Topology",
    mentor: "Lia",
    initials: "LI",
    accent: "sun",
    members:
      "Oktavia Rani · Pandu Wicaksono · Qori Amalia · Rian Saputra · Sinta Maharani · Taufik Hidayat · Ulfa Ramadhani",
  },
];

// TODO: ganti nomor di bawah dengan nomor WA mentor yang asli.
export const kelompokList: Kelompok[] = data.map((group, index) => ({
  ...group,
  slug: group.name.toLowerCase(),
  wa: `6281234567${String(index + 1).padStart(3, "0")}`,
  members: group.members.split(" · "),
}));

export function formatWhatsApp(number: string) {
  return number
    .replace(/^62/, "0")
    .replace(/(\d{4})(\d{4})(\d+)/, "$1-$2-$3");
}

export const mentorList = kelompokList.map((group) => group.mentor);

export const totalPeserta = kelompokList.reduce(
  (total, group) => total + group.members.length,
  0,
);
