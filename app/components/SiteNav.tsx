import { navLinks } from "../content/site";

export function SiteNav() {
  return (
    <nav>
      <a className="logo" href="#top" aria-label="MANE NAILS home">
        MANE
      </a>
      <div>
        {navLinks.map((link) => (
          <a key={link.href} className="lab" href={link.href}>
            {link.label}
          </a>
        ))}
        <a className="lab book" href="#book">
          Book
        </a>
      </div>
    </nav>
  );
}
