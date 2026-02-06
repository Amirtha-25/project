import { useState } from "react";
import "../styles/reception.css";

function UpdatePayment() {
  const [billId, setBillId] = useState("");

  const pay = () => {
    fetch(`http://localhost:8080/reception/bill/pay/${billId}`, {
      method: "PUT"
    }).then(() => alert("Payment Updated"));
  };

  return (
    <div className="card">
      <h3>Update Payment</h3>
      <input placeholder="Bill ID" onChange={e => setBillId(e.target.value)} />
      <button onClick={pay}>Mark Paid</button>
    </div>
  );
}

export default UpdatePayment;
