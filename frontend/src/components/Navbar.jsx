import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <nav
      className={`navbar navbar-expand-lg ${
        darkMode ? "navbar-dark bg-dark" : "navbar-light bg-white shadow-sm"
      }`}
    >
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold text-primary">
          Product Store 🛒
        </Link>

        <div className="d-flex">
          <Link to="/create" className="btn btn-outline-primary me-2">
            + Add Product
          </Link>
          <button
            className="btn btn-outline-secondary"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
