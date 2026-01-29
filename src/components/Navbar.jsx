import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const {user} = useAuth()
  return (
    <header className="app-header header-two">
      {/* Logo */}
      <Link to="/" className="logo">
        <img src={logo} alt="InnovBridge logo" />
        InnovBridge.
      </Link>

      {/* Right section */}
      <div className="right-section">
        <nav className="nav-links">
          <Link to="/roadmapgenerator">SkillMap</Link>
          <Link to="/jobs">Jobs</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/communities">Communities</Link>
          <Link to="/problemshelf">ProblemShelf</Link>
        </nav>

        <Link to={user ? "/dashboard" : "/login"} className="signup-btn">
          {user ? "Profile": "Signup"}
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
