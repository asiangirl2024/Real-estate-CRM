import { NavLink } from "react-router-dom";

export default function Sidebar() {
  // 🔹 Read logged-in user
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div
      style={{
        width: 220,
        background: "#1e293b",
        color: "white",
        padding: 20,
        minHeight: "100vh",
      }}
    >
      <h2>CRM</h2>

      <ul style={{ listStyle: "none", padding: 0, lineHeight: "2.2em" }}>
        <li>
          <NavLink to="/" style={{ color: "white", textDecoration: "none" }}>
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink to="/deals" style={{ color: "white", textDecoration: "none" }}>
            Deals
          </NavLink>
        </li>

        <li>
          <NavLink to="/properties" style={{ color: "white", textDecoration: "none" }}>
            Properties
          </NavLink>
        </li>

        <li>
          <NavLink to="/clients" style={{ color: "white", textDecoration: "none" }}>
            Clients
          </NavLink>
        </li>

        {/* ✅ Only admin can see Settings */}
        {user?.role === "admin" && (
          <li>
            <NavLink to="/settings" style={{ color: "white", textDecoration: "none" }}>
              Settings
            </NavLink>
          </li>
        )}
      </ul>
    </div>
  );
}