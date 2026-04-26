import { useState } from "react";

export default function Settings() {
  const [name, setName] = useState("Admin");
  const [email, setEmail] = useState("admin@realestate.com");
  const [password, setPassword] = useState("");
  const user = JSON.parse(localStorage.getItem("user"));

if (user.role !== "admin") {
  return <h2>Access Denied</h2>;
}

  const handleSave = () => {
    alert("Settings updated!");
  };

  return (
    <div style={{ maxWidth: "500px", background: "white", padding: "20px", borderRadius: "10px" }}>
      <h2>Settings</h2>

      <label>Name</label>
      <input value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />

      <label>Email</label>
      <input value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />

      <label>Password</label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={inputStyle}
      />

      <button onClick={handleSave} style={saveBtn}>
        Save Changes
      </button>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "8px 0 15px",
  border: "1px solid #ccc",
  borderRadius: "5px",
};

const saveBtn = {
  background: "#2563eb",
  color: "white",
  padding: "10px",
  width: "100%",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};