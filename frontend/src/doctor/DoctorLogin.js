import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

function DoctorLogin() {
  const [doctorId, setDoctorId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = () => {
    fetch("http://localhost:8080/doctor/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ doctorId, password })
    })
      .then(res => res.text())
      .then(data => {
        if (data === "SUCCESS") {
          localStorage.setItem("doctorId", doctorId);
          navigate("/doctor/dashboard");
        } else {
          alert("Invalid Doctor Login");
        }
      });
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Doctor Login</h2>
        <input placeholder="Doctor ID" onChange={e => setDoctorId(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <button onClick={login}>Login</button>
      </div>
    </div>
  );
}

export default DoctorLogin;
