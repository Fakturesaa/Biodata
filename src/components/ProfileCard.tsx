import { portfolioData } from "../data/data";

type Theme = "dark" | "light";

type ProfileCardProps = {
  theme: Theme;
  onToggleTheme: () => void;
};

function ProfileCard({ theme, onToggleTheme }: ProfileCardProps) {
  const { brand, navigation, navigationLabel, hero } = portfolioData;
  const themeLabels = portfolioData.themeToggle;

  return (
    <main className="portfolio-page">
      <section className="hero-section" id="beranda">
        <nav className="hero-nav" aria-label={navigationLabel}>
          <a className="hero-brand" href="#beranda">
            {brand}
          </a>

          <div className="hero-nav-links">
            {navigation.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </div>

          <button
            className="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? themeLabels.useLight : themeLabels.useDark}
          >
            {theme === "dark" ? themeLabels.toLight : themeLabels.toDark}
          </button>
        </nav>

        <div className="hero-content">
          <div className="hero-copy">
            <p className="hero-availability"><span aria-hidden="true" />{hero.availability}</p>
            <h1>
              {hero.headline.map((line) => (
                <span className={"accent" in line && line.accent ? "hero-headline-accent" : undefined} key={line.text}>
                  {line.text}
                </span>
              ))}
            </h1>
            <p className="hero-introduction">{hero.introduction}</p>
          </div>

          <dl className="hero-metadata">
            {hero.metadata.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <a className="hero-scroll" href="#tentang">
          {hero.scrollLabel}
        </a>
      </section>
    </main>
  );
}

export default ProfileCard;
