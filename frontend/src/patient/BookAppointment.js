import { useEffect, useState } from "react";
import "../styles/patient.css";

function BookAppointment() {
  const patient = JSON.parse(localStorage.getItem("patient"));
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [department, setDepartment] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/doctor/all")
      .then(res => res.json())
      .then(setDoctors);
  }, []);

  const book = () => {
    fetch("http://localhost:8080/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        patientId: patient.id,
        doctorId,
        department,
        appointmentDate: date,
        appointmentTime: time
      })
    })
      .then(res => res.json())
      .then(() => {
        alert("Appointment Requested Successfully!");
      });
  };

  return (
    <div className="card">
      <h3>Book Appointment</h3>

      <select onChange={e => {
        const d = doctors.find(x => x.doctorId == e.target.value);
        setDoctorId(d.doctorId);
        setDepartment(d.department);
      }}>
        <option>Select Doctor</option>
        {doctors.map(d => (
          <option key={d.doctorId} value={d.doctorId}>
            {d.doctorName} ({d.department})
          </option>
        ))}
      </select>

      <input type="date" onChange={e => setDate(e.target.value)} />
      <input placeholder="Time (eg: 10am)" onChange={e => setTime(e.target.value)} />

      <button onClick={book}>Request Appointment</button>
    </div>
  );
}

export default BookAppointment;
