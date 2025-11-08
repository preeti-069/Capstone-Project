import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaHeartbeat, FaWalking, FaBed, FaTint } from "react-icons/fa";

const UserDashboard = () => {
  const [metrics, setMetrics] = useState({
    steps: 0,
    heartRate: 0,
    sleepHours: 0,
    hydrationLiters: 0,
  });
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [metricRes, goalRes] = await Promise.all([
          axios.get("http://localhost:3000/metric/today", {
            withCredentials: true,
          }),
          axios.get("http://localhost:3000/goal", {
            withCredentials: true,
          }),
        ]);
        setMetrics(metricRes.data);
        setGoals(goalRes.data);
        setLoading(false);
      } catch (err) {
        console.error("Error loading dashboard data", err);
      }
    };

    fetchData();
  }, []);

  const getGoalTarget = (type) => {
    const goal = goals.find((g) => g.type === type);
    return goal ? goal.targetValue : null;
  };

  const calculateProgress = (type, current) => {
    const target = getGoalTarget(type);
    if (!target || target === 0) return 0;
    const percent = (current / target) * 100;
    return percent > 100 ? 100 : Math.round(percent);
  };

  const cardStyle = {
    flex: "1",
    minWidth: "240px",
    padding: "1.5rem",
    borderRadius: "1rem",
    backgroundColor: "#f9fafb",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    textAlign: "center",
  };

  const iconStyle = {
    fontSize: "2rem",
    marginBottom: "0.5rem",
    color: "#14b8a6",
  };

  const headingStyle = {
    fontSize: "1.2rem",
    fontWeight: "bold",
    marginBottom: "0.25rem",
  };

  const valueStyle = {
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "#1e3a8a",
  };

  const progressBarContainer = {
    height: "12px",
    width: "100%",
    backgroundColor: "#e5e7eb",
    borderRadius: "999px",
    marginTop: "0.5rem",
  };

  const progressBar = (percent) => ({
    height: "100%",
    width: `${percent}%`,
    backgroundColor: percent >= 100 ? "#22c55e" : "#3b82f6",
    borderRadius: "999px",
    transition: "width 0.3s ease",
  });

  if (loading) return <p style={{ textAlign: "center" }}>Loading dashboard...</p>;

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', sans-serif",
        padding: "2rem",
        maxWidth: "1200px",
        margin: "0 auto",
      }}
    >
      <h2 style={{ fontSize: "2rem", marginBottom: "2rem", color: "#111827" }}>
        🧍 Welcome to your Health Dashboard
      </h2>

      <div
        style={{
          display: "flex",
          gap: "2rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {/* Steps Card */}
        <div style={cardStyle}>
          <FaWalking style={iconStyle} />
          <div style={headingStyle}>Steps Today</div>
          <div style={valueStyle}>{metrics.steps}</div>
          {getGoalTarget("steps") && (
            <>
              <small>Goal: {getGoalTarget("steps")}</small>
              <div style={progressBarContainer}>
                <div style={progressBar(calculateProgress("steps", metrics.steps))}></div>
              </div>
            </>
          )}
        </div>

        {/* Heart Rate Card */}
        <div style={cardStyle}>
          <FaHeartbeat style={iconStyle} />
          <div style={headingStyle}>Heart Rate</div>
          <div style={valueStyle}>{metrics.heartRate} bpm</div>
          {getGoalTarget("heartRate") && (
            <>
              <small>Goal: {getGoalTarget("heartRate")} bpm</small>
              <div style={progressBarContainer}>
                <div style={progressBar(calculateProgress("heartRate", metrics.heartRate))}></div>
              </div>
            </>
          )}
        </div>

        {/* Sleep Card */}
        <div style={cardStyle}>
          <FaBed style={iconStyle} />
          <div style={headingStyle}>Sleep</div>
          <div style={valueStyle}>{metrics.sleepHours} hrs</div>
          {getGoalTarget("sleep") && (
            <>
              <small>Goal: {getGoalTarget("sleep")} hrs</small>
              <div style={progressBarContainer}>
                <div style={progressBar(calculateProgress("sleep", metrics.sleepHours))}></div>
              </div>
            </>
          )}
        </div>

        {/* Hydration Card */}
        <div style={cardStyle}>
          <FaTint style={iconStyle} />
          <div style={headingStyle}>Hydration</div>
          <div style={valueStyle}>{metrics.hydrationLiters} L</div>
          {getGoalTarget("hydration") && (
            <>
              <small>Goal: {getGoalTarget("hydration")} L</small>
              <div style={progressBarContainer}>
                <div style={progressBar(calculateProgress("hydration", metrics.hydrationLiters))}></div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;