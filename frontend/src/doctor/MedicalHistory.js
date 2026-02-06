import { useState } from "react";
import "../styles/doctor.css";

function MedicalHistory() {
  const [patientId, setPatientId] = useState("");
  const [records, setRecords] = useState([]);

  const load = () => {
    if (!patientId) {
      alert("Enter Patient ID");
      return;
    }

    fetch(`http://localhost:8080/doctor/actions/history/${patientId}`)
      .then(res => res.json())
      .then(data => {
        setRecords(Array.isArray(data) ? data : []);
      })
      .catch(err => {
        console.error(err);
        alert("Failed to load medical history");
      });
  };

  return (
    <div className="card">
      <h3>Medical History</h3>

      <input
        placeholder="Patient ID"
        value={patientId}
        onChange={e => setPatientId(e.target.value)}
      />

      <button onClick={load}>View</button>

      <br /><br />

      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Diagnosis</th>
          </tr>
        </thead>

        <tbody>
          {records.length === 0 ? (
            <tr>
              <td colSpan="2">No records found</td>
            </tr>
          ) : (
            records.map(r => (
              <tr key={r.id}>
                <td>{r.visitDate}</td>
                <td>{r.diagnosis}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default MedicalHistory;