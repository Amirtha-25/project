import { useState } from "react";
import "../styles/reception.css";

function GenerateBill() {
  const [patientId, setPatientId] = useState("");
  const [amount, setAmount] = useState("");

  const generate = () => {
    fetch("http://localhost:8080/reception/bill", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ patientId, amount })
    }).then(() => alert("Bill Generated"));
  };

  return (
    <div className="card">
      <h3>Generate Bill</h3>
      <input placeholder="Patient ID" onChange={e => setPatientId(e.target.value)} />
      <input placeholder="Amount" onChange={e => setAmount(e.target.value)} />
      <button onClick={generate}>Generate</button>
    </div>
  );
}

export default GenerateBill;
