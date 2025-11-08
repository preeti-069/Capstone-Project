// src/pages/Profile.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Profile.css";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3000/auth/profile", { withCredentials: true })
      .then((res) => setUser(res.data))
      .catch((err) => {
        console.error(err);
        setError("Please log in to view your profile.");
      });
  }, []);

  if (error) {
    return (
      <div className="profile-container">
        <p>{error}</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="profile-container">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <img
          src="https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740"
          alt="Profile"
          className="profile-image"
        />
        <h2 className="profile-name">{user.name}</h2>
        <p className="profile-email">{user.email}</p>

        <div className="profile-details">
          <div>
            <strong>Age:</strong> 21
          </div>
          <div>
            <strong>Height:</strong> 165 cm
          </div>
          <div>
            <strong>Weight:</strong> 55 kg
          </div>
          <div>
            <strong>Fitness Goal:</strong> Stay Active & Hydrated 💪💧
          </div>
        </div>

        <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <a href="http://localhost:3000/fitbit/authorize">
            <button style={styles.buttonBlue}>🔗 Connect Fitbit</button>
          </a>

          <button
            style={styles.buttonGreen}
            onClick={async () => {
              const res = await fetch("http://localhost:3000/fitbit/sync", {
                method: "POST",
                credentials: "include",
              });
              const data = await res.json();
              alert(data.message || "Synced");
            }}
          >
            🔄 Sync Fitbit Data
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  buttonBlue: {
    padding: "0.8rem 1.5rem",
    fontSize: "1rem",
    backgroundColor: "#3b82f6",
    color: "#fff",
    border: "none",
    borderRadius: "999px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "background 0.3s ease",
  },
  buttonGreen: {
    padding: "0.8rem 1.5rem",
    fontSize: "1rem",
    backgroundColor: "#10b981",
    color: "#fff",
    border: "none",
    borderRadius: "999px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "background 0.3s ease",
  },
};

export default Profile;