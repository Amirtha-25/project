import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/doctor.css";

function AddPrescription() {
  const { state } = useLocation(); // appointment
  const navigate = useNavigate();

  const [diagnosis, setDiagnosis] = useState("");
  const [medicine, setMedicine] = useState("");
  const [dosage, setDosage] = useState("");

  const submitTreatment = async () => {
    // 1️⃣ Save Diagnosis
    await fetch("http://localhost:8080/doctor/actions/diagnosis", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        appointmentId: state.appointmentId,
        patientId: state.patientId,
        doctorId: state.doctorId,
        diagnosis,
        visitDate: new Date().toISOString().slice(0, 10)
      })
    });

    // 2️⃣ Save Prescription
    await fetch("http://localhost:8080/api/prescriptions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        patientId: state.patientId,
        doctorId: state.doctorId,
        medicineName: medicine,
        dosage
      })
    });

    // 3️⃣ Mark Appointment Completed
    await fetch(
      `http://localhost:8080/api/appointments/complete/${state.appointmentId}`,
      { method: "PUT" }
    );

    alert("Treatment completed successfully!");
    navigate("/doctor/appointments");
  };

  return (
    <div className="card">
      <h3>Treat Patient (ID: {state.patientId})</h3>

      <textarea
        placeholder="Diagnosis"
        onChange={e => setDiagnosis(e.target.value)}
      />

      <input
        placeholder="Medicine Name"
        onChange={e => setMedicine(e.target.value)}
      />

      <input
        placeholder="Dosage"
        onChange={e => setDosage(e.target.value)}
      />

      <button onClick={submitTreatment}>Complete Treatment</button>
    </div>
  );
}

export default AddPrescription;
