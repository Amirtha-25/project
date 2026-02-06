import { useEffect, useState } from "react";
import "../styles/reception.css";

function ReceptionRequests() {
  const [requests, setRequests] = useState([]);

  const load = () => {
    fetch("http://localhost:8080/reception/appointments/requested")
      .then(res => res.json())
      .then(data => {
        console.log("API response:", data);

        // ✅ SAFE HANDLING
        if (Array.isArray(data)) {
          setRequests(data);
        } else if (Array.isArray(data.data)) {
          setRequests(data.data);
        } else {
          setRequests([]);
        }
      })
      .catch(err => {
        console.error(err);
        setRequests([]);
      });
  };

  useEffect(() => {
    load();
  }, []);

  const process = (id, accept) => {
    fetch(
      `http://localhost:8080/reception/appointment/${id}/process?accept=${accept}`,
      { method: "PUT" }
    ).then(() => load());
  };

  return (
    <div className="card">
      <h3>Appointment Requests</h3>

      {requests.length === 0 && <p>No pending requests</p>}

      {Array.isArray(requests) &&
        requests.map(r => (
          <div key={r.appointmentId} className="request-box">
            <p><b>Patient ID:</b> {r.patientId}</p>
            <p><b>Doctor ID:</b> {r.doctorId}</p>
            <p><b>Department:</b> {r.department}</p>

            <button
              className="accept"
              onClick={() => process(r.appointmentId, true)}
            >
              Accept
            </button>

            <button
              className="reject"
              onClick={() => process(r.appointmentId, false)}
            >
              Reject
            </button>
          </div>
        ))}
    </div>
  );
}

export default ReceptionRequests;
