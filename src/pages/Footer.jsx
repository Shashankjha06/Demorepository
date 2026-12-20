import "./Footer.css";

const columns = [
  {
    title: "Products",
    links: [
      "Var80 SaaS App",
      "D8A CX",
      "Omnicapture",
      "Blog Automation",
      "Email Automation",
      "Conversion theme",
    ],
  },
  {
    title: "Company",
    links: ["About Us", "Contact Us", "Terms of Service", "Privacy Policy"],
  },
  {
    title: "AI Team",
    links: [
      "Holistic Growth Wellness",
      "Retention",
      "Funnel Conversion",
      "Operations + D2C",
    ],
  },
];

export default function Footer() {
  return (
    <footer className="ft">
      <div className="ft-container">

        {/* TOP: brand + link columns */}
        <div className="ft-top">

          <div className="ft-brand">
            <h2 className="ft-logo">
              VAR<span>80</span>
            </h2>

            <h3 className="ft-who">Who is VAR80</h3>

            <p className="ft-about">
              VAR80 helps D2C and Shopify brands improve AEO, AI visibility,
              acquisition, CRO, AOV, retention, and analytics through one
              connected ecommerce growth system.
            </p>

            <div className="ft-social">
              <a href="#" aria-label="Facebook"><i className="fa-brands fa-facebook"></i></a>
              <a href="#" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" aria-label="TikTok"><i className="fa-brands fa-tiktok"></i></a>
              <a href="#" aria-label="X"><i className="fa-brands fa-x-twitter"></i></a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="ft-col">
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* BOTTOM: badges + copyright */}
        <div className="ft-bottom">

          <div className="ft-badges">

            <a href="#" className="ft-badge ft-badge-pill">
              <span className="ft-star">★</span>
              Featured on Fe/male Switch
            </a>

            <a href="#" className="ft-badge ft-badge-dark">
              <span className="ft-dark-icon"></span>
              <span className="ft-badge-text">
                <small>FEATURED ON</small>
                <strong>AI Central Resources</strong>
              </span>
              <span className="ft-check">✓</span>
            </a>

            <a href="#" className="ft-badge ft-badge-light">
              <span className="ft-light-icon">✳</span>
              <span className="ft-badge-text">
                <small>LISTED ON</small>
                <strong>Claude AI Directory</strong>
              </span>
            </a>

          </div>

          <p className="ft-copy">© Copyright 2026, VAR80</p>
        </div>

      </div>
    </footer>
  );
}