import hoax from '../assets/img/hoax.png';
import inventaris from '../assets/img/inventaris.png';
import kelas from '../assets/img/kelas.png';

type Project = {
    nama: string;
    deskripsi: string;
    teknologi: string;
    gambar: string;
};

const project: Project[] = [
    {
        nama: "Inventaris Barang",
        deskripsi: "Aplikasi untuk mengelola inventaris barang di.",
        teknologi: "Laravel, MySQL, Bootstrap",
        gambar: inventaris,
    },
    {
        nama: "Hoax Guard",
        deskripsi: "Aplikasi untuk mendeteksi berita hoax di Indonesia.",
        teknologi: "React, TypeScript, Vite, Tailwind Css",
        gambar: hoax,
    },
    {
        nama: "Website Kelas",
        deskripsi: "Web kelas XI Rekayasa Perangkat Lunak 1 (RPL 1) angkatan 2025 SMK PGRI Wlingi.",
        teknologi: "React, JavaScript, Css",
        gambar: kelas,
    }
];

function ProjectCard(){
    return (
        <section>
            <h2>Project</h2>

            <div className="project-list">
                {project.map((item, index) => (
                    <div key={index} className="project-item">
                        <img
                            src={item.gambar}
                            alt={`Foto project ${item.nama}`}
                            className="project-image"
                        />
                        <h3>{item.nama}</h3>
                        <p>{item.deskripsi}</p>
                        <small>{item.teknologi}</small>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default ProjectCard;