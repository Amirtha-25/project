import { useNavigate } from "react-router-dom";
import "../styles/patient.css";

function PatientDashboard() {
  const navigate = useNavigate();
  const patient = JSON.parse(localStorage.getItem("patient"));

  return (
    <>
      <div className="header">
        <h2>Welcome, {patient?.name}</h2>
      </div>

      <div className="dashboard-actions">
        <div className="action-card" onClick={() => navigate("/patient/book")}>
          <h3>Book Appointment</h3>
          <p>Request doctor consultation</p>
        </div>

        <div className="action-card" onClick={() => navigate("/patient/appointments")}>
          <h3>My Appointments</h3>
          <p>Track appointment status</p>
        </div>

        <div className="action-card" onClick={() => navigate("/patient/prescriptions")}>
          <h3>Prescriptions</h3>
          <p>View doctor prescriptions</p>
        </div>

        <div className="action-card" onClick={() => navigate("/patient/bills")}>
          <h3>Bills</h3>
          <p>View payment details</p>
        </div>
      </div>
    </>
  );
}

export default PatientDashboard;
