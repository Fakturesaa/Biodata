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
  about: {
    eyebrow: "Kenali saya",
    title: "Tentang saya",
    role: "Pelajar · Web Developer",
    paragraphs: [
      "Saya sedang mempelajari pengembangan web dan senang mengubah ide menjadi halaman yang mudah dipahami dan digunakan.",
      "Saya terus mengasah kemampuan dengan membangun proyek, belajar teknologi baru, dan memperbaiki hasil karya saya dari waktu ke waktu.",
    ],
    imageAlt: "Foto Anif untuk bagian tentang saya",
    linkLabel: "Kembali ke beranda",
  },
  skills: {
    eyebrow: "Kemampuan",
    title: "Skill yang sedang saya kembangkan",
    groups: [
      {
        title: "Frontend",
        skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript"],
      },
      {
        title: "Backend & data",
        skills: ["Laravel", "MySQL"],
      },
      {
        title: "Tools",
        skills: ["Vite", "Git", "GitHub", "Figma"],
      },
    ],
  },
} as const;
