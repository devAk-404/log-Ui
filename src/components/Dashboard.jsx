import { useEffect, useState } from "react";
import API from "../api";

export default function Dashboard({ setToken }) {
  const [logs, setLogs] = useState([]);
  const [stats, setStats] = useState({ info: 0, warn: 0, error: 0 });

  const [service, setService] = useState("frontend");
  const [level, setLevel] = useState("info");
  const [message, setMessage] = useState("");
  const [metadata, setMetadata] = useState("");

  const fetchLogs = async () => {
    try {
      const res = await API.get("/log/logs");
      setLogs(res.data.data || []);
    } catch (err) {
      console.error("Logs error:", err);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await API.get("/log/logs/stats");
      const formatted = { info: 0, warn: 0, error: 0 };

      res.data.forEach((item) => {
        formatted[item._id] = item.count;
      });

      setStats(formatted);
    } catch (err) {
      console.error("Stats error:", err);
    }
  };

  const createLog = async () => {
    if (!message) return alert("Message required");

    try {
      await API.post("/log/logs", {
        service,
        level,
        message,
        metadata: metadata ? JSON.parse(metadata) : {}
      });

      setMessage("");
      setMetadata("");

      fetchLogs();
      fetchStats();
    } catch (err) {
      console.error("Create log error:", err);
      alert("Invalid metadata JSON or request failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  useEffect(() => {
    fetchLogs();
    fetchStats();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      <button onClick={logout}>Logout</button>

      <h3>Create Log</h3>

      <input
        placeholder="service"
        value={service}
        onChange={(e) => setService(e.target.value)}
      />

      <select value={level} onChange={(e) => setLevel(e.target.value)}>
        <option value="info">info</option>
        <option value="warn">warn</option>
        <option value="error">error</option>
      </select>

      <input
        placeholder="message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <input
        placeholder='metadata (JSON optional)'
        value={metadata}
        onChange={(e) => setMetadata(e.target.value)}
      />

      <button onClick={createLog}>Add Log</button>

      <h3>Stats</h3>
      <pre>{JSON.stringify(stats, null, 2)}</pre>

      <h3>Logs</h3>
      {logs.map((log) => (
        <div key={log._id}>
          <b>{log.level}</b> | {log.service} - {log.message}
        </div>
      ))}
    </div>
  );
}