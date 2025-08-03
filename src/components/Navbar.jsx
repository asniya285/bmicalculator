import React from 'react';

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg shadow-sm py-3"
      style={{
        background: 'linear-gradient(to right, #0f2027, #2c5364)', // Dark Teal Gradient
      }}
    >
      <div className="container">
        <a className="navbar-brand fw-bold text-white fs-4" href="#home">
          🌿 FitTrack
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav gap-3">
            <li className="nav-item">
              <a className="nav-link text-white" href="#home">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white" href="#about">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white" href="#calculator">Calculator</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
