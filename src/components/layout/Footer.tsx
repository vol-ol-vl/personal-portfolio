import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__name">Olga Volkova</span>
          <span className="footer__role">Frontend Developer</span>
        </div>

        <div className="footer__links">
          <a
            href="https://github.com/vol-ol-vl"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a href="mailto:vol.ol.vl@yandex.ru">Email ↗</a>
        </div>

        <p className="footer__copyright">© {currentYear} Olga Volkova</p>
      </div>
    </footer>
  );
};

export default Footer;
