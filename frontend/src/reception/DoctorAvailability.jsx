import { useEffect, useState } from "react";
import "../styles/reception.css";

function DoctorAvailability() {
  const [docs, setDocs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/reception/doctors")
      .then(res => res.json())
      .then(setDocs);
  }, []);

  return (
    <div className="card">
      <h3>Doctor Availability</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Department</th>
          </tr>
        </thead>
        <tbody>
          {docs.map(d => (
            <tr key={d.doctorId}>
              <td>{d.doctorId}</td>
              <td>{d.doctorName}</td>
              <td>{d.department}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default DoctorAvailability;
