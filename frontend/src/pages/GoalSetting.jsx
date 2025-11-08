import React, { useEffect, useState } from "react";
import axios from "axios";

const GoalSetting = () => {
  const [goals, setGoals] = useState([]);
  const [form, setForm] = useState({ type: "", targetValue: "" });
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const goalColors = {
    steps: "#3b82f6",
    hydration: "#06b6d4",
    heartRate: "#ef4444",
    sleep: "#6366f1",
  };

  const goalEmojis = {
    steps: "🚶‍♀",
    hydration: "💧",
    heartRate: "❤",
    sleep: "🛌",
  };

  const fetchGoals = async () => {
    try {
      const res = await axios.get("http://localhost:3000/goal", {
        withCredentials: true,
      });
      setGoals(res.data);
    } catch (err) {
      setError("Failed to load goals");
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await axios.post("http://localhost:3000/goal", form, {
        withCredentials: true,
      });
      setForm({ type: "", targetValue: "" });
      fetchGoals();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add goal");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this goal?")) return;
    try {
      await axios.delete(`http://localhost:3000/goal/${id}`, {
        withCredentials: true,
      });
      fetchGoals();
    } catch (err) {
      alert("Failed to delete goal");
    }
  };

  const handleUpdate = async (id) => {
    try {
      await axios.put(
        `http://localhost:3000/goal/${id}`,
        { targetValue: editValue },
        { withCredentials: true }
      );
      setEditId(null);
      setEditValue("");
      fetchGoals();
    } catch (err) {
      alert("Failed to update goal");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🎯 Your Health Goals</h2>
      <p style={styles.subtitle}>Track, Update & Stay Consistent 💪</p>

      <form style={styles.form} onSubmit={handleSubmit}>
        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          required
          style={styles.select}
        >
          <option value="">Select Goal Type</option>
          <option value="steps">Steps</option>
          <option value="hydration">Hydration (L)</option>
          <option value="heartRate">Heart Rate (bpm)</option>
          <option value="sleep">Sleep (hours)</option>
        </select>
        <input
          type="number"
          name="targetValue"
          placeholder="Enter Target Value"
          value={form.targetValue}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? "Saving..." : "Add Goal"}
        </button>
        {error && <p style={styles.error}>{error}</p>}
      </form>

      <div style={styles.grid}>
        {goals.map((goal) => (
          <div
            key={goal._id}
            style={{
              ...styles.card,
              borderColor: goalColors[goal.type],
            }}
          >
            <div style={styles.emoji}>{goalEmojis[goal.type]}</div>
            <h3 style={styles.cardTitle}>{goal.type.toUpperCase()}</h3>
            <p>🎯 Target: {goal.targetValue}</p>

            {editId === goal._id ? (
              <div style={{ marginTop: "1rem" }}>
                <input
                  type="number"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  placeholder="New Target"
                  style={styles.input}
                />
                <button
                  onClick={() => handleUpdate(goal._id)}
                  style={{
                    ...styles.cardButton,
                    backgroundColor: "#10b981",
                    marginTop: "0.5rem",
                  }}
                >
                  ✅ Save
                </button>
                <button
                  onClick={() => setEditId(null)}
                  style={{
                    ...styles.cardButton,
                    backgroundColor: "#d1d5db",
                    color: "#333",
                    marginLeft: "0.5rem",
                  }}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <button
                  style={{
                    ...styles.cardButton,
                    backgroundColor: "#6366f1",
                  }}
                  onClick={() => {
                    setEditId(goal._id);
                    setEditValue(goal.targetValue);
                  }}
                >
                  ✏️ Edit
                </button>
                <button
                  style={{
                    ...styles.cardButton,
                    backgroundColor: "#ef4444",
                    marginLeft: "0.5rem",
                  }}
                  onClick={() => handleDelete(goal._id)}
                >
                  🗑️ Delete
                </button>
              </>
            )}
          </div>
        ))}
      </div>

      <footer style={styles.footer}>
        “Small steps every day lead to big changes tomorrow.” 🌱
      </footer>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "'Segoe UI', sans-serif",
    padding: "2rem",
    maxWidth: "1000px",
    margin: "0 auto",
    textAlign: "center",
  },
  title: {
    fontSize: "2rem",
    fontWeight: "bold",
    marginBottom: "0.5rem",
  },
  subtitle: {
    fontSize: "1.1rem",
    marginBottom: "2rem",
    color: "#555",
  },
  form: {
    display: "flex",
    gap: "1rem",
    marginBottom: "2rem",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  select: {
    padding: "0.75rem 1rem",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "1px solid #ccc",
    minWidth: "180px",
  },
  input: {
    padding: "0.75rem 1rem",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "1px solid #ccc",
    minWidth: "180px",
  },
  button: {
    backgroundColor: "#14b8a6",
    color: "white",
    fontSize: "1rem",
    padding: "0.75rem 1.5rem",
    border: "none",
    borderRadius: "999px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  error: {
    color: "red",
    marginTop: "0.5rem",
    fontSize: "0.9rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "1.5rem",
  },
  card: {
    border: "2px solid #ddd",
    borderRadius: "12px",
    padding: "1.5rem",
    background: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
    textAlign: "center",
  },
  emoji: {
    fontSize: "2rem",
    marginBottom: "0.5rem",
  },
  cardTitle: {
    fontSize: "1.3rem",
    fontWeight: "bold",
    marginBottom: "0.5rem",
  },
  cardButton: {
    color: "white",
    padding: "0.5rem 1rem",
    border: "none",
    borderRadius: "999px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  footer: {
    marginTop: "3rem",
    fontStyle: "italic",
    color: "#666",
  },
};

export default GoalSetting;