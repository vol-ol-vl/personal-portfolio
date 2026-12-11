import { NavLink } from "react-router";

import { useTheme } from "../../context/theme/ThemeContext";

import "./Header.css";

type HeaderProps = {
  name: string;
  role: string;
};

const Header = ({ name, role }: HeaderProps) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="container header__inner">
        <NavLink to="/" className="header__brand">
          <span className="header__name">{name}</span>
          <span className="header__role">{role}</span>
        </NavLink>

        <nav className="header__nav" aria-label="Основная навигация">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav__link nav__link--active" : "nav__link"
            }
          >
            Главная
          </NavLink>

          <NavLink
            to="/technologies"
            className={({ isActive }) =>
              isActive ? "nav__link nav__link--active" : "nav__link"
            }
          >
            Технологии
          </NavLink>

          <NavLink
            to="/projects"
            className={({ isActive }) =>
              isActive ? "nav__link nav__link--active" : "nav__link"
            }
          >
            Проекты
          </NavLink>

          <NavLink
            to="/skills"
            className={({ isActive }) =>
              isActive ? "nav__link nav__link--active" : "nav__link"
            }
          >
            Навыки
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "nav__link nav__link--active" : "nav__link"
            }
          >
            Контакты
          </NavLink>
        </nav>

        <button
          className="header__theme-button"
          type="button"
          onClick={toggleTheme}
          aria-label={
            theme === "light" ? "Включить тёмную тему" : "Включить светлую тему"
          }
          title={theme === "light" ? "Тёмная тема" : "Светлая тема"}
        >
          {theme === "light" ? "☾" : "☀"}
        </button>
      </div>
    </header>
  );
};

export default Header;
