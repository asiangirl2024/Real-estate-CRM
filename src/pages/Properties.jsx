import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";

export default function Properties() {
  const [search, setSearch] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [properties, setProperties] = useState([]);

  const [form, setForm] = useState({
    title: "",
    location: "",
    price: "",
    bedrooms: "",
    bathrooms: "",
  });

  // Load properties from Firestore
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "properties"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProperties(data);
    });

    return () => unsubscribe();
  }, []);

  // Add property
  const handleAddProperty = async () => {
    if (!form.title || !form.location) return;

    setOpenModal(false);

    const newProperty = { ...form };

    setForm({
      title: "",
      location: "",
      price: "",
      bedrooms: "",
      bathrooms: "",
    });

    try {
      await addDoc(collection(db, "properties"), newProperty);
    } catch (err) {
      console.error(err);
    }
  };

  // Delete property
  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "properties", id));
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      {/* Heading */}
      <h1>Properties</h1>
      <p>manage your property listings</p>

      {/* Top bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          margin: "20px 0",
        }}
      >
        <input
          type="text"
          placeholder="search properties by name or location"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "60%",
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid gray",
          }}
        />

        <button
          onClick={() => setOpenModal(true)}
          style={{
            padding: "10px 15px",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "black",
            color: "white",
            cursor: "pointer",
          }}
        >
          + add new property
        </button>
      </div>

      {/* Property cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
        {properties
          .filter((p) => {
            const title = (p.title || "").toLowerCase();
            const location = (p.location || "").toLowerCase();
            const q = search.toLowerCase();

            return title.includes(q) || location.includes(q);
          })
          .map((p) => (
            <div
              key={p.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: 10,
                padding: 15,
                display: "flex",
                justifyContent: "flex-start",
                alignItems: "center",
                gap: 20,
              }}
            >
              {/* Left side */}
              <div>
                <strong>{p.title}</strong>
                <div>{p.location}</div>

                <div style={{ marginTop: 5, fontSize: 14 }}>
                  Bedrooms: {p.bedrooms || 0} | Bathrooms: {p.bathrooms || 0}
                </div>
              </div>

              {/* Price */}
              <div style={{ fontWeight: "bold" }}>{p.price}</div>

              {/* Delete */}
              <button
                onClick={() => handleDelete(p.id)}
                style={{
                  marginLeft: "auto",
                  background: "black",
                  color: "white",
                  border: "none",
                  padding: "6px 10px",
                  borderRadius: 5,
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          ))}
      </div>

      {/* Modal */}
      {openModal && (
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
              padding: 20,
              borderRadius: 10,
              width: "300px",
            }}
          >
            <h3>Add New Property</h3>

            <input
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              style={{ width: "100%", marginBottom: 10, padding: 8 }}
            />

            <input
              placeholder="Location"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              style={{ width: "100%", marginBottom: 10, padding: 8 }}
            />

            <input
              placeholder="Price"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              style={{ width: "100%", marginBottom: 10, padding: 8 }}
            />

            <input
              placeholder="Bedrooms"
              value={form.bedrooms}
              onChange={(e) =>
                setForm({ ...form, bedrooms: e.target.value })
              }
              style={{ width: "100%", marginBottom: 10, padding: 8 }}
            />

            <input
              placeholder="Bathrooms"
              value={form.bathrooms}
              onChange={(e) =>
                setForm({ ...form, bathrooms: e.target.value })
              }
              style={{ width: "100%", marginBottom: 10, padding: 8 }}
            />

            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <button onClick={() => setOpenModal(false)}>Cancel</button>
              <button onClick={handleAddProperty}>Add</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}