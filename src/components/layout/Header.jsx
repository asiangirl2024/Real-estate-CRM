import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase";
import { useAuth } from "../../context/AuthContext";

export default function Header() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();

  const logout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  // ✅ priority: Firestore name → Auth displayName → email
  const displayName =
    profile?.name ||
    user?.displayName ||
    user?.email?.split("@")[0] ||
    "User";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        borderBottom: "1px solid #ddd",
      }}
    >
      <h3 style={{ margin: 0 }}>Real Estate CRM</h3>

      <div style={{ flex: 1, textAlign: "center" }}>
        <strong>Welcome, {displayName}</strong>
      </div>

      <div>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}