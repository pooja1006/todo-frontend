import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h1>Welcome to My App</h1>
      <p>Please sign up or log in to continue.</p>
      <div style={{ marginTop: "1rem" }}>
        <Link to="/signup" style={{ marginRight: "1rem" }}><button>Signup</button></Link>
        <Link to="/login"><button>Login</button></Link>
      </div>
    </div>
  );
};

export default Home;
