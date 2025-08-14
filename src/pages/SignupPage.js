import React, { useState } from "react";
import {createUser} from '../services/userapi'
import { useNavigate } from "react-router-dom";

function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message,setMessage] = useState('');
  const navigate = useNavigate()

  const handleSignup = async (e) => {
    e.preventDefault();
    console.log("Signup data:", { username, password });
    try{
        const result = await createUser('/signup',{username,password});
        setMessage(result.message);
        localStorage.setItem('token',result.token);
        navigate('/landing')
    }catch(error){
        console.log(error);
        setMessage(error.response?.data?.message || 'Sign up failed')
    }
  };

  return (
    <div>
      <h2>Sign Up</h2>
      <form onSubmit={handleSignup}>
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
        <button type="submit">Sign Up</button>
      </form>
      {message && <p>{message}</p>}

    </div>
  );
}

export default Signup;
