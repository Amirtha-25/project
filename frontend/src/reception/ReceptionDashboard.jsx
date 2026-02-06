import { useNavigate } from "react-router-dom";
import "../styles/reception.css";

function ReceptionDashboard() {
  const navigate = useNavigate();

  return (
    <>
      <div className="header">
        <h2>Reception Dashboard</h2>
      </div>

      <div className="dashboard-actions">

        <div
          className="action-card"
          onClick={() => navigate("/reception/register")}
        >
          <h3>Register Patient</h3>
        </div>

        <div
          className="action-card"
          onClick={() => navigate("/reception/requests")}
        >
          <h3>Appointment Requests</h3>
        </div>

        {/* ✅ NEW BUTTON */}
        <div
          className="action-card"
          onClick={() => navigate("/reception/doctor-count")}
        >
          <h3>Doctor Accepted Count</h3>
        </div>

        <div
          className="action-card"
          onClick={() => navigate("/reception/bill")}
        >
          <h3>Generate Bill</h3>
        </div>

        <div
          className="action-card"
          onClick={() => navigate("/reception/payment")}
        >
          <h3>Update Payment</h3>
        </div>

      </div>
    </>
  );
}

export default ReceptionDashboard;
