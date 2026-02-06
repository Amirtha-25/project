import { useEffect, useState } from "react";
import "../styles/patient.css";

function Bills() {
  const patient = JSON.parse(localStorage.getItem("patient"));
  const [bills, setBills] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8080/api/bills/${patient.id}`)
      .then(res => res.json())
      .then(data => setBills(Array.isArray(data) ? data : []))
  }, [patient.id]);

  return (
    <div className="card">
      <h3>Bills</h3>

      <table>
        <thead>
          <tr>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {bills.map(b => (
            <tr key={b.id}>
              <td>₹ {b.amount}</td>
              <td>
                <span className={`badge ${b.status === "PAID" ? "completed" : "pending"}`}>
                  {b.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Bills;
