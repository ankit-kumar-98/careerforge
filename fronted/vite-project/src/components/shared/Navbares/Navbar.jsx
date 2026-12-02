
import React, { useState } from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="logo">
          <span className="logo-icon">C</span>
          <span>Career<span className="logo-highlight">Forge</span></span>
        </Link>
        {/* Navigation Links */}
        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/jobs" onClick={() => setMenuOpen(false)}>Find Jobs</Link>
          <Link to="/companies" onClick={() => setMenuOpen(false)}>Companies</Link>
        </div>
        {/* Buttons */}
        <div className="nav-buttons">
          <Link to="/login" className="login-btn">Login</Link>
          <Link to="/signup" className="signup-btn">Sign Up</Link>
        </div>
        {/* Mobile Menu */}
        <button 
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
    </nav>
  );
}
export default Navbar;

