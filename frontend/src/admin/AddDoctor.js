import { useEffect, useState } from "react";
import API from "../api";

function AddDoctor() {
  const [doctor, setDoctor] = useState({
    doctorName: "",
    specialist: "",
    department: ""
  });

  const [doctors, setDoctors] = useState([]);

  const loadDoctors = () => {
    fetch(`${API}/reception/doctors`)
      .then((res) => res.json())
      .then((data) => setDoctors(Array.isArray(data) ? data : []))
      .catch(() => setDoctors([]));
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const submit = () => {
    fetch(`${API}/admin/doctor`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(doctor)
    })
      .then((res) => res.json())
      .then((d) => {
        alert(`Doctor Registered\n\nID: ${d.doctorId}\nPassword: ${d.password}`);

        setDoctor({ doctorName: "", specialist: "", department: "" });
        loadDoctors();
      })
      .catch((err) => {
        console.log(err);
        alert("Doctor registration failed");
      });
  };

  const deleteDoctor = (id) => {
    if (!window.confirm("Delete this doctor?")) return;

    fetch(`${API}/admin/doctor/${id}`, {
      method: "DELETE"
    }).then(() => loadDoctors());
  };

  return (
    <div className="card">
      <h3>Add Doctor</h3>

      {/* FORM */}
      <input
        placeholder="Doctor Name"
        value={doctor.doctorName}
        onChange={(e) => setDoctor({ ...doctor, doctorName: e.target.value })}
      />

      <input
        placeholder="Specialist"
        value={doctor.specialist}
        onChange={(e) => setDoctor({ ...doctor, specialist: e.target.value })}
      />

      <input
        placeholder="Department"
        value={doctor.department}
        onChange={(e) => setDoctor({ ...doctor, department: e.target.value })}
      />

      <button onClick={submit}>Register</button>

      <hr />

      {/* TABLE */}
      <h3>Doctor List</h3>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Specialist</th>
            <th>Department</th>
            <th>Password</th> {/* ✅ Added */}
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {doctors.map((d) => (
            <tr key={d.doctorId}>
              <td>{d.doctorId}</td>
              <td>{d.doctorName}</td>
              <td>{d.specialist}</td>
              <td>{d.department}</td>
              <td>{d.password}</td> {/* ✅ Added */}
              <td>
                <button
                  style={{ background: "red", color: "white" }}
                  onClick={() => deleteDoctor(d.doctorId)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {doctors.length === 0 && (
            <tr>
              <td colSpan="6">No doctors found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AddDoctor;