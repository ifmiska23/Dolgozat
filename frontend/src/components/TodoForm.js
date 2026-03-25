import { useState } from "react";

function TodoForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("középső");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || title.length > 255) {
      setError("Hibás cím!");
      return;
    }

    onCreate({ title, description, priority });

    setTitle("");
    setDescription("");
    setPriority("középső");
    setError("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      {error && <div className="alert alert-danger">{error}</div>}

      <input className="form-control mb-2" placeholder="Cím"
        value={title} onChange={e => setTitle(e.target.value)} />

      <textarea className="form-control mb-2" placeholder="Leírás"
        value={description} onChange={e => setDescription(e.target.value)} />

      <select className="form-control mb-2"
        value={priority} onChange={e => setPriority(e.target.value)}>
        <option value="alsó">alsó</option>
        <option value="középső">középső</option>
        <option value="felső">felső</option>
      </select>

      <button className="btn btn-primary">Hozzáadás</button>
    </form>
  );
}

export default TodoForm;