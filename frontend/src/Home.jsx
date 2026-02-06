import { useNavigate } from "react-router-dom";
import "./styles/home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h1>Hospital Management System</h1>
      <p>Select Your Role</p>

      <div className="role-grid">
        <div className="role-card" onClick={() => navigate("/patient/login")}>
          <h3>Patient</h3>
          <p>Book & View Appointments</p>
        </div>

        <div className="role-card" onClick={() => navigate("/doctor/login")}>
          <h3>Doctor</h3>
          <p>Manage Treatments</p>
        </div>

        <div className="role-card" onClick={() => navigate("/reception/login")}>
          <h3>Reception</h3>
          <p>Register & Schedule</p>
        </div>

        {/* ✅ ADMIN */}
        <div className="role-card admin" onClick={() => navigate("/admin/login")}>
          <h3>Admin</h3>
          <p>Manage Doctors & Receptionists</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
