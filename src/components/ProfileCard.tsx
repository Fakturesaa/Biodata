import { useState } from "react";
import { portfolioData } from "../data/data";

type Theme = "dark" | "light";

type ProfileCardProps = {
  theme: Theme;
  onToggleTheme: () => void;
};

function ProfileCard({ theme, onToggleTheme }: ProfileCardProps) {
  const { brand, brandCaption, navigation, navigationLabel, hero } = portfolioData;
  const themeLabels = portfolioData.themeToggle;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="portfolio-page">
      <nav className="hero-nav" aria-label={navigationLabel}>
          <a className="hero-brand" href="#beranda">
            <strong>{brand}</strong>
            <span>{brandCaption}</span>
          </a>

          <div className="hero-nav-actions">
            <div
              className={`hero-mobile-menu${isMenuOpen ? " is-open" : ""}`}
              id="portfolio-navigation-links"
            >
              <div className="hero-nav-links">
                {navigation.map((item) => (
                  <a href={item.href} key={item.href} onClick={() => setIsMenuOpen(false)}>
                    {item.label}
                  </a>
                ))}
              </div>
              <a className="hero-contact-link" href={hero.contactHref} onClick={() => setIsMenuOpen(false)}>
                {hero.contactLabel}
              </a>
            </div>

            <button
              className="theme-toggle"
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? themeLabels.useLight : themeLabels.useDark}
              title={theme === "dark" ? themeLabels.useLight : themeLabels.useDark}
            >
              {theme === "dark" ? (
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />
                </svg>
              )}
            </button>
            <button
              className="hero-menu-toggle"
              type="button"
              aria-label={isMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={isMenuOpen}
              aria-controls="portfolio-navigation-links"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
      </nav>

      <section className="hero-section" id="beranda">
        <div className="hero-content">
          <span className="hero-monogram" aria-hidden="true">{hero.monogram}</span>
          <div className="hero-topline">
            <p className="hero-availability"><span aria-hidden="true" />{hero.availability}</p>
         feat/hero-section
            <div className="hero-stamp">
              <span>{hero.stamp}</span>
              <strong aria-hidden="true">✳</strong>
            </div>

            <h1>
              {hero.headline.map((line) => (
                <span className={"accent" in line && line.accent ? "hero-headline-accent" : undefined} key={line.text}>
                  {line.text}
                </span>
              ))}
            </h1>
            <p className="hero-introduction">{hero.introduction}</p>
         main
          </div>

          <h1 className="hero-title">
            {hero.headline.map((line) => (
              <span className={line.accent ? "hero-headline-accent" : undefined} key={line.text}>
                {line.text}
              </span>
            ))}
          </h1>

          <div className="hero-byline">
            <span>{hero.author}</span>
            <span className="hero-byline-rule" aria-hidden="true" />
            <p>{hero.sideHeadline}</p>
          </div>

          <div className="hero-bottom-grid">
            <div className="hero-focus">
              <p>{hero.focusLabel}</p>
              <ul>
                {hero.focusAreas.map((area) => <li key={area}>{area}</li>)}
              </ul>
            </div>
            <p className="hero-introduction">{hero.introduction}</p>
          </div>
        </div>

        <a className="hero-scroll" href="#tentang">
          {hero.scrollLabel}
        </a>
      </section>
    </main>
  );
}

export default ProfileCard;
