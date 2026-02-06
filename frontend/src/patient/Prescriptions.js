import { useEffect, useState } from "react";
import "../styles/patient.css";

function Prescriptions() {
  const patient = JSON.parse(localStorage.getItem("patient"));
  const [list, setList] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8080/api/prescriptions/${patient.id}`)
      .then(res => res.json())
      .then(setList);
  }, [patient.id]);

  return (
    <div className="card">
      <h3>Prescriptions</h3>

      <ul>
        {list.map(p => (
          <li key={p.prescriptionId}>
            <b>{p.medicineName}</b> – {p.dosage}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Prescriptions;
