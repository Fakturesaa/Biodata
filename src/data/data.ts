import type { PortfolioData } from "../types/portfolio";

export const portfolioData: PortfolioData = {
    profile: {
        name: "Anif Fakturesa Ravael",
        role: "Pelajar dan Web Developer",
        location: "Blitar, Jawatimur",
        introduction: "Saya belajar membuat website yang mudah digunakan dan nyaman untuk dilihat."
    },

    text: {
        navAbout: "Tentang",
        navSkills: "Skill",
        navProjects: "Proyek",
        navContact: "Kontak",
        aboutTitle: "Tentang saya",
        skillsTitle: "Skill",
        projectsTitle: "Proyek",
        contactTitle: "Kontak",
        allTechnologies: "Semua teknologi",
        closeProject: "Tutup detail proyek",
        viewDemo: "Lihat demo",
        viewCode: "Lihat kode",
        githubLabel: "GitHub",
        instagramLabel: "Instagram",
    },

    about: [
        "Saya adalah seorang developer yang sedang mendalami dunia pemrograman, khususnya pengembangan web. Saat ini saya berfokus mempelajari React, TypeScript, dan teknologi frontend modern sambil terus mengembangkan kemampuan melalui proyek nyata.",

        "Saya tertarik membangun aplikasi yang memiliki fungsi nyata, mulai dari website interaktif hingga sistem manajemen dan aplikasi bisnis. Bagi saya, setiap proyek adalah kesempatan untuk belajar, bereksperimen, dan meningkatkan kemampuan dalam menulis kode yang lebih baik."
    ],

    skillGroups: [
        {
            title: "Frontend",
            skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React"]
        },
        {
            title: "Backend",
            skills: ["PHP", "Laravel", "REST API", "CRUD Operations", "Database integration"]
        },
        {
            title: "Tools",
            skills: ["Git", "VS Code", "Github", "Vercel"]
        },
    ],

    projects: [
        {
            title: "Inventaris Barang",
            category: "Website",
            year: 2026,
            description:
                "Jelaskan tujuan proyek ini, apa yang kamu buat, dan teknologi yang digunakan.",
            technologies: ["React", "TypeScript"],
            demoUrl: "",
            githubUrl: "",
        },
        {
            title: "Proyek keduamu",
            category: "Aplikasi web",
            year: 2026,
            description:
                "Ganti bagian ini dengan deskripsi singkat proyekmu yang lain.",
            technologies: ["HTML", "CSS", "JavaScript"],
            demoUrl: "",
            githubUrl: "",
        },
    ],

    contact: {
        email: "fakturesaa@gmail.com",
        github: "https://github.com/Fakturesaa",
        instagram: "https://www.instagram.com/fakturesaa?jplx=MTF4Mnd2eGU3djEzOQ==",
    },


}