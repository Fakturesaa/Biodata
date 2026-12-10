import { portfolioData } from "../data/data";

function AboutSection() {
  const { hero, about } = portfolioData;

  return (
    <section className="about-section" id="tentang" aria-labelledby="about-title">
      <div className="about-inner">
        <div className="about-photo-frame" data-reveal>
          <img src={hero.image} alt={about.imageAlt} loading="lazy" />
        </div>

        <div className="about-copy" data-reveal>
          <p className="about-eyebrow">{about.eyebrow}</p>
          <h2 id="about-title">{about.title}</h2>
          <p className="about-role">{about.role}</p>

          {about.paragraphs.map((paragraph) => (
            <p className="about-paragraph" key={paragraph}>
              {paragraph}
            </p>
          ))}

          <a className="about-link" href="#beranda">
            {about.linkLabel}
          </a>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
