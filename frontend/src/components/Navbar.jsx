import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  // Check auth on mount
  useEffect(() => {
    axios
      .get("http://localhost:3000/auth/profile", { withCredentials: true })
      .then(() => setIsLoggedIn(true))
      .catch(() => setIsLoggedIn(false));
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:3000/auth/logout", {}, { withCredentials: true });
      setIsLoggedIn(false);
      navigate("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <nav
      style={{
        padding: "1rem",
        backgroundColor: "#e0f2fe",
        display: "flex",
        justifyContent: "space-around",
      }}
    >
      <Link to="/">Home</Link>
      {!isLoggedIn && <Link to="/login">Login</Link>}
      {!isLoggedIn && <Link to="/signup">Signup</Link>}
      {isLoggedIn && <Link to="/profile">Profile</Link>}
      {isLoggedIn && <Link to="/dashboard">Dashboard</Link>}
      {isLoggedIn && <Link to="/goals">Goals</Link>}
      {isLoggedIn && <Link to="/notifications">Notifications</Link>}
      {isLoggedIn && (
        <button onClick={handleLogout} style={{ background: "transparent", border: "none", color: "#dc2626", cursor: "pointer" }}>
          Logout
        </button>
      )}
    </nav>
  );
};

export default Navbar;