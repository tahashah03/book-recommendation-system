import type { FC } from "react";
import { Link } from "react-router-dom";
import { IconBookFilled, IconLogout } from "@tabler/icons-react";
import Button from "./Button";
import { useAuth } from "../hooks/useAuth";
import "../styles/Header.scss";

const Header: FC = () => {
  const { logout } = useAuth();

  return (
    <header className="header">
      <div className="header__logo">
        <Link to="/" className="header__logo--link">
          <IconBookFilled size={48} />
          <span className="header__logo--text">Book Recommendation System</span>
        </Link>
      </div>
      <Button onClick={logout} className="header__logout" aria-label="Logout" title="Logout">
        <IconLogout />
      </Button>
    </header>
  );
};

export default Header;
