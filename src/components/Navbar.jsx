import { useState } from "react";

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume" }
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[#f6f2eb]/80 backdrop-blur-xl print:hidden">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:items-baseline md:px-10 md:py-7">
        <a
          href="/"
          className="font-fraunces-soft text-[23px] font-medium leading-none tracking-[-0.02em] text-[#C04F36] transition-opacity hover:opacity-80 md:text-[24px]"
        >
          Marlee Honton
        </a>

        <button
          type="button"
          className="-m-2 inline-flex items-center justify-center rounded-md p-2.5 text-[#1d1d1f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C04F36] md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          <span className="sr-only">Menu</span>
          <span className="relative block h-[18px] w-[22px]">
            <span
              className={`absolute left-0 top-0 h-[2px] w-[22px] bg-[#1d1d1f] transition ${
                isOpen ? "translate-y-[8px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[8px] h-[2px] w-[22px] bg-[#1d1d1f] transition ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 top-[16px] h-[2px] w-[22px] bg-[#1d1d1f] transition ${
                isOpen ? "-translate-y-[8px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>

        <ul className="hidden items-baseline gap-9 md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="font-inter text-[20px] font-normal leading-none tracking-[-0.01em] text-[#C04F36] transition-opacity hover:opacity-80 focus-visible:opacity-80 md:text-[21px]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {isOpen && (
        <div className="border-t border-black/10 bg-white px-6 pb-6 pt-5 md:hidden">
          <ul className="flex flex-col gap-5 text-[20px] font-normal">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-inter block leading-snug tracking-[-0.01em] text-[#C04F36] transition-opacity hover:opacity-80"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;
