import { useNavigate } from "react-router-dom";
import styles from "./Header.module.css";

const Header = () => {
  const navigate = useNavigate();
  return (
    <header className={styles.header}>
      <p className={styles.logo} onClick={() => navigate("/")}>
        Main
      </p>
    </header>
  );
};

export default Header;
