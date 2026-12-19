export type Kelompok = {
  no: string;
  name: string;
  slug: string;
  mentor: string;
  photo?: string;
  initials: string;
  wa: string;
  color: string;
  colorName: string;
  members: string[];
};

const data: (Omit<Kelompok, "slug" | "members"> & { members: string })[] = [
  {
    no: "01",
    name: "Nexus",
    mentor: "M. Ikhsan Ramadhani",
    photo: "/assets/mentor/ikhsan.webp",
    initials: "IK",
    wa: "6285817507498",
    color: "#EC4899",
    colorName: "Merah Muda",
    members:
      "Dennis Dwi Musti · M Rafli Pribadi · M Raditya Nugraha · Naufal Nurmas Benowo · M Azrun Maulidi · Azzahrotus Syifa · Mutiara Rahmah",
  },
  {
    no: "02",
    name: "Packet",
    mentor: "M. Ken Farrel Wahab",
    photo: "/assets/mentor/ken.webp",
    initials: "KE",
    wa: "6282320694651",
    color: "#8B5CF6",
    colorName: "Ungu",
    members:
      "Dzaki Farid Naufal · Rifal Arief Susanto · M Nathan Ali El Syabani · M Gathan Abdany · Hoerudin · Alifya Adinda Zikra · Nabila Zahrotusyita",
  },
  {
    no: "03",
    name: "Router",
    mentor: "Aji Cahya Mustaqim",
    photo: "/assets/mentor/aji.webp",
    initials: "AJ",
    wa: "6289855000705",
    color: "#1D4ED8",
    colorName: "Biru Tua",
    members:
      "M Al Farel Dwi Pratama · M Ridwanul Hidayat · Achmad Khalid Meshal · Aziz Khan Marsidik · M Zaki Fauzi · Nazwa Giselia Santoso · Fina Zaskia Ramadhani",
  },
  {
    no: "04",
    name: "Socket",
    mentor: "Nurjihan Djakwan",
    photo: "/assets/mentor/nurjihan.webp",
    initials: "JI",
    wa: "62881024905430",
    color: "#38BDF8",
    colorName: "Biru Muda",
    members:
      "M Algivary Rukmana · M Firdan · M Alfian Hamami · M Samy Haidar · Rassel M Indra · Ainun Jariah · Gina Rafika Rela",
  },
  {
    no: "05",
    name: "Proxy",
    mentor: "Elsa Aulia",
    photo: "/assets/mentor/elsa.webp",
    initials: "EL",
    wa: "6283129599969",
    color: "#EF4444",
    colorName: "Merah",
    members:
      "Abi Al Kharmani · Adi Priyatama · Raka Resi Wahyu · M Faqih Ramadhan · M Disen · Siti Julia · Salma Alica Azahra",
  },
  {
    no: "06",
    name: "Firewall",
    mentor: "Alfida Khaira Annasa",
    photo: "/assets/mentor/alfida.webp",
    initials: "AK",
    wa: "6281384181243",
    color: "#F97316",
    colorName: "Orange",
    members:
      "M Rizik · Farid Wildana · Ricky Zaenal Abidin · M Davin · Yoga Putra Pratama · Keygty Shafara Danan Jaya · Deniar Fauziah",
  },
  {
    no: "07",
    name: "Gateway",
    mentor: "Alzahra Cahya Suarga Dwi Pramana",
    photo: "/assets/mentor/alzahra.webp",
    initials: "AL",
    wa: "6285782506386",
    color: "#EAB308",
    colorName: "Kuning",
    members:
      "M Alief Dzikra · M Fauzan Septian S · M Rizkiawan Al Fakhri · Ahmad Robbani · M Ridho Sunami · Khairunnisa Almuthmainnah · Rodini Putri Zamroni",
  },
  {
    no: "08",
    name: "Protokol",
    mentor: "Nasywa Nayla Azzahra",
    photo: "/assets/mentor/nasywa.webp",
    initials: "NA",
    wa: "6285624312455",
    color: "#22C55E",
    colorName: "Hijau",
    members:
      "Ahmad Jabbar · M Haikal Faturohman · Shamil Ibnu Hamzah · M Wahab Husaeni · Nugraha Trimadya Putra Paniyo · Aulia Amanda Alamsyah · Sri Muliani",
  },
  {
    no: "09",
    name: "Ethernet",
    mentor: "M Faiz Nasai",
    photo: "/assets/mentor/faiz.webp",
    initials: "FA",
    wa: "6283133322368",
    color: "#6B7280",
    colorName: "Abu",
    members:
      "M Putra Arasyid · Fardhan Al Farisi · M Farel Nurfahrezy · M Mahdan Sopian · Rafi Rizkya Zikri · Syaima Zahidah",
  },
  {
    no: "10",
    name: "Topology",
    mentor: "Lia Nur Awaliah Wardah",
    photo: "/assets/mentor/lia.webp",
    initials: "LI",
    wa: "6285770004570",
    color: "#171717",
    colorName: "Hitam",
    members:
      "Rizki Ibrahim · Sayuti · Haikal · Nur Izza Haikal Sulaeman · Archard Adinata · Jahir Ali · Nadillah",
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
