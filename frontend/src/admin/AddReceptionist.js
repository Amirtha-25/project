import { useEffect, useState } from "react";
import API from "../api";
import "../styles/reception.css";

function AddReceptionist() {
  const [rec, setRec] = useState({
    name: "",
    age: "",
    gender: "",
    phone: ""
  });

  const [receptionists, setReceptionists] = useState([]);

  // LOAD RECEPTIONISTS
  const loadReceptionists = () => {
    fetch(`${API}/admin/receptionists`)
      .then((res) => res.json())
      .then((data) => {
        setReceptionists(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error(err);
        setReceptionists([]);
      });
  };

  useEffect(() => {
    loadReceptionists();
  }, []);

  // ADD RECEPTIONIST
  const submit = () => {
    fetch(`${API}/admin/receptionist`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(rec)
    })
      .then((res) => res.json())
      .then((r) => {
        alert(
          "Receptionist Registered\n\n" +
            "ID: " +
            r.receptionistId +
            "\n" +
            "Password: " +
            r.password
        );

        setRec({ name: "", age: "", gender: "", phone: "" });
        loadReceptionists();
      })
      .catch((err) => {
        console.log(err);
        alert("Receptionist registration failed");
      });
  };

  // DELETE RECEPTIONIST
  const deleteReceptionist = (id) => {
    if (!window.confirm("Delete receptionist?")) return;

    fetch(`${API}/admin/receptionist/${id}`, {
      method: "DELETE"
    }).then(() => loadReceptionists());
  };

  return (
    <div className="card">
      <h3>Add Receptionist</h3>

      <input
        placeholder="Name"
        value={rec.name}
        onChange={(e) => setRec({ ...rec, name: e.target.value })}
      />

      <input
        placeholder="Age"
        type="number"
        value={rec.age}
        onChange={(e) => setRec({ ...rec, age: e.target.value })}
      />

      <input
        placeholder="Gender"
        value={rec.gender}
        onChange={(e) => setRec({ ...rec, gender: e.target.value })}
      />

      <input
        placeholder="Phone"
        value={rec.phone}
        onChange={(e) => setRec({ ...rec, phone: e.target.value })}
      />

      <button onClick={submit}>Register</button>

      <hr />

      <h3>Receptionist List</h3>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Phone</th>
            <th>Password</th> {/* ✅ Added */}
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {receptionists.map((r) => (
            <tr key={r.receptionistId}>
              <td>{r.receptionistId}</td>
              <td>{r.name}</td>
              <td>{r.age}</td>
              <td>{r.gender}</td>
              <td>{r.phone}</td>
              <td>{r.password}</td> {/* ✅ Added */}
              <td>
                <button
                  style={{ background: "red", color: "white" }}
                  onClick={() => deleteReceptionist(r.receptionistId)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {receptionists.length === 0 && (
            <tr>
              <td colSpan="7">No receptionists found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AddReceptionist;