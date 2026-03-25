import { useEffect, useState } from "react";
import { getAll, createTodo, deleteTodo } from "../services/service";
import TodoCard from "../components/TodoCard";
import TodoForm from "../components/TodoForm";

function Todos() {
  const [todos, setTodos] = useState([]);

  const loadTodos = async () => {
    try {
      const res = await getAll();
      setTodos(res.data);
    } catch {
      alert("Hiba betöltéskor");
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleCreate = async (todo) => {
    try {
      await createTodo(todo);
      loadTodos();
    } catch {
      alert("Hiba létrehozáskor");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Biztos törlöd?")) return;

    try {
      await deleteTodo(id);
      loadTodos();
    } catch {
      alert("Hiba törléskor");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Teendők</h2>

      <TodoForm onCreate={handleCreate} />

      <div className="row">
        {todos.map(todo => (
          <div className="col-md-4" key={todo.id}>
            <TodoCard todo={todo} onDelete={handleDelete} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Todos;