import { useEffect, useState, type MouseEvent } from "react";
import { portfolioData } from "../data/data";

type Theme = "dark" | "light";

type ProfileCardProps = {
  theme: Theme;
  onToggleTheme: (event: MouseEvent<HTMLButtonElement>) => void;
};

function TypingText({ text }: { text: string }) {
  const [typedText, setTypedText] = useState(() => {
    if (typeof window === "undefined") {
      return text;
    }

    return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? text : "";
  });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let characterCount = 0;
    let isDeleting = false;
    let pauseTicks = 0;

    const timer = window.setInterval(() => {
      if (pauseTicks > 0) {
        pauseTicks -= 1;
        return;
      }

      if (isDeleting) {
        characterCount -= 1;
        setTypedText(text.slice(0, characterCount));

        if (characterCount === 0) {
          isDeleting = false;
          pauseTicks = 5;
        }
        return;
      }

      if (characterCount < text.length) {
        characterCount += 1;
        setTypedText(text.slice(0, characterCount));
        return;
      }

      isDeleting = true;
      pauseTicks = 14;
    }, 110);

    return () => window.clearInterval(timer);
  }, [text]);

  return (
    <span className="hero-typing-visual" aria-hidden="true">
      {typedText}
      <span className="hero-typing-cursor" />
    </span>
  );
}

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
          <div className="hero-topline hero-enter hero-enter-delay-1">
            <p className="hero-availability"><span aria-hidden="true" />{hero.availability}</p>
            <div className="hero-stamp">
              <span>{hero.stamp}</span>
              <strong aria-hidden="true">✳</strong>
            </div>
          </div>

          <h1 className="hero-title hero-enter hero-enter-delay-2">
            {hero.headline.map((line) => (
              "accent" in line && line.accent ? (
                <span className="hero-headline-accent" key={line.text}>
                  <span className="sr-only">{line.text}</span>
                  <TypingText text={line.text} />
                </span>
              ) : (
                <span key={line.text}>{line.text}</span>
              )
            ))}
          </h1>

          <div className="hero-byline hero-enter hero-enter-delay-3">
            <span>{hero.author}</span>
            <span className="hero-byline-rule" aria-hidden="true" />
            <p>{hero.sideHeadline}</p>
          </div>

          <div className="hero-bottom-grid hero-enter hero-enter-delay-4">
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
