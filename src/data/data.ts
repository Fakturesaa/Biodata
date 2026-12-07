export const portfolioData = {
  brand: "Portfolio.",
  navigation: [
    { label: "Beranda", href: "#beranda" },
    { label: "Tentang", href: "#tentang" },
    { label: "Skill", href: "#skill" },
    { label: "Proyek", href: "#proyek" },
    { label: "Kontak", href: "#kontak" },
  ],
  hero: {
    greeting: "Halo, saya",
    name: "Anif",
    role: "Pelajar",
    introduction:
      "Aku mungkin belum sampai di tujuan, tetapi aku sudah melangkah lebih jauh dari titik awal.",
    image: "/image/pfp.webp",
    imageAlt: "Foto profil Anif",
    actions: [
      { label: "Lihat proyek", href: "#proyek", style: "primary" },
      { label: "Hubungi saya", href: "#kontak", style: "secondary" },
    ],
  },
} as const;
