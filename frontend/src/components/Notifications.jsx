import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Notifications.css";
import { Bell, CheckCircle, HeartPulse, Flame, AlertTriangle } from "lucide-react";

const Notifications = () => {
  const [metrics, setMetrics] = useState({});
  const [goals, setGoals] = useState([]);
  const [notiList, setNotiList] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [metricRes, goalRes] = await Promise.all([
          axios.get("http://localhost:3000/metric/today", { withCredentials: true }),
          axios.get("http://localhost:3000/goal", { withCredentials: true }),
        ]);
        setMetrics(metricRes.data);
        setGoals(goalRes.data);
      } catch (err) {
        console.error("Notification fetch error:", err.message);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const newNoti = [];

    const getGoal = (type) => goals.find((g) => g.type === type)?.targetValue || null;

    // 1. Goal completed
    if (metrics.steps >= getGoal("steps")) {
      newNoti.push({
        icon: <CheckCircle color="#10b981" size={28} />,
        message: `🎉 Step goal completed! You hit ${metrics.steps} steps today.`,
      });
    }

    // 2. Hydration reminder
    const hydrationGoal = getGoal("hydration");
    if (hydrationGoal && metrics.hydrationLiters < hydrationGoal) {
      const remaining = Math.max(0, hydrationGoal - metrics.hydrationLiters).toFixed(1);
      newNoti.push({
        icon: <Flame color="#f59e0b" size={28} />,
        message: `💧 Stay hydrated – only ${remaining}L left to meet your goal!`,
      });
    }

    // 3. Heart rate warning
    if (metrics.heartRate > 110) {
      newNoti.push({
        icon: <HeartPulse color="#ef4444" size={28} />,
        message: "⚠️ High heart rate detected! Consider taking a rest.",
      });
    }

    // 4. Sleep reminder
    const now = new Date();
    if (now.getHours() >= 22 && !metrics.sleepHours) {
      newNoti.push({
        icon: <Bell color="#3b82f6" size={28} />,
        message: "😴 Don’t forget to log your sleep before midnight!",
      });
    }

    // 5. No metrics logged at all
    if (
      !metrics.steps &&
      !metrics.heartRate &&
      !metrics.sleepHours &&
      !metrics.hydrationLiters
    ) {
      newNoti.push({
        icon: <AlertTriangle color="#f97316" size={28} />,
        message: "📭 You haven't logged any health data today. Let's get started!",
      });
    }

    setNotiList(newNoti);
  }, [metrics, goals]);

  return (
    <div className="notification-page">
      <h2 className="noti-heading">🔔 Your Health Updates</h2>
      <div className="noti-list">
        {notiList.length > 0 ? (
          notiList.map((note, index) => (
            <div key={index} className="noti-card">
              <div className="noti-icon">{note.icon}</div>
              <div className="noti-message">{note.message}</div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", color: "#555", marginTop: "2rem" }}>
            No notifications at the moment. 🎉
          </p>
        )}
      </div>
    </div>
  );
};

export default Notifications;