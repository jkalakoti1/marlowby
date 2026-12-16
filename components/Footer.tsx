import { Logo } from "./Logo";

const cols = [
  {
    title: "Explore",
    links: [
      ["How it works", "/#how"],
      ["Destinations", "/#destinations"],
      ["Inside the box", "/#inside"],
      ["Plans", "/#plans"],
    ],
  },
  {
    title: "Help",
    links: [
      ["FAQ", "/#faq"],
      ["Delivery areas", "/#faq"],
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
          <p>Small-batch food from 64 countries, flown to your door every month.</p>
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
          <span>A concept demo. Figures, products, producers and reviews are illustrative.</span>
        </div>
      </div>
    </footer>
  );
}
