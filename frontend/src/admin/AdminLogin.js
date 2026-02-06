import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function AdminLogin() {
  const nav = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    fetch(`${API}/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    })
      .then(res => {
        if (!res.ok) throw new Error("Invalid login");
        return res.json();
      })
      .then(data => {
        // ✅ save admin session
        localStorage.setItem("admin", JSON.stringify(data));

        // ✅ go to dashboard
        nav("/admin/dashboard");
      })
      .catch(() => {
        alert("Invalid Admin Credentials");
      });
  };

  return (
    <div className="card">
      <h2>Admin Login</h2>

      <input
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button onClick={login}>Login</button>
    </div>
  );
}

export default AdminLogin;
