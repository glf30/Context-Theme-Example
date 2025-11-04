import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";
import { Link } from "react-router-dom";

const Navbar = () => {
    // useContext(contextYouWantToUse)
    // grabs the value for the context you are trying to utilize
    const { theme, toggleTheme } = useContext(ThemeContext)
    console.log(theme)
   return (
    <nav>
      <div className="nav-brand">
        <span>ThemeApp</span>
      </div>
      
      <div className="nav-links">
        <a href="#" className="active">Home</a>
        <a href="#">About</a>
        <a href="#">Services</a>
        <a href="#">Contact</a>
      </div>
      
      <div className="nav-user">
        <button onClick={toggleTheme} className="theme-indicator">
          {theme === "light" ? "☀️" : "🌙"}
        </button>
        <Link to="/login" className="nav-user-section">
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
