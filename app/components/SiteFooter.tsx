import { instagramUrl } from "../content/site";

export function SiteFooter() {
  return (
    <footer className="wrap">
      <span className="logo">MANE</span>
      <p>
        <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        {" \u00a0·\u00a0 "}
        <a href="#services">Services</a>
        {" \u00a0·\u00a0 "}
        <a href="#journal">Journal</a>
        {" \u00a0·\u00a0 "}
        <a href="#book">Book</a>
      </p>
      <p>© 2026 MANE NAILS</p>
    </footer>
  );
}
