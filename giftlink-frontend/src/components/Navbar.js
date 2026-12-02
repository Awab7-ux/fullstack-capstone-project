import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = Boolean(sessionStorage.getItem("bearer-token"));

  function logout() {
    sessionStorage.removeItem("bearer-token");
    sessionStorage.removeItem("user-name");
    sessionStorage.removeItem("user-email");
    navigate("/");
  }

  return (
    <header className="site-header">
      <nav className="navbar page-width" aria-label="Main navigation">
        <Link className="brand" to="/">GiftLink</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/app">Gifts</Link>
          <Link to="/app/search">Search</Link>
          {isLoggedIn ? (
            <>
              <Link to="/app/profile">Profile</Link>
              <button className="nav-button" onClick={logout} type="button">Logout</button>
            </>
          ) : (
            <>
              <Link to="/app/login">Login</Link>
              <Link className="nav-register" to="/app/register">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
