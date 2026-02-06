import React, { useEffect, useState } from "react";
import axios from "axios";

function ManagePatients() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    const res = await axios.get("http://localhost:8080/admin/patients");
    setPatients(res.data);
  };

  const deletePatient = async (id) => {
    if (!window.confirm("Are you sure you want to delete this patient?")) return;

    await axios.delete(`http://localhost:8080/admin/patient/${id}`);
    loadPatients();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Manage Patients</h2>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.phone}</td>
              <td>{p.active ? "ACTIVE" : "INACTIVE"}</td>
              <td>
                {p.active && (
                  <button onClick={() => deletePatient(p.id)}>
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ManagePatients;
