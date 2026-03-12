import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  const addTask = async () => {
    if (!task.trim()) return;
    await fetch("http://localhost:3001/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: task,
      }),
    });
    setTask("");
    // Refresh tasks without reload
    const res = await fetch("http://localhost:3001/users");
    const data = await res.json();
    setTasks(data);
  };

  const addTaskOnEnter = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };
  const deleteTask = async (id) => {
    await fetch(`http://localhost:3001/users/${id}`, {
      method: "DELETE",
    });
    // Refresh tasks without reload
    const res = await fetch("http://localhost:3001/users");
    const data = await res.json();
    setTasks(data);
  };

  const startEdit = (task) => {
    setEditingId(task._id);
    setEditText(task.name);
  };

  const saveEdit = async () => {
    if (!editText.trim()) return;
    await fetch(`http://localhost:3001/users/${editingId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: editText,
      }),
    });
    setEditingId(null);
    setEditText("");
    // Refresh tasks without reload
    const res = await fetch("http://localhost:3001/users");
    const data = await res.json();
    setTasks(data);
  };

  // const cancelEdit = () => {
  //   setEditingId(null);
  //   setEditText("");
  // };

  const editKeyDown = (e) => {
    if (e.key === "Enter") {
      saveEdit();
    }
  };
  return (
    <div class="todo-app">
      <h1>curd App</h1>
      <div class="task-input">
        {editingId ? (
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={editKeyDown}
            />
        ) : (
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Add new task"
            onKeyPress={addTaskOnEnter}
          />
        )}    
        <button onClick={editingId ? saveEdit : addTask}>
          {editingId ? "Save" : "Add"}
        </button>
      </div>
      <ul class="task-list">
        {tasks.map((t) => (
          <li key={t._id}>
            <span>{t.name}</span>
            <div className="actions">
              <button className="edit" onClick={() => startEdit(t)}>
                Edit
              </button>
              <button className="delete" onClick={() => deleteTask(t._id)}>
                Delete
              </button>
            </div>{" "}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

//  {tasks.map((t) => (
//     <li key={t._id}>
//       {editingId === t._id ? (
//         <div className="edit-mode">
//           <input
//             type="text"
//             value={editText}
//             onChange={(e) => setEditText(e.target.value)}
//             onKeyDown={editKeyDown}
//           />
//         </div>
//       ) : (
//         <>
//           <span>{t.name}</span>
//           <div className="actions">
//             <button className="edit" onClick={() => startEdit(t)}>
//               Edit
//             </button>
//             <button className="delete" onClick={() => deleteTask(t._id)}>
//               Delete
//             </button>
//           </div>
//         </>
//       )}
//     </li>
//   ))}
