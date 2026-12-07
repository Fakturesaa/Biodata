import { portfolioData } from "../data/data";

function ContactSection() {
  const { contact } = portfolioData;

  return (
    <section className="contact-section" id="kontak" aria-labelledby="contact-title">
      <div className="contact-inner">
        <p className="contact-eyebrow">{contact.eyebrow}</p>
        <h2 id="contact-title">{contact.title}</h2>
        <p className="contact-introduction">{contact.introduction}</p>

        <a className="contact-email" href={`mailto:${contact.emailAddress}`}>
          {contact.emailAddress}
        </a>

        <div className="contact-social-links">
          {contact.githubUrl && (
            <a href={contact.githubUrl} target="_blank" rel="noreferrer">
              {contact.githubLabel}
            </a>
          )}
          {contact.instagramUrl && (
            <a href={contact.instagramUrl} target="_blank" rel="noreferrer">
              {contact.instagramLabel}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
