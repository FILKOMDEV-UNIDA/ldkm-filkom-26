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

const data: (Omit<Kelompok, "slug" | "members"> & { members: string })[] = [
  {
    no: "01",
    name: "Nexus",
    mentor: "M. Ikhsan Ramadhani",
    initials: "IK",
    wa: "6285817507498",
    accent: "lime",
    members:
      "Aditya Rahman · Bunga Larasati · Citra Anindya · Dimas Prakoso · Eka Nuraini · Fajar Nugroho · Gita Pertiwi",
  },
  {
    no: "02",
    name: "Packet",
    mentor: "M. Ken Farrel Wahab",
    initials: "KE",
    wa: "6282320694651",
    accent: "sun",
    members:
      "Hafiz Ramadhan · Intan Permatasari · Joko Setiawan · Kirana Dewi · Luthfi Hakim · Maura Safitri · Naufal Arif",
  },
  {
    no: "03",
    name: "Router",
    mentor: "Aji Cahya Mustaqim",
    initials: "AJ",
    wa: "6289855000705",
    accent: "lime",
    members:
      "Oryza Maharani · Pramudya Yudha · Qonita Azzahra · Rizal Maulana · Salsabila Putri · Tegar Wibowo · Umi Kalsum",
  },
  {
    no: "04",
    name: "Socket",
    mentor: "Nurjihan Djakwan",
    initials: "JI",
    wa: "62881024905430",
    accent: "sun",
    members:
      "Vino Saputra · Wulan Anggraini · Yusuf Hidayat · Zahra Nabila · Arga Pratama · Bella Kartika · Candra Wijaya",
  },
  {
    no: "05",
    name: "Proxy",
    mentor: "Elsa Aulia",
    initials: "EL",
    wa: "6283129599969",
    accent: "lime",
    members:
      "Dewi Ayu Lestari · Erlangga Putra · Firda Aulia · Gilang Ramadhan · Hana Shafira · Irfan Maulana · Jasmine Kirana",
  },
  {
    no: "06",
    name: "Firewall",
    mentor: "Alfida Khaira Annasa",
    initials: "AK",
    wa: "6281384181243",
    accent: "sun",
    members:
      "Kevin Sanjaya · Laras Ayuningtyas · Miftahul Huda · Nadia Rahmawati · Oki Setiawan · Prasetyo Adi · Rahma Yuliana",
  },
  {
    no: "07",
    name: "Gateway",
    mentor: "Alzahra Cahya Suarga Dwi Pramana",
    initials: "AL",
    wa: "6285782506386",
    accent: "lime",
    members:
      "Satria Bagaskara · Tiara Ayu · Umar Faruq · Vania Salsabila · Wahyu Kurniawan · Yolanda Putri · Zaki Firmansyah",
  },
  {
    no: "08",
    name: "Protocol",
    mentor: "Nasywa Nayla Azzahra",
    initials: "NA",
    wa: "6285624312455",
    accent: "sun",
    members:
      "Adelia Safira · Bagas Prasetya · Chelsea Anjani · Daffa Alfarizi · Elvira Maharani · Fikri Haikal · Gracia Simbolon",
  },
  {
    no: "09",
    name: "Ethernet",
    mentor: "Muhamad Faiz Nasai",
    initials: "FA",
    wa: "6283133322368",
    accent: "lime",
    members:
      "Haris Munandar · Indira Putri · Jefri Kurniawan · Kartika Sari · Lukman Hakim · Melati Ayu · Nico Pratama",
  },
  {
    no: "10",
    name: "Topology",
    mentor: "Lia Nur Awaliah Wardah",
    initials: "LI",
    wa: "6285770004570",
    accent: "sun",
    members:
      "Oktavia Rani · Pandu Wicaksono · Qori Amalia · Rian Saputra · Sinta Maharani · Taufik Hidayat · Ulfa Ramadhani",
  },
];

export const kelompokList: Kelompok[] = data.map((group) => ({
  ...group,
  slug: group.name.toLowerCase(),
  members: group.members.split(" · "),
}));

export function formatWhatsApp(number: string) {
  return number
    .replace(/^62/, "0")
    .replace(/(\d{4})(\d{4})(\d+)/, "$1-$2-$3");
}

export const mentorList = kelompokList
  .filter((group) => group.wa)
  .map((group) => group.mentor);

export const totalMentor = mentorList.length;

export const totalPeserta = kelompokList.reduce(
  (total, group) => total + group.members.length,
  0,
);
