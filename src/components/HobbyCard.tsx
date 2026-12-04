const hobbies: string[] = [
  "Menggambar",
  "Gaming",
  "Membaca",
  "Musik",
];

function HobbyCard() {
  return (
    <section className="card">
      <h2>Hobi Saya</h2>

      <div className="hobby-list">
        {hobbies.map((hobby, index) => (
          <span key={index} className="hobby-item">
            {hobby}
          </span>
        ))}
      </div>
    </section>
  );
}

export default HobbyCard;