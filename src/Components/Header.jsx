import React from "react";
import { Link } from "react-router-dom";

const Header = ({ theme, setTheme }) => {
  return (
    <nav>
      <span>Logo</span>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
        <li>
          <button onClick={() => setTheme(!theme)}>
            {theme === true ? "Light" : "Dark"}
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Header;
