import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

function PatientLogin() {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

 const login = () => {
  fetch("http://localhost:8080/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id: Number(id), password })
  })
    .then(async (res) => {
      if (!res.ok) {
        const msg = await res.text();

        if (msg.includes("ACCOUNT_DISABLED")) {
          alert("Your account is disabled by admin");
        } else {
          alert("Invalid Patient ID or Password");
        }
        return null;
      }
      return res.json();
    })
    .then((data) => {
      if (data) {
        localStorage.setItem("patient", JSON.stringify(data));
        navigate("/patient/dashboard");
      }
    })
    .catch(() => {
      alert("Server error. Try again.");
    });
};

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Patient Login</h2>
        <input placeholder="Patient ID" onChange={e => setId(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <button onClick={login}>Login</button>
      </div>
    </div>
  );
}

export default PatientLogin;
