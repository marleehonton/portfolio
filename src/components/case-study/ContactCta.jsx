import ScrollReveal from "../ScrollReveal";
import MailLink from "../MailLink";

function ContactCta({ message }) {
  return (
    <ScrollReveal as="section" className="case-study-cta">
      <p>
        {message}{" "}
        <MailLink className="text-link">Get in touch.</MailLink>
      </p>
    </ScrollReveal>
  );
}

export default ContactCta;
