import { SectionRule } from "../design-system";

function Footer() {
  return (
    <footer className="site-footer">
      <SectionRule />
      <div className="site-footer-inner">
        <p className="footer-note">Built as a system with Cursor</p>
      </div>
    </footer>
  );
}

export default Footer;
