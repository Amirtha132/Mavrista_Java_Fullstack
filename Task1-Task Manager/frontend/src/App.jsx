import { useEffect, useState } from "react";
import TaskForm from "./TaskForm";

const API = "http://localhost:8080/api/tasks";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const request = async (url, options) => {
    const res = await fetch(url, options);
    if (!res.ok) throw new Error("Request failed");
    return res;
  };

  const load = async () => {
    try {
      const res = await request(API);
      setTasks(await res.json());
      setError("");
    } catch {
      setError("Could not load tasks. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const save = async (form) => {
    try {
      await request(editing ? `${API}/${editing.id}` : API, {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, dueDate: form.dueDate || null }),
      });
      setEditing(null);
      await load();
      return true;
    } catch {
      setError("Could not save the task.");
      return false;
    }
  };

  const remove = async (id) => {
    try {
      await request(`${API}/${id}`, { method: "DELETE" });
      if (editing?.id === id) setEditing(null);
      await load();
    } catch {
      setError("Could not delete the task.");
    }
  };

  const shown = tasks.filter((t) => filter === "ALL" || t.status === filter);

  return (
    <div>
      <h1>Task Manager</h1>

      <TaskForm
        key={editing?.id ?? "new"}
        task={editing}
        onSave={save}
        onCancel={() => setEditing(null)}
      />

      <p>
        Filter:{" "}
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="ALL">All</option>
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>
      </p>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading && <p>Loading...</p>}
      {!loading && shown.length === 0 && <p>No tasks found.</p>}

      <ul>
        {shown.map((t) => (
          <li key={t.id}>
            <b>{t.title}</b> - {t.description} [{t.status}] {t.dueDate}{" "}
            <button onClick={() => setEditing(t)}>Edit</button>{" "}
            <button onClick={() => remove(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}