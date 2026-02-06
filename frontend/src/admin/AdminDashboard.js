import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const nav = useNavigate();

  return (
    <div className="card">
      <h2>Admin Dashboard</h2>

      <button onClick={() => nav("/admin/add-doctor")}>
        Register Doctor
      </button>

      <button onClick={() => nav("/admin/add-receptionist")}>
        Register Receptionist
      </button>

      <button onClick={() => nav("/admin/manage-patients")}>
  Manage Users
</button>

    </div>
  );
}

export default AdminDashboard;
