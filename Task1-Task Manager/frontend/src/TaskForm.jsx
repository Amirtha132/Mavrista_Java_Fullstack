import { useState } from "react";

const empty = { title: "", description: "", status: "PENDING", dueDate: "" };

export default function TaskForm({ task, onSave, onCancel }) {
  const [form, setForm] = useState(task || empty);
  const [error, setError] = useState("");

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("Title is required");
      return;
    }
    setError("");
    const saved = await onSave(form);
    if (saved && !task) setForm(empty);
  };

  return (
    <form onSubmit={submit}>
      <input name="title" placeholder="Title" value={form.title} onChange={change} />
      <input name="description" placeholder="Description" value={form.description || ""} onChange={change} />
      <select name="status" value={form.status} onChange={change}>
        <option value="PENDING">Pending</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="COMPLETED">Completed</option>
      </select>
      <input type="date" name="dueDate" value={form.dueDate || ""} onChange={change} />
      <button type="submit">{task ? "Update Task" : "Add Task"}</button>
      {task && <button type="button" onClick={onCancel}>Cancel</button>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}