const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/marlee-honton-31872652/" },
  { label: "Email", href: "mailto:marleedelia@gmail.com" }
];

function Footer() {
  return (
    <footer className="border-t border-black/10 bg-[#f6f2eb] print:hidden">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
        <a
          href="#top"
          className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#C04F36] transition-opacity hover:opacity-80"
        >
          Back to Top
        </a>

        <ul className="flex flex-wrap gap-6 text-[12px] font-medium uppercase tracking-[0.1em]">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                className="text-[#C04F36] transition-opacity hover:opacity-80"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
