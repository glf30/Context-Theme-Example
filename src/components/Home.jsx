import { useState, useEffect, useContext } from "react";
import "../App.css";
import Header from "./Header";
import Body from "./Body";
import Footer from "./Footer";
import ThemeContext from "../context/ThemeContext";
import UserContext from "../context/UserContext";

function Home() {
  const [theme, setTheme] = useState("light");
  const { user } = useContext(UserContext);

  const handleToggle = () => {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  };

  // Apply theme to document body and update meta theme color
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);

    // Update meta theme color for mobile browsers
    let metaThemeColor = document.querySelector("meta[name=theme-color]");
    if (!metaThemeColor) {
      metaThemeColor = document.createElement("meta");
      metaThemeColor.name = "theme-color";
      document.getElementsByTagName("head")[0].appendChild(metaThemeColor);
    }

    // Set theme color based on current theme
    if (theme === "dark") {
      metaThemeColor.setAttribute("content", "#0f172a");
    } else {
      metaThemeColor.setAttribute("content", "#ffffff");
    }

    // Update color-scheme for browser controls
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  return (
    <div className="app">
      <div className="theme-controls">
        {user.isLoggedIn && <h1>LOGGED IN USER: {user.username} </h1>}
        <h1>Current Theme: {theme}</h1>
        <button className="theme-toggle-btn" onClick={handleToggle}>
          {/* <ThemeContext value={theme}> - Context Provider  */}
          {/* wrap the components in the application taht need access to the context's value inside the context provider */}
          {/* everything nested inside can now utilize the value (in this case, theme) with useContext */}
          Switch Theme
        </button>
      </div>

      {/* <ThemeContext value={theme}> */}
      <ThemeContext value={{ theme, toggleTheme: handleToggle }}>
        <Header />
        <Body />
        <Footer />
      </ThemeContext>
    </div>
  );
}

export default Home;
