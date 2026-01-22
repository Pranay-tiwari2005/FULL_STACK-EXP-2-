import React from "react";
import "./App.css";

function App() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark w-100">
        <div className="container-fluid">

          {/* Logo */}
          <a className="navbar-brand fw-bold" href="#">
            MyApp
          </a>

          {/* Toggle Button (Mobile) */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Content */}
          <div className="collapse navbar-collapse" id="navbarContent">

            {/* Menu Links */}
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" href="#">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Services</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Contact</a>
              </li>
            </ul>

            {/* Search Bar */}
            <form className="d-flex me-3">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
              />
              <button className="btn btn-outline-light">
                Search
              </button>
            </form>

            {/* Call-to-Action Button */}
            <button className="btn btn-primary">
              Login
            </button>

          </div>
        </div>
      </nav>

      {/* PAGE CONTENT */}
      <div className="content">
        <h1>Experiment 4 – Responsive Navigation Bar</h1>
        
      </div>
    </>
  );
}

export default App;