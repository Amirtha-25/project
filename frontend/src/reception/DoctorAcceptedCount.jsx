import { useEffect, useState } from "react";
import "../styles/reception.css";

function DoctorAcceptedCount() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/reception/doctors/accepted-count")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setDoctors(data);
        } else {
          console.error("Expected array, got:", data);
          setDoctors([]);
        }
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="card">
      <h3>Doctor-wise Accepted Appointments</h3>

      {doctors.length === 0 && <p>No data available</p>}

      {doctors.map(d => (
        <div key={d.doctorId} className="request-box">
          <p><b>Doctor ID:</b> {d.doctorId}</p>
          <p><b>Doctor Name:</b> {d.doctorName}</p>

          <p>
            <b>Accepted Count:</b>{" "}
            <span
              style={{
                color: d.acceptedCount >= 5 ? "red" : "green",
                fontWeight: "bold"
              }}
            >
              {d.acceptedCount}
            </span>
          </p>

          {d.acceptedCount >= 5 && (
            <p style={{ color: "red" }}>Limit Reached</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default DoctorAcceptedCount;
