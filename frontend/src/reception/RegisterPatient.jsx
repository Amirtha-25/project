import React, { useState, useEffect } from "react";
import axios from "axios";

function RegisterPatient() {
  const [patient, setPatient] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    email: ""
  });

  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);

  const receptionistId = localStorage.getItem("receptionistId");

  // 🔄 Load patients
  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const res = await axios.get("http://localhost:8080/reception/patients");
      setPatients(res.data);
    } catch (err) {
      console.error("Fetch patients error:", err);
    }
  };

  // ✏️ Handle input
  const handleChange = (e) => {
    setPatient({
      ...patient,
      [e.target.name]: e.target.value
    });
  };

  // ✅ Register patient
  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Prevent double submit
    if (loading) return;

    setLoading(true);

    try {
      const res = await axios.post(
        `http://localhost:8080/reception/patient?receptionistId=${receptionistId}`,
        patient
      );

      alert(
        "Patient Registered Successfully ✅\n\n" +
          "Patient ID: " + res.data.id + "\n" +
          "Password: " + res.data.password + "\n\n" +
          "Email sent to patient 📩"
      );

      // Clear form
      setPatient({
        name: "",
        age: "",
        gender: "",
        phone: "",
        email: ""
      });

      // Reload patient list
      fetchPatients();
    } catch (err) {
      console.log("Register error:", err);

      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.response?.data ||
        "Registration failed";

      alert(typeof msg === "string" ? msg : JSON.stringify(msg));
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Register Patient</h2>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "10px", maxWidth: "400px" }}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={patient.name}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={patient.age}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={patient.email}
          onChange={handleChange}
          required
        />

        <select
          name="gender"
          value={patient.gender}
          onChange={handleChange}
          required
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={patient.phone}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>

      <hr />

      <h3>Patient List</h3>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Phone</th>
            <th>Password</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {patients.length === 0 ? (
            <tr>
              <td colSpan="7">No patients found</td>
            </tr>
          ) : (
            patients.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.gender}</td>
                <td>{p.phone}</td>
                <td>{p.password}</td>
                <td>{p.email}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default RegisterPatient;