type Biodata = {
    nama: string;
    umur: number;
    alamat: string;
    pendidikan: string;
    email: string;
};

const biodata: Biodata = {
  nama: "Anif Fakturesa Ravael",
  umur: 17,
  alamat: "Blitar, Indonesia",
  pendidikan: "SMK PGRI Wlingi",
  email: "fakturesaa@gmail.com",
};

function BiodataCard(){
    return (
        <section className="card biodata-card">
            <h2>Biodata</h2>

            <div className="biodata-list">
                <p>Nama: <span>{biodata.nama}</span></p>
                <p>Umur: <span>{biodata.umur}</span></p>
                <p>Alamat: <span>{biodata.alamat}</span></p>
                <p>Pendidikan: <span>{biodata.pendidikan}</span></p>
                <p>Email: <span>{biodata.email}</span></p>
            </div>
        </section>
    )
}

export default BiodataCard;