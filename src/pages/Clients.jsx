import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, addDoc } from "firebase/firestore";

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    property: "",
    agent: "",
  });

  // ✅ Live Firestore listener (correct)
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "clients"), (snapshot) => {
      const liveClients = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setClients(liveClients);
    });

    return () => unsubscribe();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddClient = async (e) => {
    e.preventDefault();

    // Close modal instantly
    setOpen(false);

    try {
      await addDoc(collection(db, "clients"), form);

      // ❌ DO NOT update state here
      // Firestore snapshot will update UI automatically

      // Reset form
      setForm({
        name: "",
        email: "",
        phone: "",
        property: "",
        agent: "",
      });
    } catch (err) {
      console.error("Firestore error:", err);
      alert(err.message);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Clients</h1>

      <button
        onClick={() => setOpen(true)}
        style={{
          backgroundColor: "black",
          color: "white",
          padding: "10px 15px",
          border: "none",
          borderRadius: "6px",
          marginBottom: "15px",
          cursor: "pointer",
        }}
      >
        + Add New Client
      </button>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f2f2f2", textAlign: "left" }}>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Property</th>
            <th>Agent Assigned</th>
          </tr>
        </thead>

        <tbody>
          {clients.map((c) => (
            <tr key={c.id} style={{ borderBottom: "1px solid #ddd" }}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>{c.property}</td>
              <td>{c.agent}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {open && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              width: "400px",
              borderRadius: "10px",
            }}
          >
            <h2>Add New Client</h2>

            <form onSubmit={handleAddClient}>
              {["name", "email", "phone", "property", "agent"].map(
                (field) => (
                  <input
                    key={field}
                    name={field}
                    placeholder={field}
                    value={form[field]}
                    onChange={handleChange}
                    style={{
                      width: "100%",
                      marginBottom: "10px",
                      padding: "8px",
                    }}
                  />
                )
              )}

              <button
                type="submit"
                style={{
                  backgroundColor: "black",
                  color: "white",
                  padding: "10px",
                  border: "none",
                  width: "100%",
                  cursor: "pointer",
                }}
              >
                Save Client
              </button>

              <button
                type="button"
                onClick={() => setOpen(false)}
                style={{
                  marginTop: "10px",
                  width: "100%",
                  padding: "10px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}