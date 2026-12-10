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
          <span className="about-heading-mark" aria-hidden="true">{hero.monogram}</span>
        </header>

        <div className="about-layout">
          <div className="about-visual">
            <div className="about-photo-frame">
              <img src={hero.image} alt={about.imageAlt} loading="lazy" />
            </div>
            <div className="about-photo-caption">
              <span>{hero.author}</span>
              <span>{about.role}</span>
            </div>
          </div>

          <div className="about-copy">
            <p className="about-role">{about.role}</p>
            <div className="about-copy-rule" aria-hidden="true" />

            <div className="about-story">
              {about.paragraphs.map((paragraph, index) => (
                <div className="about-story-item" key={paragraph}>
                  <span className="about-story-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="about-paragraph">{paragraph}</p>
                </div>
              ))}
            </div>

            <div className="about-link-row">
              <a className="about-link" href="#beranda">
                <span>{about.linkLabel}</span>
                <span className="about-link-arrow" aria-hidden="true">↗</span>
              </a>
              <span className="about-signature">{hero.author}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
