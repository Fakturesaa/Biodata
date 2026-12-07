import { portfolioData } from "../data/data";

type Theme = "dark" | "light";

type ProfileCardProps = {
  theme: Theme;
  onToggleTheme: () => void;
};

function ProfileCard({ theme, onToggleTheme }: ProfileCardProps) {
  const { brand, navigation, hero } = portfolioData;
  const themeLabels = portfolioData.themeToggle;

  return (
    <main className="portfolio-page">
      <section className="hero-section" id="beranda">
        <nav className="hero-nav" aria-label="Navigasi utama">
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
            <p className="hero-greeting">{hero.greeting}</p>
            <h1>{hero.name}</h1>
            <p className="hero-role">
              Dan saya <span>{hero.role}</span>
            </p>
            <p className="hero-introduction">{hero.introduction}</p>

            <div className="hero-actions">
              {hero.actions.map((action) => (
                <a
                  className={`hero-button hero-button-${action.style}`}
                  href={action.href}
                  key={action.href}
                >
                  {action.label}
                </a>
              ))}
            </div>
          </div>

          <div className="hero-portrait-frame">
            <img className="hero-portrait" src={hero.image} alt={hero.imageAlt} />
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProfileCard;
