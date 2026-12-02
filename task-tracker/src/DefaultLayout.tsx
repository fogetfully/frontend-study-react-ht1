import { Outlet } from "react-router";
import Header from "./components/Header";
import { useState } from "react";
import { ThemeContext } from "./context/ThemeContext";

export function DefaultLayout() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const toggleTheme = () => {
    setTheme((currentTheme) => currentTheme === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={`theme-${theme}`}>
        <Header theme={theme} setTheme={setTheme} />
        <Outlet />
      </div>
    </ThemeContext.Provider>
  );
}