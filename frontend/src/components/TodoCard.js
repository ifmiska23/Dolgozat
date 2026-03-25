function getColor(priority) {
  if (priority === "alsó") return "success";
  if (priority === "középső") return "warning";
  if (priority === "felső") return "danger";
}

function TodoCard({ todo, onDelete }) {
  return (
    <div className="todo-card">
      <h5 className="todo-title">{todo.title}</h5>
      <p className="todo-desc">{todo.description}</p>

      <span className={`badge bg-${getColor(todo.priority)}`}>
        {todo.priority}
      </span>

      <button
        className="btn btn-danger mt-2"
        onClick={() => onDelete(todo.id)}
      >
        Törlés
      </button>
    </div>
  );
}

export default TodoCard;