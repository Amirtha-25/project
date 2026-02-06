import { useEffect, useState } from "react";
import "../styles/patient.css";

function MyAppointments() {
  const patient = JSON.parse(localStorage.getItem("patient"));
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!patient || !patient.id) {
      setError("No patient found in localStorage");
      setLoading(false);
      return;
    }

    fetch(`http://localhost:8080/api/appointments/${patient.id}`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch appointments");
        return res.json();
      })
      .then(data => {
        // Normalize the data to always be an array
        if (!data) {
          setAppointments([]);
        } else if (Array.isArray(data)) {
          setAppointments(data);
        } else {
          setAppointments([data]); // single object -> array
        }
      })
      .catch(err => {
        console.error("Error fetching appointments:", err);
        setError("Could not load appointments");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [patient?.id]);

  if (loading) return <div className="card">Loading appointments...</div>;
  if (error) return <div className="card">Error: {error}</div>;
  if (appointments.length === 0) return <div className="card">No appointments found.</div>;

  return (
    <div className="card">
      <h3>My Appointments</h3>

      <table>
        <thead>
          <tr>
            <th>Doctor ID</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map(a => (
            <tr key={a.appointmentId}>
              <td>{a.doctorId}</td>
              <td>{a.appointmentDate}</td>
              <td>{a.appointmentTime}</td>
              <td>
                <span className={`badge ${a.status?.toLowerCase()}`}>
                  {a.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MyAppointments;
