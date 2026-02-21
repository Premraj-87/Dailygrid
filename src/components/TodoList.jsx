import { useState } from "react";

function TodoList({
  tasks = [],
  deleteTask,
  toggleComplete,
  updateTask,
  filter = "all",
  searchTerm = "",
}) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  const saveEdit = (id) => {
    if (editText.trim() === "") return;
    updateTask(id, editText);
    setEditingId(null);
    setEditText("");
  };

  const filteredTasks = tasks
    .filter((task) => {
      if (filter === "active") return !task.completed;
      if (filter === "completed") return task.completed;
      return true;
    })

    
    .filter((task) =>
      (task?.text || "")
        .toLowerCase()
        .includes((searchTerm || "").toLowerCase())
    );

  return (
    <div className="border p-4 shadow-sm ">
      <h2 className="text-xl font-semibold mb-3">Your Tasks</h2>

      {filteredTasks.length === 0 ? (
        <p className="text-gray-500 italic">No tasks found...</p>
      ) : (
        <ul className="space-y-3">
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between p-2 rounded-md shadow-sm "
            >
              {editingId === task.id ? (
                <input
                  className="border p-2 rounded w-full mr-3 bg-black text-white focus:ring-2 focus:ring-blue-400"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
              ) : (
                <span
                  onClick={() => toggleComplete(task.id)}
                  className={`cursor-pointer mr-3 border p-2 w-full ${
                    task.completed
                      ? "line-through text-gray-400"
                      : "text-gray-200"
                  }`}
                >
                  {task.text}
                </span>
              )}

              <div className="flex gap-2 ml-2">
                {editingId === task.id ? (
                  <button
                    onClick={() => saveEdit(task.id)}
                    className="px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600 transition"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => startEditing(task)}
                    className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                  >
                    Edit
                  </button>
                )}

                <button
                  onClick={() => deleteTask(task.id)}
                  className="px-3 py-1 text-sm border text-white rounded hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoList;