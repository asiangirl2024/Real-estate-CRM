import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

const stages = ["lead", "contacted", "showing", "negotiation", "closed"];

export default function DealsPipeline() {
  const [deals, setDeals] = useState({
    lead: [],
    contacted: [],
    showing: [],
    negotiation: [],
    closed: [],
  });

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    property: "",
    client: "",
    agent: "",
    stage: "lead",
  });

  // Load deals (FIXED: prevents duplicates + clean snapshot handling)
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "deals"), (snapshot) => {
      const grouped = {
        lead: [],
        contacted: [],
        showing: [],
        negotiation: [],
        closed: [],
      };

      snapshot.docs.forEach((d) => {
        const data = { id: d.id, ...d.data() };

        if (grouped[data.stage]) {
          grouped[data.stage].push(data);
        }
      });

      setDeals(grouped);
    });

    return () => unsubscribe();
  }, []);

  // Add deal
  const handleAddDeal = async () => {
    if (!form.property || !form.client) return;

    const newDeal = {
      property: form.property,
      client: form.client,
      agent: form.agent,
      stage: form.stage,
      createdAt: new Date(),
    };

    try {
      await addDoc(collection(db, "deals"), newDeal);

      setForm({
        property: "",
        client: "",
        agent: "",
        stage: "lead",
      });

      setShowModal(false);
    } catch (err) {
      console.error("Error adding deal:", err);
    }
  };

  // Delete deal
  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "deals", id));
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  // Drag start
  const handleDragStart = (e, deal) => {
    e.dataTransfer.setData("dealId", deal.id);
  };

  // Drop
  const handleDrop = async (e, toStage) => {
    const dealId = e.dataTransfer.getData("dealId");
    if (!dealId) return;

    try {
      await updateDoc(doc(db, "deals", dealId), {
        stage: toStage,
      });
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  const allowDrop = (e) => e.preventDefault();

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Deals Pipeline</h1>

        <button
          onClick={() => setShowModal(true)}
          style={{
            padding: "10px 15px",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "black",
            color: "white",
            cursor: "pointer",
          }}
        >
          + add new deal
        </button>
      </div>

      {/* Pipeline */}
      <div
        style={{
          display: "flex",
          gap: 15,
          marginTop: 30,
          overflowX: "auto",
        }}
      >
        {stages.map((stage) => (
          <div
            key={stage}
            onDrop={(e) => handleDrop(e, stage)}
            onDragOver={allowDrop}
            style={{
              minWidth: 220,
              background: "#f5f5f5",
              padding: 10,
              borderRadius: 10,
            }}
          >
            <h3 style={{ textTransform: "capitalize" }}>
              {stage} ({deals[stage]?.length || 0})
            </h3>

            {deals[stage]?.map((deal) => (
              <div
                key={deal.id}
                draggable
                onDragStart={(e) => handleDragStart(e, deal)}
                style={{
                  background: "white",
                  padding: 10,
                  margin: "10px 0",
                  borderRadius: 8,
                  border: "1px solid #ccc",
                  cursor: "grab",
                  position: "relative",
                }}
              >
                <button
                  onClick={() => handleDelete(deal.id)}
                  style={{
                    position: "absolute",
                    top: 5,
                    right: 5,
                    background: "transparent",
                    border: "none",
                    color: "black",
                    fontSize: 14,
                    cursor: "pointer",
                  }}
                >
                  ✕
                </button>

                <div>
                  <b>{deal.property}</b>
                </div>
                <div>Client: {deal.client}</div>
                <div>Agent: {deal.agent}</div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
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
              width: 300,
            }}
          >
            <h3>Add New Deal</h3>

            <input
              placeholder="Property Name"
              value={form.property}
              onChange={(e) =>
                setForm({ ...form, property: e.target.value })
              }
              style={{ width: "100%", marginBottom: 10, padding: 8 }}
            />

            <input
              placeholder="Client Name"
              value={form.client}
              onChange={(e) =>
                setForm({ ...form, client: e.target.value })
              }
              style={{ width: "100%", marginBottom: 10, padding: 8 }}
            />

            <input
              placeholder="Agent Assigned"
              value={form.agent}
              onChange={(e) =>
                setForm({ ...form, agent: e.target.value })
              }
              style={{ width: "100%", marginBottom: 10, padding: 8 }}
            />

            <select
              value={form.stage}
              onChange={(e) =>
                setForm({ ...form, stage: e.target.value })
              }
              style={{ width: "100%", marginBottom: 10, padding: 8 }}
            >
              {stages.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <button
              onClick={handleAddDeal}
              style={{
                width: "100%",
                padding: 10,
                background: "black",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Add Deal
            </button>

            <button
              onClick={() => setShowModal(false)}
              style={{
                width: "100%",
                marginTop: 10,
                padding: 10,
                background: "#ccc",
                border: "none",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}