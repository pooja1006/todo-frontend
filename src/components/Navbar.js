import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ padding: "1rem", background: "#eee" }}>
      <Link to="/" style={{ marginRight: "1rem" }}>Home</Link>
      <Link to="/signup" style={{ marginRight: "1rem" }}>Sign Up</Link>
      <Link to="/login">Log In</Link>
    </nav>
  );
};

export default Navbar;
