import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

function ReceptionLogin() {
  const [id, setId] = useState("");        // receptionistId
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = () => {
    fetch("http://localhost:8080/reception/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ receptionistId: Number(id), password })
    })
      .then(async (res) => {
  if (!res.ok) {
    const msg = await res.text();
    throw new Error(msg || "Login failed");
  }
  return res.json();
})
      .then(data => {
  // 🔥 STORE receptionistId for future use
  localStorage.setItem("receptionistId", data.receptionistId);

  alert(`Welcome ${data.name}!`);
  navigate("/reception/dashboard");
})

      .catch(err => alert(err.message));
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Receptionist Login</h2>
        <input
          placeholder="Receptionist ID"
          value={id}
          onChange={e => setId(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button onClick={login}>Login</button>
      </div>
    </div>
  );
}

export default ReceptionLogin;
