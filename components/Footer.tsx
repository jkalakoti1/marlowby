import { Logo } from "./Logo";

const cols = [
  {
    title: "Explore",
    links: [
      ["How it works", "/#how"],
      ["Cities", "/#destinations"],
      ["Inside the box", "/#inside"],
      ["About us", "/#about"],
    ],
  },
  {
    title: "Help",
    links: [
      ["Plans and pricing", "/#plans"],
      ["FAQ", "/#faq"],
      ["Gift a box", "/#plans"],
      ["Join the waitlist", "/#join"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>Local products, small businesses and culture from a new U.S. city, delivered every month.</p>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title} className="footer-col">
            <p className="footer-title">{c.title}</p>
            <ul>
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="container">
        <p className="footer-word" aria-hidden="true">
          marlowby
        </p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Marlowby</span>
          <span>A concept site. Businesses, figures and reviews are fictional and for illustration only.</span>
        </div>
      </div>
    </footer>
  );
}
