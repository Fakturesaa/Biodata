import pfp from '../assets/img/pfp.png';

function ProfileCard() {
  return (
    <section className="profile-card">
      <img
        src={pfp}
        alt="Foto profil"
      />

      <h1>Anif</h1>
      <p className="role">Student</p>

      <p className="description">
       Aku mungkin belum sampai di tujuan, tetapi aku sudah melangkah lebih jauh dari titik awal.
      </p>
    </section>
  );
}

export default ProfileCard;