import { useEffect, useState } from "react";

function DoctorAppointments() {
  const doctorId = Number(localStorage.getItem("doctorId"));
  const [appointments, setAppointments] = useState([]);
  const [formData, setFormData] = useState({});
  const [completedIds, setCompletedIds] = useState([]); // 🔒 lock completed

  const loadAppointments = () => {
    fetch(`http://localhost:8080/api/appointments/doctor/${doctorId}`)
      .then(res => res.json())
      .then(data => setAppointments(data));
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const handleChange = (id, field, value) => {
    setFormData(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value
      }
    }));
  };

  const submitTreatment = async (a) => {
    const data = formData[a.appointmentId];
    if (!data?.diagnosis || !data?.medicine || !data?.dosage) {
      alert("Fill diagnosis and prescription");
      return;
    }

    // 🔒 Immediately lock UI (prevents re-edit)
    setCompletedIds(prev => [...prev, a.appointmentId]);

    // 1️⃣ save diagnosis
    await fetch("http://localhost:8080/doctor/actions/diagnosis", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        appointmentId: a.appointmentId,
        patientId: a.patientId,
        doctorId,
        diagnosis: data.diagnosis,
        visitDate: new Date().toISOString().slice(0, 10)
      })
    });

    // 2️⃣ save prescription
    await fetch("http://localhost:8080/api/prescriptions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        patientId: a.patientId,
        doctorId,
        medicineName: data.medicine,
        dosage: data.dosage
      })
    });

    // 3️⃣ mark appointment completed
    await fetch(
      `http://localhost:8080/api/appointments/complete/${a.appointmentId}`,
      { method: "PUT" }
    );

    // 🔥 remove from UI completely
    setAppointments(prev =>
      prev.filter(x => x.appointmentId !== a.appointmentId)
    );

    alert("Treatment completed");
  };

  return (
    <div className="card">
      <h2>Doctor Appointments</h2>

      {appointments.length === 0 && (
        <p style={{ color: "green" }}>No pending patients 🎉</p>
      )}

      {appointments.map(a => {
        const locked = completedIds.includes(a.appointmentId);

        return (
          <div
  key={a.appointmentId}
  className="appointment-box"
  style={{ background: locked ? "#e9f7ef" : "#f9fbff" }}
>
            <p><b>Patient ID:</b> {a.patientId}</p>
            <p><b>Department:</b> {a.department}</p>

            <textarea
              placeholder="Diagnosis"
              disabled={locked}
              value={formData[a.appointmentId]?.diagnosis || ""}
              onChange={e =>
                handleChange(a.appointmentId, "diagnosis", e.target.value)
              }
              style={{ width: "100%", marginBottom: "8px" }}
            />

            <input
              placeholder="Medicine Name"
              disabled={locked}
              value={formData[a.appointmentId]?.medicine || ""}
              onChange={e =>
                handleChange(a.appointmentId, "medicine", e.target.value)
              }
              style={{ width: "100%", marginBottom: "8px" }}
            />

            <input
              placeholder="Dosage"
              disabled={locked}
              value={formData[a.appointmentId]?.dosage || ""}
              onChange={e =>
                handleChange(a.appointmentId, "dosage", e.target.value)
              }
              style={{ width: "100%", marginBottom: "10px" }}
            />

            <button
              disabled={locked}
              style={{
                background: locked ? "#6c757d" : "#28a745",
                cursor: locked ? "not-allowed" : "pointer",
                padding: "10px",
                borderRadius: "6px"
              }}
              onClick={() => submitTreatment(a)}
            >
              {locked ? "Completed" : "Submit & Complete"}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default DoctorAppointments;
