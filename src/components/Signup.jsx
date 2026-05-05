import { useState } from "react";
import API from "../api";

export default function Signup({ setToken, switchToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      await API.post("/user/register", { email, password });
      const res = await API.post("/user/login", { email, password });

      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);

    } catch (err) {
      alert("Signup failed");
    }
  };

  return (
    <div>
      <h2>Signup</h2>

      <input
        placeholder="email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        placeholder="password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleSignup}>Signup</button>

      <p>
        Already have account?{" "}
        <button onClick={switchToLogin}>Login</button>
      </p>
    </div>
  );
}