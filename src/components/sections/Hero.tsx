import { Link } from "react-router";
import "./Hero.css";
import heroImage from "../../assets/hero.jpg";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__eyebrow">FRONTEND DEVELOPER</span>

          <h1 className="hero__title">
            Разрабатываю
            <span> современные веб-интерфейсы</span>
          </h1>

          <p className="hero__description">
            Создаю и развиваю пользовательские интерфейсы, реализую клиентскую
            логику и интегрирую приложения с backend-сервисами.
          </p>

          <div className="hero__technologies">
            <span>React</span>
            <span>TypeScript</span>
            <span>JavaScript</span>
          </div>

          <div className="hero__actions">
            <Link to="/contact" className="hero__button">
              Связаться со мной
              <span aria-hidden="true">↗</span>
            </Link>

            <a
              href="https://github.com/vol-ol-vl"
              className="hero__secondary-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__decoration hero__decoration--one" />
          <div className="hero__decoration hero__decoration--two" />

          <div className="hero__image-wrapper">
            <img
              src={heroImage}
              alt="Olga Volkova — Frontend Developer"
              className="hero__image"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
