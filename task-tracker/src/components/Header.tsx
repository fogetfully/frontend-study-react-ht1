import type { Dispatch, SetStateAction } from "react";
import { Link } from "react-router";
import type { Theme } from "../context/ThemeContext";

type HeaderProps = {
    theme: Theme;
     setTheme: Dispatch<SetStateAction<"light" | "dark">>;

}

export default function Header({ theme, setTheme }: HeaderProps) {
      const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

    return (
    <header className={`header theme-${theme}`}>
      <h2>Task tracker</h2>
      <ul style={{
        display: 'flex',
        gap: '15px',
        textDecoration: 'none'
      }}>
        <Link to={"/"}>
          <li>Home</li>
        </Link>
        <Link to={"/products"}>
          <li>Products</li>
        </Link>
        <Link to={"/todos"}>
          <li>Todos</li>
        </Link>
        <Link to={"/pay"}>
          <li>Payment</li>
        </Link>
      </ul>
      <label>
        <input
          type="checkbox"
          role="switch"
          // Можно передать состояние темы
          checked={theme === "dark"}
          // Обработчик события изменения
          onChange={toggleTheme}
        />
        Темная тема
      </label>
    </header>
    )
}