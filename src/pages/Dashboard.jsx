import Card from "../components/ui/Card.jsx";
import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  onSnapshot,
} from "firebase/firestore";
import { db } from "../firebase"; // adjust path if needed

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const tasksRef = collection(db, "tasks");

  // ================= FIRESTORE REALTIME FETCH =================
  useEffect(() => {
    const unsub = onSnapshot(tasksRef, (snapshot) => {
      const list = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setTasks(list);
    });

    return () => unsub();
  }, []);

  // ================= ADD TASK =================
  const addTask = async () => {
    if (!newTask.trim()) return;

    await addDoc(tasksRef, {
      text: newTask,
      done: false,
      createdAt: Date.now(),
    });

    setNewTask("");
  };

  // ================= TOGGLE TASK =================
  const toggleTask = async (id, current) => {
    const taskDoc = doc(db, "tasks", id);

    await updateDoc(taskDoc, {
      done: !current,
    });
  };

  // ================= DELETE TASK =================
  const deleteTask = async (id) => {
    const taskDoc = doc(db, "tasks", id);
    await deleteDoc(taskDoc);
  };

  return (
    <div>
      <h1>Dashboard</h1>

      {/* ================= KPI CARDS ================= */}
      <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        <Card title="Listings" value="5" color="#08234f" />
        <Card title="Leads" value="12" color="#100647" />
        <Card title="Deals Closed" value="2" color="#150560" />
      </div>

      {/* ================= TASK CHECKLIST ================= */}
      <div
        style={{
          marginTop: 30,
          padding: 20,
          border: "1px solid #ddd",
          borderRadius: 16,
          maxWidth: 500,
        }}
      >
        <h3>Activities & Task Checklist</h3>

        {/* Input */}
        <div style={{ display: "flex", gap: 10, marginBottom: 15 }}>
          <input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="add a new task....."
            style={{
              flex: 1,
              padding: 8,
              borderRadius: 8,
              border: "1px solid #ccc",
            }}
          />
          <button onClick={addTask}>+</button>
        </div>

        {/* Task List */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {tasks.map((task) => (
            <div
              key={task.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: 10,
                border: "1px solid #eee",
                borderRadius: 8,
              }}
            >
              <div style={{ display: "flex", gap: 10 }}>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id, task.done)}
                />
                <span
                  style={{
                    textDecoration: task.done ? "line-through" : "none",
                  }}
                >
                  {task.text}
                </span>
              </div>

              <button onClick={() => deleteTask(task.id)}>🗑</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}