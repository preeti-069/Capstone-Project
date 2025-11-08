import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await axios.post("http://localhost:3000/auth/signin", form, {
        withCredentials: true,
      });

      setSuccess(res.data.message || "Login successful ✅");
      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (err) {
      const msg = err.response?.data?.message || "Login failed";
      setError(msg);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      {/* Left Panel */}
      <div
        style={{
          flex: 1,
          background: "linear-gradient(to bottom right, #6cb3f7, #b3e5fc)",
          color: "#000000",
          padding: "4rem 2rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <h2
          style={{
            fontSize: "2.5rem",
            fontWeight: "bold",
            marginBottom: "2rem",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <span style={{ fontSize: "3rem" }}>💙</span> Stay on Track with VitalSync
        </h2>
        <ul style={{ listStyle: "none", padding: 0, fontSize: "1.2rem", lineHeight: "2.2rem" }}>
          <li>📊 Monitor your vitals & goals</li>
          <li>📱 Sync with smart devices</li>
          <li>🔍 Get personalized insights</li>
        </ul>
        <p style={{ marginTop: "3rem", fontStyle: "italic", fontSize: "1rem", color: "#333" }}>
          Empowering your wellness journey, every step of the way 🌱
        </p>
      </div>

      {/* Right Panel - Login Form */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "4rem 2rem",
        }}
      >
        <div style={{ maxWidth: "400px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1.5rem" }}>
            Welcome Back
          </h2>
          <p style={{ fontSize: "0.95rem", marginBottom: "2rem" }}>
            Log in to continue tracking your health
          </p>

          {success && (
            <p
              style={{
                backgroundColor: "#dcfce7",
                color: "#15803d",
                padding: "0.75rem",
                borderRadius: "6px",
                marginBottom: "1rem",
                fontSize: "0.95rem",
                textAlign: "center",
              }}
            >
              {success}
            </p>
          )}

          {error && (
            <p
              style={{
                backgroundColor: "#fee2e2",
                color: "#b91c1c",
                padding: "0.75rem",
                borderRadius: "6px",
                marginBottom: "1rem",
                fontSize: "0.95rem",
                textAlign: "center",
              }}
            >
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.9rem",
                marginBottom: "1rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
                fontSize: "1rem",
              }}
              required
            />
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.9rem",
                marginBottom: "1.5rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
                fontSize: "1rem",
              }}
              required
            />
            <button
              type="submit"
              style={{
                width: "100%",
                padding: "0.9rem",
                backgroundColor: "#2196f3",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                fontSize: "1rem",
                cursor: "pointer",
              }}
            >
              Log In
            </button>
          </form>

          <p style={{ fontSize: "0.9rem", marginTop: "2rem", textAlign: "center" }}>
            Don’t have an account? <Link to="/signup">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;