import { useNavigate } from "react-router-dom";
import "../styles/doctor.css";

function DoctorDashboard() {
  const navigate = useNavigate();

  return (
    <>
      <div className="header">
        <h2>Doctor Dashboard</h2>
      </div>

      <div className="dashboard-actions">
        <div className="action-card" onClick={() => navigate("/doctor/appointments")}>
          <h3>View Appointments</h3>
          <p>Consult & complete visits</p>
        </div>

        <div className="action-card" onClick={() => navigate("/doctor/history")}>
          <h3>Medical History</h3>
          <p>Past patient records</p>
        </div>
      </div>
    </>
  );
}

export default DoctorDashboard;
