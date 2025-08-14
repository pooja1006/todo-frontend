import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Signup from "./pages/SignupPage";
import Login from "./pages/LoginPage";
import Home from "./pages/HomePage";
import "./App.css";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";


function App() {
  return (
    <Router>
      <Navbar />
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/landing" element={<LandingPage />}/>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
