import { BookOpen } from "lucide-react";
import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-logo">
        <BookOpen size={35} />
        <div>
          <h2>BookSwap</h2>
          <span>Share • Exchange • Learn</span>
        </div>
      </div>

      <nav className="navbar-links">
        <a href="#home" className="active">
          Home
        </a>
        <a href="#categories">Menu</a>
        <a href="#footer">Help</a>
      </nav>

      <div className="navbar-actions">
        <a href="/login" className="login-btn">
          Login
        </a>
        <Link to="/register">Register</Link>
      </div>
    </header>
  );
}

export default Navbar;
