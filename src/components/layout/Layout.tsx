import { Outlet } from "react-router";

import Header from "./Header";
import Footer from "./Footer";

import { profile } from "../../data/profile";
import { useTheme } from "../../context/theme/ThemeContext";

const Layout = () => {
  const { theme } = useTheme();

  return (
    <div className={`app app--${theme}`}>
      <Header name={profile.name} role={profile.role} />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
