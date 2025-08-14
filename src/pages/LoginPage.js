import React, { useState } from "react";
import { loginUser } from "../services/userapi";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message,setMessage] = useState('')
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Login data:", { username, password });
    try{
        const result =  await loginUser('/login',{username,password});
        setMessage(result.message || "Login successful");
        localStorage.setItem('token',result.token)
        navigate('/landing')
    }catch(error){
        console.log(error);
        setMessage(error.response?.data?.message || 'Login up failed')
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <button type="submit">Login</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default Login;
