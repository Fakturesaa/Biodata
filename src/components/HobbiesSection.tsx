import { portfolioData } from "../data/data";

function HobbiesSection() {
  const { hobbies } = portfolioData;
  const marqueeItems = [...hobbies.items, hobbies.featured];
  const descriptionItems = [hobbies.featured, ...[...hobbies.items].reverse()];

  return (
    <section className="hobbies-section" id="hobi" aria-labelledby="hobbies-title">
      <div className="hobbies-inner">
        <header className="hobbies-heading" data-reveal>
          <p className="hobbies-eyebrow">{hobbies.eyebrow}</p>
          <h2 id="hobbies-title">{hobbies.title}</h2>
          <p className="hobbies-introduction">{hobbies.introduction}</p>
        </header>

        <div className="hobbies-marquees">
          <div className="hobby-marquee hobby-marquee--names" role="group" aria-label={hobbies.namesLabel}>
            <div className="hobby-marquee-track hobby-marquee-track--forward">
              {[false, true].map((isDuplicate) => (
                <ul className="hobby-marquee-group" aria-hidden={isDuplicate} key={`names-${isDuplicate}`}>
                  {marqueeItems.map((hobby) => (
                    <li className="hobby-marquee-name" key={hobby.name}>
                      {hobby.name}
                      <span className="hobby-marquee-separator" aria-hidden="true">—</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          <div className="hobby-marquee hobby-marquee--details" role="group" aria-label={hobbies.detailsLabel}>
            <div className="hobby-marquee-track hobby-marquee-track--reverse">
              {[false, true].map((isDuplicate) => (
                <ul className="hobby-marquee-group" aria-hidden={isDuplicate} key={`details-${isDuplicate}`}>
                  {descriptionItems.map((hobby) => (
                    <li className="hobby-marquee-detail" key={hobby.name}>
                      <span className="hobby-marquee-detail-name">{hobby.name}</span>
                      <span>{hobby.description}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HobbiesSection;
