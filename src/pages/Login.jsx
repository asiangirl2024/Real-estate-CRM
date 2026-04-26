import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { users } from "../data/users";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!foundUser) {
      setError("Invalid credentials");
      return;
    }

    localStorage.setItem("user", JSON.stringify(foundUser));
    navigate("/");
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0b1f3a", // navy blue
      }}
    >
      <div
        style={{
          width: 340,
          padding: 30,
          background: "white",
          borderRadius: 12,
          textAlign: "center",
        }}
      >
        <h1 style={{ marginBottom: 5 }}>RealEstate CRM</h1>
        <h3 style={{ marginTop: 0, marginBottom: 20, fontWeight: 400 }}>
          Login
        </h3>

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", marginBottom: 10, padding: 8 }}
        />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", marginBottom: 10, padding: 8 }}
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: 10,
            backgroundColor: "#0b1f3a",
            color: "white",
            border: "none",
            cursor: "pointer",
            borderRadius: 6,
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}