import { portfolioData } from "../data/data";

function ContactSection() {
  const { contact, hero } = portfolioData;

  return (
    <section className="contact-section" id="kontak" aria-labelledby="contact-title">
      <div className="contact-panel">
        <div className="contact-inner" data-reveal>
          <h2 id="contact-title" className="contact-headline">
            {contact.headlineLead} <span>{contact.headlineAccent}</span>
          </h2>

          <div className="contact-profile-row">
            <img src={hero.image} alt={hero.imageAlt} loading="lazy" decoding="async" />
            <div>
              <h3>{contact.name}</h3>
              <p>{contact.role}</p>
            </div>
          </div>

          <p className="contact-status">
            <span aria-hidden="true" />
            {contact.status}
          </p>

          <div className="contact-social-links">
            <a
              className="contact-email-button"
              href={`mailto:${contact.emailAddress}`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              {contact.emailButtonLabel}
            </a>

            {contact.githubUrl && (
              <a
                className="contact-social-icon"
                href={contact.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={contact.githubLabel}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.61 1.21 3.25.93.1-.72.39-1.21.71-1.49-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.14a10.7 10.7 0 0 1 5.57 0c2.13-1.44 3.06-1.14 3.06-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.29-2.6 5.24-5.09 5.51.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
              </a>
            )}
            {contact.instagramUrl && (
              <a
                className="contact-social-icon"
                href={contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={contact.instagramLabel}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle className="instagram-flash" cx="17.5" cy="6.7" r="1" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
