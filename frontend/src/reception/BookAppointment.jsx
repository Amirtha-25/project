import { useEffect, useState } from "react";
import "../styles/dashboard.css";

function BookAppointment() {
  const [doctors, setDoctors] = useState([]);
  const [patientId, setPatientId] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/reception/doctors")
      .then(res => res.json())
      .then(data => setDoctors(data));
  }, []);

  const book = () => {
    fetch("http://localhost:8080/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        patientId,
        doctorId,
        department: doctors.find(d => d.doctorId == doctorId)?.department,
        appointmentDate: date,
        appointmentTime: time
      })
    })
      .then(res => res.json())
      .then(() => alert("Appointment Requested"));
  };

  return (
    <div className="card">
      <h3>Book Appointment</h3>

      <input placeholder="Patient ID"
        onChange={e => setPatientId(e.target.value)} />

      <select onChange={e => setDoctorId(e.target.value)}>
        <option>Select Doctor</option>
        {doctors.map(d => (
          <option key={d.doctorId} value={d.doctorId}>
            {d.doctorName} - {d.department}
          </option>
        ))}
      </select>

      <input type="date" onChange={e => setDate(e.target.value)} />
      <input placeholder="Time (10:00 AM)" onChange={e => setTime(e.target.value)} />

      <button onClick={book}>Book</button>
    </div>
  );
}

export default BookAppointment;
