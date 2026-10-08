import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { SectionRule } from "../design-system";
import MailLink from "./MailLink";

const navLinks = [
  { label: "Work", to: "/#work", end: false },
  { label: "About", to: "/about", end: false },
  { label: "Resume", to: "/resume", end: false }
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const workIsCurrent = pathname === "/";

  return (
    <header className="site-header">
      <nav className="site-header-inner" aria-label="Primary">
        <NavLink to="/" className="site-logo" onClick={() => setIsOpen(false)}>
          Marlee Honton
        </NavLink>

        <div className="flex items-center gap-4">
          <button
            type="button"
            className="nav-toggle"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((current) => !current)}
          >
            <span className="sr-only">Menu</span>
            <span className="nav-toggle-bars" data-open={isOpen}>
              <span />
              <span />
              <span />
            </span>
          </button>

          <ul className="nav-pill hidden lg:flex">
            {navLinks.map((link) => (
              <li key={link.label}>
                {link.to.startsWith("/#") ? (
                  <a href={link.to} className={`nav-link${workIsCurrent ? " nav-link-active" : ""}`} aria-current={workIsCurrent ? "page" : undefined}>
                    {link.label}
                  </a>
                ) : (
                  <NavLink
                    to={link.to}
                    className={({ isActive }) => `nav-link${isActive ? " nav-link-active" : ""}`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>

          <MailLink className="nav-email-button hidden lg:flex" aria-label="Email Marlee">
            ✉️
          </MailLink>
        </div>
      </nav>

      {isOpen && (
        <div className="nav-mobile">
          <ul>
            {navLinks.map((link) => (
              <li key={link.label}>
                {link.to.startsWith("/#") ? (
                  <a
                    href={link.to}
                    className={`nav-link${workIsCurrent ? " nav-link-active" : ""}`}
                    aria-current={workIsCurrent ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <NavLink
                    to={link.to}
                    className={({ isActive }) => `nav-link${isActive ? " nav-link-active" : ""}`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                )}
              </li>
            ))}
            <li>
              <MailLink className="nav-link" onClick={() => setIsOpen(false)}>
                Email
              </MailLink>
            </li>
          </ul>
        </div>
      )}
      <SectionRule />
    </header>
  );
}

export default Navbar;
